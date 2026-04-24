import { useState } from "react";
import { FaRegEye } from "react-icons/fa"; // เปิดตา
import { FaRegEyeSlash } from "react-icons/fa"; // ปิดตา

import "./PersonList.css";
import User from "./User";

export default function PersonList(props) {
  const { data, deleteUser } = props;
  const [show, setShow] = useState(true);
  const myStyle = {
    color: "red",
    fontSize: "30px",
  };

  return (
    <div className="container">
      <div className="header">
        <h2 style={myStyle}>จำนวนประชากร {data.length} คน</h2>
        <span onClick={() => setShow(!show)}>
          {show ? <FaRegEyeSlash size={30}/> : <FaRegEye size={30}/> }
        </span>
      </div>
      <ul>
        {show &&
          data.map((item) => (
            <User key={item.id} item={item} deleteUser={deleteUser} />
          ))}
      </ul>
    </div>
  );
}
