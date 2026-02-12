import React from "react";
import style from "./style.module.css";

function index({ attacksCount }) {
  return (
    <td className={`${style.attacksBoxs}`}>
      <div>Attacks</div>
      <p>{attacksCount}</p>
    </td>
  );
}

export default index;
