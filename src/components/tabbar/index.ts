import LhTabbarSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhTabbarItem, LhTabbarProps, LhTabbarEmits } from './src/types'

const LhTabbar = withInstall('LhTabbar', LhTabbarSfc)

export default LhTabbar
export { LhTabbar }
