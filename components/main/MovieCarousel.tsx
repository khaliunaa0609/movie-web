"use client";
import * as React from "react";
import { FaStar } from "react-icons/fa";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { MovieType } from "@/types";

type MovieCarouselProps = {
  movies: MovieType[];
};

export function MovieCarousel({ movies }: MovieCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <>
      <Carousel setApi={setApi} className="w-max-[1440px] relative my-[40px]">
        <CarouselContent>
          {movies.slice(0, 3).map((movie, index) => (
            <CarouselItem key={index}>
              <div>
                <Card className="p-0">
                  <CardContent
                    className="flex aspect-video max-h-[600px] bg-cover bg-center"
                    style={{
                      backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
                    }}
                  >
                    <div className="text-4xl font-semibold text-white drop-shadow-lg">
                      <p className="text-base">Now Playing:</p>
                      <h1 className="font-bold text-3xl  ">{movie.title}</h1>
                      <div className="flex ">
                        <FaStar color="#FDE047" className="w-[28px] h-[28px]" />
                        <span className="text-large">{movie.vote_average}</span>
                        /10
                      </div>
                      <p>{movie.overview}</p>
                      <button className="p-2 bg-white text-secondary-foreground"></button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-13" />
        <CarouselNext className="right-13" />
      </Carousel>
      <div className="flex gap-2 absolute top-[635px] left-[50%]">
        {movies.slice(0, 3).map((movie, index) => (
          <div
            onClick={() => {
              api?.scrollTo(index);
            }}
            key={index}
            className={`rounded-full size-2 ${
              index + 1 === current ? "bg-white" : "bg-gray-600"
            }`}
          ></div>
        ))}
      </div>
    </>
  );
}
