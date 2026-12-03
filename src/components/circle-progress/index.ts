import LhCircleProgressSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhCircleProgressProps } from './src/types'

const LhCircleProgress = withInstall('LhCircleProgress', LhCircleProgressSfc)

export default LhCircleProgress
export { LhCircleProgress }
