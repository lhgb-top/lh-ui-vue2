import LhResultSfc from './src/index.vue'
import { withInstall } from '../../install'

export { useLhResult } from './src/index'
export type { LhResultProps } from './src/types'

const LhResult = withInstall('LhResult', LhResultSfc)

export default LhResult
