import "./App.css";

import HeadPart from "./components/HeadPart";

/*Cols Parts İmport */
import FirstCol from "./components/ColParts/FirstCol";
import SecondCol from "./components/ColParts/SecondCol";
import { useState } from "react";
import Footer from "./components/Footer";

const App = () => {
  const [activeDark, setActiveDark] = useState(false);

  return (
    <div
      className={`w-full min-h-screen  ${!activeDark ? "bg-(--bg-light-main)" : "bg-(--bg-dark-main)"}`}
    >
      <div className="max-w-375 h-auto mx-auto ">
        <HeadPart activeDark={activeDark} setActiveDark={setActiveDark} />
        <FirstCol activeDark={activeDark} />
        <SecondCol activeDark={activeDark} />
		<Footer />
      </div>
    </div>
  );
};

export default App;
