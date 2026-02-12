import React from "react";
import style from "./style.module.css";
function index({ filteredData, setFilteredData, data }) {
  function searchName(e) {
    setFilteredData(
      data.filter((el) => {
        return el.name.includes(e.target.value);
      }),
    );
  }

  function searchAttacks(e) {
    if (e.target.value === "") {
      setFilteredData(data);
    } else {
      setFilteredData(
        data.filter((el) => {
          return el.attacksCount == e.target.value;
        }),
      );
    }
  }
  function handleSelect(e) {
    if (e.target.value == "all") {
      setFilteredData(data);
    } else {
      setFilteredData(
        data.filter((el) => {
          return el.status === e.target.value;
        }),
      );
    }
  }
  function handleClick(e) {
    const fData = data
      .filter((el) => el.imageUrl && el.status === "active")
      .sort((a, b) => a.attacksCount - b.attacksCount);
    setFilteredData([fData[fData.length - 1]]);
  }

  return (
    <header>
      <h1>Threat Actor Database</h1>
      <nav>
        <input
          type="text"
          onChange={searchName}
          placeholder="Search By Name..."
        />
        <input
          min={0}
          type="number"
          placeholder="Search By Attacks"
          onChange={searchAttacks}
        />
        <select onChange={handleSelect} name="status" id="">
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="quiet">Quiet</option>
          <option value="dead">Dead</option>
          <option value="agent"> Israeli Agent</option>
        </select>
        <button onClick={handleClick}>Find Most Dangerous</button>
      </nav>
    </header>
  );
}

export default index;
