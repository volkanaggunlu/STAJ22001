
import { pengisu } from '../_content/pengisu'
import TutorialComponent from '../TutorialComponent'

export default function Page() {
    return (
        <TutorialComponent
            lesson={pengisu}
            heroData={{
                imgSrc: '/videos/shorts/pengisu-orgu-ogrenme-seti-thumbnail-lossy-85.webp',
                oldVideoURL: pengisu.ytLink,
                imgAlt: 'amigurumi öğrenme kitiyle yapılan peluş penguen'
            }}
        />
    )
}