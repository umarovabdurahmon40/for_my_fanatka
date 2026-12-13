export const content = {
  introduction: {
    eyebrow: "Just a litte gift for you",
    opening: "Some people make ordinary days feel",
    emphasis: "a little more special.",
    message:
      "This is simply a small reminder of how much someone can mean in another person’s life.",
    footnote: "Just something honest.",
  },
  memories: [
    {
      label: "01 — The Moment Everything Felt Different.",
      title: "The moment everything felt different.",
      paragraph:
        "You are in my thoughts more often than words could ever explain. Somehow, every little moment of my day finds its way back to you. I can’t imagine my days without you, nor can I picture a future where your presence isn’t something I look forward to. Even in the quietest moments, a part of my mind is always with you. It’s hard to explain, but life simply feels different when you are part of it.",
      caption: "Some beginnings happen quietly.",
    },
    {
      label: "02 — MEMORIES",
      title: "The Little Things I Miss.",
      paragraph:
        "Sometimes, you’d say things just to get on my nerves, and honestly, I wasn’t always a fan of those jokes. But somehow, I knew you enjoyed seeing my reactions. Looking back, even those little moments have their own place in my memories. It’s funny how the things that used to annoy me can become the things I find myself missing.",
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
    sender: "Your fan)))",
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
