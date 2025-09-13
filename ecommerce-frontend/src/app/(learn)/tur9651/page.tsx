
import { tursuhanVeTursunaz } from '../_content/tursuhanVeTursunaz'
import TutorialComponent from '../TutorialComponent'

export default function Page() {
    return (
        <TutorialComponent
            lesson={tursuhanVeTursunaz}
            heroData={{
                imgSrc: '/videos/shorts/tursuhan-ve-tursunaz-orgu-ogrenme-seti-thumbnail-lossy-85.webp',
                oldVideoURL: tursuhanVeTursunaz.ytLink,
                imgAlt: 'örgü kitiyle yapılan minnoş amigurumi turşu çifti'
            }}
        />
    )
}