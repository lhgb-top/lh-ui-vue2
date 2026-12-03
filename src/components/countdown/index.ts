import LhCountdownSfc from './src/index.vue'
import { withInstall } from '../../install'

export { useLhCountdown } from './src/index'
export type { LhCountdownProps } from './src/types'

const LhCountdown = withInstall('LhCountdown', LhCountdownSfc)

export default LhCountdown
