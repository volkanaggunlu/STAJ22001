
import { uzayliCorcina } from '../_content/uzayliCorcina'
import TutorialComponent from '../TutorialComponent'

export default function Page() {
    return (
        <TutorialComponent
            lesson={uzayliCorcina}
            heroData={{
                imgSrc: '/videos/shorts/uzayli-corcina-orgu-ogrenme-seti-thumbnail-lossy-85.webp',
                oldVideoURL: uzayliCorcina.ytLink,
                imgAlt: 'örgü kitiyle yapılan minnoş amigurumi uzaylı bebek'
            }}
        />
    )
}