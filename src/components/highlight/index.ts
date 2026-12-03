import LhHighlightSfc from './src/index.vue'
import { withInstall } from '../../install'

export type { LhHighlightProps } from './src/types'

const LhHighlight = withInstall('LhHighlight', LhHighlightSfc)

export default LhHighlight
export { LhHighlight }
