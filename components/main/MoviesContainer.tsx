import { MovieType } from "@/types";
import { MovieCard } from "./MovieCard";

type MoviesContainerProps = {
  movies: MovieType[];
  title: string;
};

export const MoviesContainer = ({ movies, title }: MoviesContainerProps) => {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-4 mb-[52px] ml-[81.5px]">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className=" flex gap-4 flex-wrap">
          {movies.slice(0, 10).map((movie) => (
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
