import React from "react";
import style from "./style.module.css";
import TableRow from "../TableRow/index";
function index({ data }) {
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
