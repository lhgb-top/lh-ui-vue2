import LhNavbarSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhNavbarProps, LhNavbarEmits } from './src/types'

const LhNavbar = withInstall('LhNavbar', LhNavbarSfc)

export default LhNavbar
export { LhNavbar }
