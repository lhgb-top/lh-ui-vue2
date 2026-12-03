import LhSignatureSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhSignatureProps, LhSignatureEmits } from './src/types'

const LhSignature = withInstall('LhSignature', LhSignatureSfc)

export default LhSignature
export { LhSignature }
