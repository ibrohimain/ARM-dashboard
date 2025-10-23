import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./componets/footer/Footer";
import Home from "./page/home/Home";
import Home_header from "./componets/home_componet/home_header";
import Ilmiyuslubiy from "./componets/home_componet/home_bolimlar.jsx/Ilmiy-uslubiy";
import Resursxizmati from "./componets/home_componet/home_bolimlar.jsx/Resursxizmati";
import Axborotkutubxona from "./componets/home_componet/home_bolimlar.jsx/Axborotkutubxona";
import Xorijiyaxborot from "./componets/home_componet/home_bolimlar.jsx/Xorijiyaxborot";
import Elektronaxborotresurs from "./componets/home_componet/home_bolimlar.jsx/Elektronaxborotresurs";
import Yangiliklar from "./componets/home_componet/yangiliklar/Yangiliklar";

function App() {
  return (
    <BrowserRouter>
      <div className="bg-white w-full h-auto">
        <Home_header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/arm/ilmiyuslubiy" element={<Ilmiyuslubiy />} />
          <Route path="/arm/katalog" element={<Axborotkutubxona />} />
          <Route path="/arm/xizmat" element={<Resursxizmati/>} />
          <Route path="/arm/elektron" element={<Elektronaxborotresurs />} />
          <Route path="/arm/xorijiy" element={<Xorijiyaxborot />} />
          <Route path="/tuzilma/yangiliklar" element={<Yangiliklar />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
