import LhColorPickerSfc from './src/index.vue'
import { withInstall } from '../../install'

export { useLhColorPicker } from './src/index'
export type { LhColorPickerProps } from './src/types'

const LhColorPicker = withInstall('LhColorPicker', LhColorPickerSfc)

export default LhColorPicker
