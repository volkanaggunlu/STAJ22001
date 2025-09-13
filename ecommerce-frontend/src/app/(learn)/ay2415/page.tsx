
import { ayiberk } from '../_content/ayiberk'
import TutorialComponent from '../TutorialComponent'

export default function Page() {
    return (
        <TutorialComponent
            lesson={ayiberk}
            heroData={{
                imgSrc: '/videos/shorts/ayiberk-orgu-ogrenme-seti-thumbnail-lossy-85.webp',
                oldVideoURL: ayiberk.ytLink,
                imgAlt: 'örgü öğrenme setiyle yapılan oyuncak peluş ayı'
            }}
        />
    )
}