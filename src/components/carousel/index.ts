import LhCarouselSfc from './src/index.vue'
import { withInstall } from '../../install'

export { useLhCarousel } from './src/index'
export type { LhCarouselProps } from './src/types'

const LhCarousel = withInstall('LhCarousel', LhCarouselSfc)

export default LhCarousel
