import { ContextTitleObject } from "../database/ContextData";

const HeadPart = ({ activeDark, setActiveDark }) => {
  return (
    <div className="w-full h-auto py-10 flex flex-col md:flex-row items-center justify-between px-5 2xl:px-0 ">
      <div className="w-full md:w-auto h-auto flex flex-col gap-4">
        <h1
          className={`font-bold text-2xl md:text-3xl 2xl:text-4xl ${!activeDark ? "text-(--text-light-primary)" : "text-white"} `}
        >
          {ContextTitleObject.MainTitle}
        </h1>
        <p className={"font-bold text-xl text-(--text-light-secondary) b "}>
          {ContextTitleObject.SubTitle}
        </p>
      </div>
      <div className="w-full h-[0.5px] bg-(--text-light-secondary) my-5 md:hidden"></div>
      <div className="w-full md:w-auto h-auto flex items-center justify-between  gap-4 ">
        <span
          className={`font-bold text-lg md:text-base ${!activeDark ? "text-(--text-light-secondary)" : "text-white"}`}
        >
          {ContextTitleObject.Mode}
        </span>
        <label className="relative inline-flex items-center cursor-pointer">
          {/* Gizli Checkbox - Erişilebilirlik için gerekli */}
          <input
            type="checkbox"
            className="sr-only peer"
            checked={activeDark}
            onChange={() => setActiveDark((prev) => !prev)}
          />

          {/* Buton Gövdesi (Track) */}
          <div className="w-13 h-7 bg-toggle-light rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-0 after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white   after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:peer-checked:[background-image:var(--gradient-toggle-dark)] "></div>
        </label>
      </div>
    </div>
  );
};

export default HeadPart;
