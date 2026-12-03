import LhBarcodeSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhBarcodeProps, LhBarcodeType } from './src/types'

const LhBarcode = withInstall('LhBarcode', LhBarcodeSfc)

export default LhBarcode
export { LhBarcode }
