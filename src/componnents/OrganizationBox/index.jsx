import React from 'react'
import style from "./style.module.css";

function index({organization}) {
  return (
    <td className={`${style.OrganizationBox}`}>{organization}</td>
  )
}

export default index