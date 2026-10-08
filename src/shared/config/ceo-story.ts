export type CeoStoryAsset = {
  src: string;
  poster: string;
  name: string;
  role: string;
  duration: string;
  captions?: string;
  quote?: string;
};

// Set only when the approved CEO video, portrait and identification are available.
export const ceoStory: CeoStoryAsset | null = null;
