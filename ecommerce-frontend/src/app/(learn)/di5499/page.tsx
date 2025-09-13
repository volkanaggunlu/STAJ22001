
import { denizor } from '../_content/denizor'
import TutorialComponent from '../TutorialComponent'

export default function Page() {
    return (
        <TutorialComponent
            lesson={denizor}
            heroData={{
                imgSrc: '/videos/shorts/denizor-orgu-ogrenme-seti-thumbnail-lossy-85.webp',
                oldVideoURL: denizor.ytLink,
                imgAlt: 'amigurumi öğrenme setiyle yapılan oyuncak dinazor'
            }}
        />
    )
}