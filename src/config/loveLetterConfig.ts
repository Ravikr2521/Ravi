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
        alt: "Ravi and Jyoti walking hand in hand",
      },
      {
        src: "/images/memories/img-2.jpeg",
        alt: "Ravi and Jyoti dancing together",
      },
      {
        src: "/images/memories/img-3.jpeg",
        alt: "Ravi and Jyoti laughing together at sunset",
      },
      {
        src: "/images/memories/img-6.jpeg",
        alt: "Ravi and Jyoti walking in the golden light",
      },
      {
        src: "/images/memories/img-8.jpeg",
        alt: "Ravi and Jyoti sitting close together",
      },
    ] satisfies MemoryPhoto[],
    galleryPhotos: [
      {
        src: "/images/memories/img-4.jpeg",
        alt: "Ravi and Jyoti, a favourite memory",
      },
      { src: "/images/memories/img-5.jpeg", alt: "A happy moment together" },
      {
        src: "/images/memories/img-7.jpeg",
        alt: "A lovely memory of Ravi and Jyoti",
      },
      { src: "/images/memories/img-10.jpeg", alt: "A special day together" },
      { src: "/images/memories/img-11.jpeg", alt: "A sweet memory together" },
      { src: "/images/memories/img-12.jpeg", alt: "Ravi and Jyoti, together" },
      { src: "/images/memories/img-13.jpeg", alt: "One more favourite memory" },
      { src: "/images/memories/img-14.JPG", alt: "One more favourite memory" },
      { src: "/images/memories/img-15.JPG", alt: "One more favourite memory" },
      { src: "/images/memories/img-16.JPG", alt: "One more favourite memory" },
    ] satisfies MemoryPhoto[],
  },
};
