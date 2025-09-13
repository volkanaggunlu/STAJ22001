
import { uzayliCorc } from '../_content/uzayliCorc'
import TutorialComponent from '../TutorialComponent'

export default function Page() {
    return (
        <TutorialComponent
            lesson={uzayliCorc}
            heroData={{
                imgSrc: '/videos/shorts/uzayli-corc-orgu-ogrenme-seti-thumbnail-lossy-85.webp',
                oldVideoURL: uzayliCorc.ytLink,
                imgAlt: 'örgü kitiyle yapılan minnoş bir peluş uzaylı'
            }}
        />
    )
}