import React from "react";

import style from "./style.module.css";
function index({ imageUrl, name, organization }) {
    //console.log({ imageUrl, name, organization });
    
    return (
    <td className={`${style.nameTd}`}>
      <img src={imageUrl} alt="" />
      <p>{name}</p>
      <p>{organization}</p>
    </td>
  );
}

export default index;
