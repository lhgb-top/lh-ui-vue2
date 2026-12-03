<template>
  <div
    :class="chartClasses"
    :style="sxStyle"
    role="img"
    :aria-label="ariaLabelText"
  >
    <!-- 无障碍：屏读原始数据表（视觉隐藏） -->
    <div class="lh-chart__sr-table">
      <table>
        <thead>
          <tr>
            <th scope="col">{{ ariaLabelText }}</th>
            <th v-for="s in allNormalized" :key="`th-${s.originIndex}`" scope="col">
              {{ s.name }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(label, i) in resolvedLabels" :key="`tr-${i}`">
            <th scope="row">{{ label }}</th>
            <td v-for="s in allNormalized" :key="`td-${s.originIndex}-${i}`">
              {{ s.data[i] }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 空态 -->
    <div v-if="isEmpty" class="lh-chart__empty">
      <slot name="empty">{{ emptyText }}</slot>
    </div>

    <template v-else>
      <!-- 图例 -->
      <div v-if="props.showLegend" class="lh-chart__legend">
        <template v-for="item in legendItems">
          <button
            v-if="item.interactive"
            :key="`legend-btn-${item.index}-${item.name}`"
            type="button"
            class="lh-chart__legend-item"
            :class="{ 'lh-chart__legend-item--hidden': item.hidden }"
            :aria-pressed="item.hidden ? 'false' : 'true'"
            @click="toggleSeries(item.index)"
          >
            <span class="lh-chart__legend-dot" :style="{ backgroundColor: item.color }"></span>
            <span>{{ item.name }}</span>
          </button>
          <span
            v-else
            :key="`legend-static-${item.index}-${item.name}`"
            class="lh-chart__legend-item lh-chart__legend-item--static"
          >
            <span class="lh-chart__legend-dot" :style="{ backgroundColor: item.color }"></span>
            <span>{{ item.name }}</span>
          </span>
        </template>
      </div>

      <!-- 画布：固定 viewBox，矢量等比缩放（零 resize 监听） -->
      <div
        class="lh-chart__canvas"
        :style="{ aspectRatio: `${layoutWidth} / ${layoutHeight}` }"
      >
        <svg
          ref="svgRef"
          class="lh-chart__svg"
          :viewBox="viewBox"
          preserveAspectRatio="xMidYMid meet"
          @pointermove="onPointerMove"
          @pointerleave="clearHover"
          @pointercancel="clearHover"
        >
          <!-- 笛卡尔坐标系（bar / line 共用网格与坐标轴） -->
          <template v-if="cartesian">
            <g class="lh-chart__grid">
              <template v-for="(tick, i) in cartesian.ticks">
                <line
                  v-if="props.showGrid"
                  :key="`tick-line-${i}`"
                  class="lh-chart__grid-line"
                  :class="{ 'lh-chart__grid-line--zero': tick.value === 0 }"
                  :x1="layout.padding.left"
                  :y1="tick.y"
                  :x2="layoutWidth - layout.padding.right"
                  :y2="tick.y"
                />
                <text
                  v-if="props.showAxis"
                  :key="`tick-text-${i}`"
                  class="lh-chart__axis-label"
                  :x="layout.padding.left - 6"
                  :y="tick.y"
                  text-anchor="end"
                  dominant-baseline="middle"
                >{{ tick.value }}</text>
              </template>
            </g>
            <g v-if="props.showAxis" class="lh-chart__axis">
              <text
                v-for="(label, i) in resolvedLabels"
                v-show="i % xLabelStep === 0"
                :key="`xlabel-${i}`"
                class="lh-chart__axis-label"
                :x="layout.padding.left + i * cartesian.stepX + cartesian.stepX / 2"
                :y="layoutHeight - layout.padding.bottom / 2"
                text-anchor="middle"
                dominant-baseline="middle"
              >{{ label }}</text>
            </g>
          </template>

          <!-- 柱形 -->
          <g v-if="chartType === 'bar'" class="lh-chart__bars">
            <rect
              v-for="item in barGeometry.items"
              :key="`bar-${item.labelIndex}-${item.seriesIndex}`"
              class="lh-chart__bar"
              :x="item.x"
              :y="item.y"
              :width="item.width"
              :height="item.height"
              :fill="item.color"
              tabindex="0"
              :style="{ animationDelay: `${item.labelIndex * 40 + item.seriesIndex * 20}ms` }"
              @focus="showBarHover(item)"
              @blur="clearHover"
            />
          </g>

          <!-- 折线 -->
          <g v-else-if="chartType === 'line'" class="lh-chart__lines">
            <path
              v-for="line in lineGeometry.items"
              :key="`line-${line.seriesIndex}`"
              class="lh-chart__line"
              :d="line.path"
              :stroke="line.color"
              :stroke-dasharray="line.pathLength"
              :style="{ '--lh-chart-dash': line.pathLength + 'px' }"
            />
            <template v-for="line in lineGeometry.items">
              <circle
                v-for="point in line.points"
                :key="`point-${point.seriesIndex}-${point.labelIndex}`"
                class="lh-chart__line-point"
                :cx="point.x"
                :cy="point.y"
                r="3.5"
                :fill="line.color"
                tabindex="0"
                :style="{ animationDelay: `${point.labelIndex * 60}ms` }"
                @focus="showLineHover(point)"
                @blur="clearHover"
              />
            </template>
          </g>

          <!-- 面积（填充带 + 顶线 + 数据点） -->
          <g v-else-if="chartType === 'area'" class="lh-chart__areas">
            <path
              v-for="area in areaGeometry.items"
              :key="`area-${area.seriesIndex}`"
              class="lh-chart__area"
              :d="area.areaPath"
              :fill="area.color"
              :style="{ animationDelay: `${area.seriesIndex * 80}ms` }"
            />
            <path
              v-for="area in areaGeometry.items"
              :key="`area-line-${area.seriesIndex}`"
              class="lh-chart__line"
              :d="area.path"
              :stroke="area.color"
              :stroke-dasharray="area.pathLength"
              :style="{ '--lh-chart-dash': area.pathLength + 'px' }"
            />
            <template v-for="area in areaGeometry.items">
              <circle
                v-for="point in area.points"
                :key="`area-point-${point.seriesIndex}-${point.labelIndex}`"
                class="lh-chart__line-point"
                :cx="point.x"
                :cy="point.y"
                r="3.5"
                :fill="area.color"
                tabindex="0"
                :style="{ animationDelay: `${point.labelIndex * 60}ms` }"
                @focus="showLineHover(point)"
                @blur="clearHover"
              />
            </template>
          </g>

          <!-- 扇区 -->
          <g v-else class="lh-chart__slices">
            <path
              v-for="slice in pieGeometry.items"
              :key="`slice-${slice.index}`"
              class="lh-chart__slice"
              :d="slice.path"
              :fill="slice.color"
              tabindex="0"
              :style="{ animationDelay: `${slice.index * 60}ms` }"
              @focus="showSliceHover(slice)"
              @blur="clearHover"
            />
          </g>
        </svg>

        <!-- 悬浮提示层（组件内绝对定位；锚点由命中检测给出） -->
        <transition name="lh-chart-fade">
          <div
            v-if="hover"
            class="lh-chart__tooltip"
            :class="{ 'lh-chart__tooltip--below': hover.below }"
            :style="{ left: hover.left, top: hover.top }"
          >
            <div class="lh-chart__tooltip-title">{{ hover.title }}</div>
            <div v-for="(row, i) in hover.rows" :key="`row-${i}`" class="lh-chart__tooltip-row">
              <span class="lh-chart__tooltip-dot" :style="{ backgroundColor: row.color }"></span>
              <span class="lh-chart__tooltip-name">{{ row.name }}</span>
              <span class="lh-chart__tooltip-value">{{ row.value }}</span>
            </div>
          </div>
        </transition>
      </div>
    </template>
  </div>
</template>

<script lang="ts">
// 2.7 无 defineOptions：并列普通 <script> 声明组件名（registry 测试依赖 name 一致）
export default { name: 'LhChart' }
</script>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { LH_CHART_TYPE_CONST } from '@lh-ui/share/core/chart'
import { useLhChart } from './index'
import type { LhChartProps } from './types'

/**
 * 2.7 type-only defineProps 不支持跨文件 interface：运行时声明 + PropType（AGENTS.md 红线 #2）
 */
const props = defineProps({
  type: {
    type: String as PropType<LhChartProps['type']>,
    default: 'bar',
    validator: (v: string) => (LH_CHART_TYPE_CONST as readonly string[]).includes(v),
  },
  labels: { type: Array as PropType<LhChartProps['labels']>, default: undefined },
  series: { type: Array as PropType<LhChartProps['series']>, default: () => [] },
  width: { type: Number, default: 480 },
  height: { type: Number, default: 320 },
  showGrid: { type: Boolean, default: true },
  showAxis: { type: Boolean, default: true },
  showLegend: { type: Boolean, default: true },
  smooth: { type: Boolean, default: false },
  stack: { type: Boolean, default: false },
  animated: { type: Boolean, default: true },
  emptyText: { type: String, default: undefined },
  ariaLabel: { type: String, default: undefined },
  sx: { type: [Object, Array, String] as PropType<LhChartProps['sx']>, default: undefined },
})

const {
  sxStyle,
  chartType,
  layout,
  layoutWidth,
  layoutHeight,
  viewBox,
  resolvedLabels,
  allNormalized,
  barGeometry,
  lineGeometry,
  areaGeometry,
  pieGeometry,
  cartesian,
  isEmpty,
  chartClasses,
  emptyText,
  ariaLabelText,
  xLabelStep,
  legendItems,
  toggleSeries,
  svgRef,
  hover,
  onPointerMove,
  clearHover,
  showBarHover,
  showLineHover,
  showSliceHover,
} = useLhChart(props)
</script>
