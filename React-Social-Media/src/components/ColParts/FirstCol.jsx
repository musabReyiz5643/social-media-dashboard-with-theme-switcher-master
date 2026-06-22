import { FirstContainerObject } from "../../database/ContextData";

const FirstCol = ({ activeDark }) => {
  return (
    <div className="w-full grid grid-cols-1 xl:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-5 px-5 xl:px-0 ">
      {FirstContainerObject.map((element, index) => (
        <div
          className={`first-col-card   cursor-pointer animation-component ${element.BorderColor} ${element.SocialIcon === "Instagram" ? "instagram-top-border border-t-0  " : "border-t-5"} ${!activeDark ? "bg-(--bg-light-card) hover:bg-bg-hover" : "bg-(--bg-dark-card) hover:bg-bg-hover-dark"}`}
          key={index}
        >
          <div className="w-full flex items-center justify-center h-auto gap-4">
            <img src={element.Image} alt="" className="w-7" />
            <span className="text-xl text-(--text-light-secondary)">
              {element.SocialLinks}
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 justify-center w-full h-auto uppercase">
            <h1
              className={`font-bold text-7xl ${!activeDark ? "text-black" : "text-white"}`}
            >
              {element.NumberFollower}
            </h1>
            <p
              className="text-(--text-light-secondary)"
              style={{ letterSpacing: "6px" }}
            >
              {element.Type}
            </p>
          </div>

          <div className="flex gap-2 items-center justify-center w-full h-auto uppercase">
            <img src={element.Icon} alt="" className="w-3" />
            <span
              className={`${element.SocialIcon === "Youtube" ? "text-red-500	" : "text-green-500"} font-bold `}
            >
              {element.Visit}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FirstCol;
