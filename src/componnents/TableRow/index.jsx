import React from "react";
import style from "./style.module.css";
import NameBox from "../NameBox/index";
import OrganizationBox from "../OrganizationBox/index";
import AttacksBoxs from "../AttacksBoxs/index";
import Status from "../Status/index";
import Summary from "../Summary/index";

function index({ terorist }) {
  // console.log(terorist);

  const {
    imageUrl,
    name,
    organization,
    attacksCount,
    status,
    relationToIsraelSummary,
  } = terorist;
  // console.log({ imageUrl, name, organization });

  return (
    <tr>
      <NameBox imageUrl={imageUrl} name={name} organization={organization} />
      <OrganizationBox organization={organization} />
      <AttacksBoxs attacksCount={attacksCount} />
      <Status status={status} />
      <Summary summary={relationToIsraelSummary} />

      <td className={`${style.options}`}>...</td>
    </tr>
  );
}

export default index;
