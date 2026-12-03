import LhQrcodeSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhQrcodeProps } from './src/types'

const LhQrcode = withInstall('LhQrcode', LhQrcodeSfc)

export default LhQrcode
export { LhQrcode }
