import LhListSfc from './src/index.vue'
import { withInstall } from '../../install'

export { useLhList } from './src/index'
export type { LhListProps } from './src/types'

const LhList = withInstall('LhList', LhListSfc)

export default LhList
