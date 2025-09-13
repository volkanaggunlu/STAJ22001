
import { portlekTavsan } from '../_content/portlekTavsan'
import TutorialComponent from '../TutorialComponent'

export default function Page() {
    return (
        <TutorialComponent
            lesson={portlekTavsan}
            heroData={{
                imgSrc: '/videos/shorts/portlek-tavsan-orgu-ogrenme-seti-thumbnail-lossy-85.webp',
                oldVideoURL: portlekTavsan.ytLink,
                imgAlt: 'örgü kitiyle yapılan oyuncak tavşan'
            }}
        />
    )
}