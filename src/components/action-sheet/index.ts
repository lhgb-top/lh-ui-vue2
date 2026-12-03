import LhActionSheetSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhActionSheetItem, LhActionSheetProps, LhActionSheetEmits } from './src/types'

const LhActionSheet = withInstall('LhActionSheet', LhActionSheetSfc)

export default LhActionSheet
export { LhActionSheet }
