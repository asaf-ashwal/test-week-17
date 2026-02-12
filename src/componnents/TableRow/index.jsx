import React, { useState } from "react";
import style from "./style.module.css";
import NameBox from "../NameBox/index";
import OrganizationBox from "../OrganizationBox/index";
import AttacksBoxs from "../AttacksBoxs/index";
import Status from "../Status/index";
import Summary from "../Summary/index";
import TeroristCard from "../TeroristCard/index";

function index({ terorist }) {

  const {
    imageUrl,
    name,
    organization,
    attacksCount,
    status,
    relationToIsraelSummary,
  } = terorist;
const [display, setdisplay] = useState(false)
  return (
    <tr onClick={()=>{
     setdisplay(!display)
      
    //  return <TeroristCard data={data[0]} />

    }}>
      <NameBox imageUrl={imageUrl} name={name} organization={organization} />
      <OrganizationBox organization={organization} />
      <AttacksBoxs attacksCount={attacksCount} />
      <Status status={status} />
      <Summary summary={relationToIsraelSummary} />

      <td className={`${style.options}`}>...</td>
      <TeroristCard display={display} data={terorist} />
    </tr>
  );
}

export default index;
