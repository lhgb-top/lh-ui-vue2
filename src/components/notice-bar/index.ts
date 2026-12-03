import LhNoticeBarSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhNoticeBarProps, LhNoticeBarEmits, LhNoticeBarMode } from './src/types'

const LhNoticeBar = withInstall('LhNoticeBar', LhNoticeBarSfc)

export default LhNoticeBar
export { LhNoticeBar }
