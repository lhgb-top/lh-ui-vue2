import LhLinkSfc from './src/index.vue'
import { withInstall } from '../../install'

export { useLhLink } from './src/index'
export type { LhLinkProps, LhLinkType, LhLinkUnderline } from './src/types'

const LhLink = withInstall('LhLink', LhLinkSfc)

export default LhLink
