"use client";
import Autoplay from "embla-carousel-autoplay";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import Link from "next/link";

const SubscribeCard = ({ amcLogos }) => {
    return (
        <div className="max-w-screen-xl mt-40 py-10 mx-auto">
            <Carousel
                className="w-full mx-auto"
                plugins={[
                    Autoplay({
                        delay: 2000,
                    }),
                ]}
            >
                <CarouselContent className="ml-1">
                    {amcLogos.map((logo, index) => (
                        <CarouselItem key={index} className="pl-1 md:basis-1/3 lg:basis-1/5">
                            <Link href={logo?.logourl} className="px-1 bg-white" target="_blank">
                                <Image
                                    src={`https://redvisionweb.com/${logo?.logo}`}
                                    alt={`Image ${index + 1}`}
                                    width={160}
                                    height={180}
                                    className="opacity-80 hover:opacity-100 transition ease-in-out duration-75 mx-auto"
                                />
                            </Link>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </div>
    );
};

export default SubscribeCard;