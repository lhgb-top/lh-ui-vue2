import LhIndexBarSfc from './src/index.vue'
import LhIndexBarGroupSfc from './src/group.vue'
import LhIndexBarItemSfc from './src/item.vue'
import { withInstall } from '../../install'

export { useLhIndexBar } from './src/index'
export type {
  LhIndexBarProps,
  LhIndexBarGroupProps,
  LhIndexBarItemProps,
} from './src/types'

const LhIndexBar = withInstall('LhIndexBar', LhIndexBarSfc)
const LhIndexBarGroup = withInstall('LhIndexBarGroup', LhIndexBarGroupSfc)
const LhIndexBarItem = withInstall('LhIndexBarItem', LhIndexBarItemSfc)

export default LhIndexBar
export { LhIndexBar, LhIndexBarGroup, LhIndexBarItem }
