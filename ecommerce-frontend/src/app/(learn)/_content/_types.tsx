export type Overlay = {
    start: number,
    end: number,
    text: string,
    size: string,
}

export type ShortVideo = {
    id: string,
    videoId: string,
    overlays: Array<Overlay>,
    counter?: { start: number, targets: { round?: number, score: number }[], reset?: boolean },
    final?: boolean, // redirects when clicked on
    sendToHome?: boolean, // redirects when watched and then clicked to next
}

export type Section = {
    id: string,
    name: string,
    shortVideos: Array<ShortVideo>
}

export type Topic = {
    name: string,
    sections: Array<Section>
}

export type Lesson = {
    topics: Array<Topic>,
    link: string,
    ytLink: string,
}