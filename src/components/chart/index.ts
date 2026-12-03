import LhChartSfc from './src/index.vue'
import { withInstall } from '../../install'

export { useLhChart } from './src/index'
export type { LhChartProps, LhChartSeries } from './src/types'

const LhChart = withInstall('LhChart', LhChartSfc)

export default LhChart
