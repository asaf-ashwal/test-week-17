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
            }
          }
          placeholder="Search By Name..."
        />
        <input
          min={0}
          type="number"
          placeholder="Search By Attacks"
          onChange={(e) => {
            if (!e.target.value > 1) {
              setFilteredData(data);
            } else {
            setFilteredData(
              data.filter((el) => {
                return el.attacksCount == e.target.value;
              }),
            );
          }}}
        />
        <select onSelect={(e)=>{
          
        }} name="status" id="">
          <option value="a">status</option>
        </select>
        <button>Find Most Dangerous</button>
      </nav>
    </header>
  );
}

export default index;
