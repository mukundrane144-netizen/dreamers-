import { HomeExperience } from "@/components/HomeExperience";
import { HomePagePreloader } from "@/components/HomePagePreloader";

export default function Home() {
  const brandShots: string[] = [
    "/brand-shots/shvetah 2 .jpg.jpeg",
    "/brand-shots/shvetah 3 .jpg.jpeg",
    "/brand-shots/wrap 2 .JPG.jpeg",
    "/brand-shots/IMG_9181.JPG.jpeg",
    "/brand-shots/bouche 2 .jpg.jpeg",
    "/brand-shots/meir living 1 .jpg.jpeg",
    "/brand-shots/meir living 2 .jpg.jpeg",
  ];

  const heroImages = [
    "/landing/DSC07028 2.jpg.jpeg",
    "/landing/IMG_9389.jpg.jpeg",
    "/landing/bouche 2 .jpg.jpeg",
    "/landing/meir living 2 .jpg.jpeg",
    "/landing/Colorful and Animated Good Morning Motivational Quote Your Story - 2.jpg (1).jpeg",
    "/landing/shvetah 1 .jpg.jpeg",
    "/landing/1111.PNG",
    "/landing/222.PNG",
  ];

  const brandLogos = Array.from({ length: 23 }, (_, index) => 
    `/logos/${String(index + 1).padStart(2, "0")}.jpeg`
  );

  const commonImages = [
    '/brand/bg1.png',
    '/brand/logo.svg',
    '/brand/logo-solid.png',
  ];

  const allImages = [...new Set([
    ...heroImages,
    ...brandLogos,
    ...commonImages,
    ...brandShots
  ])];

  return (
    <HomePagePreloader images={allImages}>
      <HomeExperience brandShots={brandShots} />
    </HomePagePreloader>
  );
}
