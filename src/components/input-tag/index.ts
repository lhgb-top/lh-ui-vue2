import LhInputTagSfc from './src/index.vue'
import { withInstall } from '../../install'

export { useLhInputTag } from './src/index'
export type { LhInputTagProps } from './src/types'

const LhInputTag = withInstall('LhInputTag', LhInputTagSfc)

export default LhInputTag
