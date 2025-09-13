
import { filuze } from '../_content/filuze'
import TutorialComponent from '../TutorialComponent'

export default function Page() {
    return (
        <TutorialComponent
            lesson={filuze}
            heroData={{
                imgSrc: '/videos/shorts/filuze-orgu-ogrenme-seti-thumbnail-lossy-85.webp',
                oldVideoURL: filuze.ytLink,
                imgAlt: 'amigurumi öğrenme kitiyle yapılan peluş penguen'
            }}
        />
    )
}