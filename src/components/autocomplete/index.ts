import LhAutocompleteSfc from './src/index.vue'
import { withInstall } from '../../install'

export { useLhAutocomplete } from './src/index'
export type { LhAutocompleteProps, LhAutocompleteOption } from './src/types'

const LhAutocomplete = withInstall('LhAutocomplete', LhAutocompleteSfc)

export default LhAutocomplete
