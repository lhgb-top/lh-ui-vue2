import LhImagePreviewSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhImagePreviewProps, LhImagePreviewEmits } from './src/types'
export { LH_IMAGE_PREVIEW_SWIPE_THRESHOLD, LH_IMAGE_PREVIEW_ZOOM_STEP } from './src/types'

const LhImagePreview = withInstall('LhImagePreview', LhImagePreviewSfc)

export default LhImagePreview
export { LhImagePreview }
