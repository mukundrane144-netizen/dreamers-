import { HomeExperience } from "@/components/HomeExperience";
import { HomePagePreloader } from "@/components/HomePagePreloader";
import { getBrandShots } from "@/lib/getBrandShots";

export default function Home() {
  const brandShots = getBrandShots();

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

  const brandLogos = Array.from(
    { length: 23 },
    (_, index) => `/logos/${String(index + 1).padStart(2, "0")}.jpeg`,
  );

  const allImages = [...new Set([...heroImages, ...brandLogos, ...brandShots])];

  return (
    <HomePagePreloader images={allImages}>
      <HomeExperience brandShots={brandShots} />
    </HomePagePreloader>
  );
}
