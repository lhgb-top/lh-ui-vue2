import LhWatermarkSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhWatermarkProps } from './src/types'

const LhWatermark = withInstall('LhWatermark', LhWatermarkSfc)

export default LhWatermark
export { LhWatermark }
