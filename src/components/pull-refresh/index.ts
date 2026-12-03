import LhPullRefreshSfc from './src/index.vue'
import { withInstall } from '../../install'

export { useLhPullRefresh } from './src/index'
export type { LhPullRefreshProps } from './src/types'

const LhPullRefresh = withInstall('LhPullRefresh', LhPullRefreshSfc)

export default LhPullRefresh
