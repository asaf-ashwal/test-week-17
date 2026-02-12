import React from "react";
import TableRow from "../TableRow/index";
import style from "./style.module.css";
function index({ data }) {
  // console.log(data);

  return (
    <table>
      <tr>
        <th>Name</th>
        <th>Organization</th>
        <th>Attacks</th>
        <th>Status</th>
        <th>Summary</th>
        <th>icon</th>
      </tr>
      {data.map((v) => (
        <TableRow terorist={v} />
      ))}
    </table>
  );
}

export default index;
