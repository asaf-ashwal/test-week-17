import React from "react";
import style from "./style.module.css";

function index({ status }) {
  return (
    <td>
      <div className={`${style.box} ${style[status]}`}>{status}</div>
    </td>
  );
}

export default index;
