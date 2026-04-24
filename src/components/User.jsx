import moon from "../assets/moon.png";
import cony from "../assets/cony.png";

export default function User({item,deleteUser}) {
  return (
    <>
      <li
        style={{
          borderStyle: "solid",
          borderColor: item.gender === "ชาย" ? "skyblue" : "pink",
        }}
      >
        {
          <img
            className={item.gender === "ชาย" ? "moon" : "cony"}
            src={item.gender === "ชาย" ? moon : cony}
            width={50}
            height={50}
          /> /* แสดงรูปตามเพศ */
        }
        <p>{item.name} </p>
        <div className="control">
          <button onClick={()=>deleteUser(item.id)} style={{ backgroundColor: "red", color:"white"}}>ลบ</button>
        </div>
      </li>
    </>
  );
}
