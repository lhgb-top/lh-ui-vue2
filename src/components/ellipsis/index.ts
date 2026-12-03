import LhEllipsisSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhEllipsisProps } from './src/types'

const LhEllipsis = withInstall('LhEllipsis', LhEllipsisSfc)

export default LhEllipsis
export { LhEllipsis }
