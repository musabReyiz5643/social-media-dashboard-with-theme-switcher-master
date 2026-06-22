import {
  ContextTitleObject,
  SecondContainerObject,
} from "../../database/ContextData";

const SecondCol = ({ activeDark }) => {
  return (
    <div className="w-full h-auto mt-10 flex flex-col gap-10 py-5 px-5 2xl:px-0 2xl:py-0">
      <h1
        className={`text-3xl font-bold  ${!activeDark ? "text-(--text-light-secondary)" : "text-white"}`}
      >
        {ContextTitleObject.SecondMainTitle}
      </h1>
      <div className="w-full h-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  xl:grid-cols-4 gap-5">
        {SecondContainerObject.map((element, index) => (
          <div
            className={`${!activeDark ? "bg-(--bg-light-card) hover:bg-bg-hover" : "bg-(--bg-dark-card) hover:bg-bg-hover-dark"} p-5 rounded-sm flex flex-col gap-5  cursor-pointer animation-component`}
            key={index}
          >
            <div className="w-full h-auto flex items-center justify-between">
              <p className="text-xl font-bold text-(--text-light-secondary)">
                {element.Title}
              </p>
              <img src={element.Image} alt="" />
            </div>
            <div className="w-full h-auto flex items-center justify-between">
              <p
                className={`text-5xl font-bold ${!activeDark ? "text-black" : "text-white"}`}
              >
                {element.Number}
              </p>
              <div className="flex gap-2 items-center justify-center">
                <span
                  className={`text-base font-bold ${element.Direction == "Up" ? "text-green-500" : "text-red-500"}`}
                >
                  {element.Increase}
                </span>
                <img src={element.UpIcon} alt="" className="w-3" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecondCol;
