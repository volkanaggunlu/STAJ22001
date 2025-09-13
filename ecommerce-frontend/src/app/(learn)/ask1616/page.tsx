
import { askilop } from '../_content/askilop'
import TutorialComponent from '../TutorialComponent'

export default function Page() {
    return (
        <TutorialComponent
            lesson={askilop}
            heroData={{
                imgSrc: '/videos/shorts/askilop-orgu-ogrenme-seti-thumbnail-lossy-85.webp',
                oldVideoURL: askilop.ytLink,
                imgAlt: 'amigurumi öğrenme kitiyle yapılan peluş minnoş kalp'
            }}
        />
    )
}