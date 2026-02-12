import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Header from "./componnents/Header/index";
import Layout from "./componnents/Layout/index";
import TeroristCard from "./componnents/TeroristCard/index";
import "./App.css";
import data from "./data.json";

function App() {
  const [filteredData, setFilteredData] = useState(data)
  // console.log(filteredData.length);

  return (
    <>
      <Header data={data} filteredData={filteredData} setFilteredData={setFilteredData} />
      {/* <TeroristCard data={data[0]} /> */}
      
      <Layout data={filteredData} />
    </>
  );
}

export default App;
