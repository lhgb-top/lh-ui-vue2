import LhSearchSfc from './src/index.vue'
import { withInstall } from '../../install'

export { useLhSearch } from './src/index'
export type { LhSearchProps } from './src/types'

const LhSearch = withInstall('LhSearch', LhSearchSfc)

export default LhSearch
