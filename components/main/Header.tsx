import { Search } from "lucide-react";
import { Input } from "../ui/input";
import { GenreDropdown } from "./GenreDropdown";
import { ThemeToggler } from "./ThemeToggler";

import { FiFilm } from "react-icons/fi";

export const Header = () => {
  return (
    <header className="w-full">
      <div className="max-w-[1280px] flex justify-between m-auto items-center py-3">
        <div className="flex gap-[8px] font-bold italic items-center text-indigo-700">
          <FiFilm className="w-[20px] h-[20px]" />
          Movie Z
        </div>
        <div className="flex gap-5">
          <GenreDropdown />
          <div className="flex items-center">
            <Search className="-mr-8" />
            <Input className="pl-10" placeholder="Search.." />
          </div>
        </div>
        <div>
          <ThemeToggler />
        </div>
      </div>
    </header>
  );
};
