
import { gitgitcan } from '../_content/gitgitcan'
import TutorialComponent from '../TutorialComponent'

export default function Page() {
    return (
        <TutorialComponent
            lesson={gitgitcan}
            heroData={{
                imgSrc: '/videos/shorts/gitgitcan-orgu-ogrenme-seti-thumbnail-lossy-85.webp',
                oldVideoURL: gitgitcan.ytLink,
                imgAlt: 'örgü kitiyle yapılan minnoş amigurumi tavuk'
            }}
        />
    )
}