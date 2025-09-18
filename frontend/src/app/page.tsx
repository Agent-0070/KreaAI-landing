import Image from "next/image";
import CarouselCard from "@/components/CarouselCard";
import HomeCard from "@/components/HomeCard";

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4">
       
        <CarouselCard />
        <HomeCard />
      </div>
    </div>
  );
}
