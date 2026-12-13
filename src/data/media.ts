import beginning from "../assets/beginning.asset.json";
import memories from "../assets/memories.asset.json";
import music from "../assets/quiet-letter.asset.json";
// Replace these imports or URLs to personalize the letter's media.
export const media = {
  photographs: [
    { src: beginning.url, alt: "A remembered moment from a game", width: 768, height: 1024 },
    { src: memories.url, alt: "A sweet memory with strawberry cake", width: 720, height: 1280 },
  ],
  audio: music.url,
};
