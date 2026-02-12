import React from "react";
import style from "./style.module.css";
function index({ filteredData, setFilteredData, data }) {
  return (
    <header>
      <h1>Threat Actor Database</h1>
      <nav>
        <input
          type="text"
          onChange={(e) => {
            setFilteredData(
              data.filter((el) => {
                return el.name.includes(e.target.value);
              }),
            );
          }}
          placeholder="Search By Name..."
        />
        <input
          min={0}
          type="number"
          placeholder="Search By Attacks"
          onChange={(e) => {
            console.log(e.target.value);
            
            if (e.target.value === '') {
              setFilteredData(data);
            } else {
              setFilteredData(
                data.filter((el) => {
                  return el.attacksCount == e.target.value;
                }),
              );
            }
          }}
        />
        <select
          onChange={(e) => {
            if (e.target.value == "all") {
              setFilteredData(data);
            } else {
              setFilteredData(
                data.filter((el) => {
                  return el.status === e.target.value;
                }),
              );
            }
          }}
          name="status"
          id=""
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="quiet">Quiet</option>
          <option value="dead">Dead</option>
          <option value="agent"> Israeli Agent</option>
        </select>
        <button
          onClick={(e) => {
            const fData = data
              .filter((el) => el.imageUrl && el.status === "active")
              .sort((a, b) => a.attacksCount - b.attacksCount);
            setFilteredData([fData[fData.length - 1]]);
          }}
        >
          Find Most Dangerous
        </button>
      </nav>
    </header>
  );
}

export default index;
