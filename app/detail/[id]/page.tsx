import { TrailerDialog } from "@/components/main/TrailerDialog";
import { TrailerResponseType } from "@/types";
import {
  getMovieDetail,
  getMovieTrailers,
  getCrewData,
  getSimilarMovies,
} from "@/utils/get-data";
import Image from "next/image";
import { MovieCard } from "@/components/main/MovieCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FaStar } from "react-icons/fa";

type DetailDynamicPageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({ params }: DetailDynamicPageProps) => {
  const dynamicParams = await params;
  const id = dynamicParams.id;
  const movieDetailData = await getMovieDetail(id);

  return {
    title: `MovieZ | ${movieDetailData.title}`,
  };
};

const DetailDynamicPage = async ({ params }: DetailDynamicPageProps) => {
  const dynamicParams = await params;
  const id = dynamicParams.id;
  const movieDetailData = await getMovieDetail(id);

  const trailerData: TrailerResponseType = await getMovieTrailers(id);
  const trailer = trailerData.results.find((item) => item.type === "Trailer");

  const crewData = await getCrewData(id);
  const similarMovies = await getSimilarMovies(id);

  const director = crewData.crew.find((c: any) => c.job === "Director");
  const writers = crewData.crew.filter((c: any) => c.department === "Writing");
  const stars = crewData.cast.slice(0, 3);

  return (
    <div className="flex flex-col px-12 py-8 gap-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold">{movieDetailData.title}</h1>
          <p className="text-muted-foreground">
            {movieDetailData.release_date} • PG •{" "}
            {Math.floor(movieDetailData.runtime / 60)}h{" "}
            {movieDetailData.runtime % 60}m
          </p>
        </div>
        <div className="flex flex-col items-center gap-2">
          Rating
          <div className="flex items-center gap-2">
            <FaStar color="#FDE047" />
            <p className="font-medium flex flex-col">
              <span>{movieDetailData.vote_average}/10</span>
              <span className="text-muted-foreground text-sm">
                ({movieDetailData.vote_count})
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-6 h-[428px] min-w-[1200px]">
        <Image
          src={`https://image.tmdb.org/t/p/w500${movieDetailData.poster_path}`}
          alt={movieDetailData.title}
          width={290}
          height={428}
          className="rounded-md"
        />
        <div className="relative box-border">
          <Image
            src={`https://image.tmdb.org/t/p/original${movieDetailData.backdrop_path}`}
            alt={movieDetailData.title}
            width={760}
            height={428}
            className="rounded-md"
          />
          <div className="absolute inset-0  mb-5 ml-5 flex items-end">
            <TrailerDialog youtubeKey={trailer?.key} />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {movieDetailData.genres.map((genre: any) => (
          <Badge key={genre.id} variant="outline">
            {genre.name}
          </Badge>
        ))}
      </div>

      <p className="text-lg leading-relaxed">{movieDetailData.overview}</p>

      <div className="space-y-2">
        <p>
          <span className="font-semibold">Director: </span>
          {director?.name}
        </p>
        <p>
          <span className="font-semibold">Writers: </span>
          {writers.map((w: any) => w.name).join(", ")}
        </p>
        <p>
          <span className="font-semibold">Stars: </span>
          {stars.map((s: any) => s.name).join(", ")}
        </p>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">More like this</h2>
          <Button variant="ghost" size="sm">
            See more →
          </Button>
        </div>
        <div className="flex flex-wrap gap-4">
          {similarMovies.results.slice(0, 5).map((movie: any) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              score={movie.vote_average}
              image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DetailDynamicPage;
