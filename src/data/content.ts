export const content = {
  introduction: {
    eyebrow: "01 / A LITTLE SOMETHING",
    opening: "Some people make ordinary days feel",
    emphasis: "a little more special.",
    message:
      "This is simply a small reminder of how much someone can mean in another person’s life.",
    footnote: "Nothing grand. Just something honest.",
  },
  memories: [
    {
      label: "01 — THE BEGINNING",
      title: "The moment everything felt different.",
      paragraph:
        "It wasn’t a grand moment. It was something quieter — a conversation, a smile, the way you made an ordinary day feel a little less ordinary. Somewhere in between, I found myself looking forward to you.",
      caption: "Some beginnings happen quietly.",
    },
    {
      label: "02 — MEMORIES",
      title: "Little moments, lasting memories.",
      paragraph:
        "The conversations that lasted a little longer. The laughter over nothing in particular. Those simple moments may have seemed small, but they became the ones I keep returning to. Somehow, the best memories always have you in them.",
      caption: "The little things were never really little.",
    },
  ],
  note: {
    eyebrow: "04 / A NOTE FOR YOU",
    paragraphs: [
      "Thank you for being exactly who you are. For your warmth, your kindness, and the quiet way you make life feel a little brighter.",
      "I don’t always find the right words, but I hope you know how much your presence means to me. There is something truly special about having you in my life — something I don’t take for granted. This little letter is simply my way of saying that I notice, I remember, and I appreciate you more than you might know.",
      "Some people are a beautiful part of the story. You are one of mine.",
    ],
    signature: "With appreciation,",
    sender: "Me.",
  },
};

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — A Little Something` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
