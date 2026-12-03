import LhFloatingPanelSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhFloatingPanelProps, LhFloatingPanelEmits } from './src/types'

const LhFloatingPanel = withInstall('LhFloatingPanel', LhFloatingPanelSfc)

export default LhFloatingPanel
export { LhFloatingPanel }
