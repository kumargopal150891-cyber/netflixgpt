import React from "react";
import lang from "../utils/languageConstants";
import { useSelector } from "react-redux";

export const GptSearchBar = () => {
  const selectedLang = useSelector((store) => store.config?.preferedLang);
  return (
    <div className=" justify-between pt-[10%] flex justify-center">
      <form className="bg-black w-1/2 grid grid-cols-12">
        <input
          type="text"
          className="p-4 py-2 m-4 bg-white col-span-9"
          placeholder={lang?.[selectedLang]?.gptSearchPlaceHolder}
        />
        <button
          type="button"
          className="py-2 m-4 px-4 bg-red-700 text-white rounded-lg col-span-3"
        >
          {lang?.[selectedLang]?.search}
        </button>
      </form>
    </div>
  );
};
