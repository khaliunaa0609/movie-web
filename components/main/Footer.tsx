import { FiFilm, FiPhone } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";
import { FooterContact } from "./FooterContact";

export const Footer = () => {
  return (
    <footer className="bg-indigo-700 text-[#FAFAFA] font-inter w-full">
      <div className="max-w-[1280px] py-[40px] px-[80px] flex justify-between">
        <section>
          <div className="flex gap-[8px] font-bold italic items-center">
            <FiFilm className="w-[20px] h-[20px]" /> Movie Z
          </div>
          <p className="text-sm">© 2024 Movie Z. All Rights Reserved.</p>
        </section>
        <section className="flex flex-row gap-[96px]">
          <div className="flex flex-col gap-[12px]">
            Contact information
            <div className="flex items-center gap-[12px]">
              <MdOutlineEmail className="w-[16px] h-[16px]" />
              <FooterContact type="Email:" info="support@movieZ.com" />
            </div>
            <div className="flex items-center gap-[12px]">
              <FiPhone className="w-[16px] h-[16px]" />
              <FooterContact type="Phone :" info="+976 (11) 123-4567" />
            </div>
          </div>
          <div className="flex flex-col gap-[12px]">
            Follow us
            <div className="flex gap-[12px] font-medium">
              <a href="">Facebook</a>
              <a href="">Instagram</a>
              <a href="">Twitter</a>
              <a href="">Youtube</a>
            </div>
          </div>
        </section>
      </div>
    </footer>
  );
};
