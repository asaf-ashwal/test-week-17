import { useState } from "react";
import Header from "./componnents/Header/index";
import Layout from "./componnents/Layout/index";
import "./App.css";
import data from "./data.json";

function App() {
  const [filteredData, setFilteredData] = useState(data);

  return (
    <>
      <Header
        data={data}
        filteredData={filteredData}
        setFilteredData={setFilteredData}
      />
      <Layout data={filteredData} />
    </>
  );
}

export default App;
