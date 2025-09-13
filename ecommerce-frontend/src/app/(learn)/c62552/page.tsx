
import { ahtapotAyhan } from '../_content/ahtapotAyhan'
import TutorialComponent from '../TutorialComponent'

export default function Page() {
    return (
        <TutorialComponent
            lesson={ahtapotAyhan}
            heroData={{
                imgSrc: '/videos/shorts/ahtapot-ayhan-orgu-ogrenme-seti-thumbnail-lossy-85.webp',
                oldVideoURL: ahtapotAyhan.ytLink,
                imgAlt: 'örgü kitiyle yapılan minnoş bir peluş ahtapot'
            }}
        />
    )
}