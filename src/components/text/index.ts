import LhTextSfc from './src/index.vue'
import { withInstall } from '../../install'

export { useLhText } from './src/index'
export type { LhTextProps, LhTextLevel, LhTextType } from './src/types'

const LhText = withInstall('LhText', LhTextSfc)

export default LhText
