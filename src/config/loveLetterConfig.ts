export interface MemoryPhoto {
  src: string;
  alt: string;
}

export const LOVE_LETTER_CONFIG = {
  site: {
    title: "For Jyoti, with all my heart",
    description: "A personal love letter from Ravi to Jyoti.",
  },
  names: {
    husband: "Ravi",
    wife: "Jyoti",
    sonNickname: "Tingi",
    sonBirthDate: "30 October 2026",
  },
  media: {
    song: "/media/song.mp3",
    featuredPhotos: [
      {
        src: "/images/memories/img-1.jpeg",
        alt: "Jyoti in a maroon saree",
      },
      {
        src: "/images/memories/img-2.jpeg",
        alt: "Ravi and Jyoti holding hands",
      },
      {
        src: "/images/memories/img-3.jpeg",
        alt: "Ravi kissing Jyoti’s forehead",
      },
      {
        src: "/images/memories/img-6.jpeg",
        alt: "Ravi and Jyoti in winter clothes",
      },
      {
        src: "/images/memories/img-8.jpeg",
        alt: "Ravi and Jyoti in a car selfie",
      },
    ] satisfies MemoryPhoto[],
    galleryPhotos: [
      {
        src: "/images/memories/img-4.jpeg",
        alt: "Ravi and Jyoti’s mirror selfie",
      },
      {
        src: "/images/memories/img-5.jpeg",
        alt: "Ravi and Jyoti gazing at each other",
      },
      {
        src: "/images/memories/img-7.jpeg",
        alt: "Jyoti in a blue floral top",
      },
      {
        src: "/images/memories/img-10.jpeg",
        alt: "Ravi and Jyoti in red",
      },
      {
        src: "/images/memories/img-11.jpeg",
        alt: "Ravi and Jyoti with their baby",
      },
      {
        src: "/images/memories/img-12.jpeg",
        alt: "Ravi and Jyoti shopping",
      },
      {
        src: "/images/memories/img-13.jpeg",
        alt: "Ravi and Jyoti outdoors",
      },
      {
        src: "/images/memories/img-14.JPG",
        alt: "Ravi and Jyoti embracing outdoors",
      },
      {
        src: "/images/memories/img-15.jpg",
        alt: "Ravi and Jyoti at home",
      },
      {
        src: "/images/memories/img-16.jpg",
        alt: "Ravi and Jyoti’s selfie",
      },
    ] satisfies MemoryPhoto[],
  },
};
