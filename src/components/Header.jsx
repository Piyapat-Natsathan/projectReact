import "./Header.css";
import { LuSunMedium } from "react-icons/lu";
import { LuSunMoon } from "react-icons/lu";

const Header = ({title,theme,setTheme}) => {

  function toggleTheme(){
    if(theme === "light"){
      setTheme("dark")
    }else{
      setTheme("light")
    }
  }

  return (
    <nav>
      <h1>{title}</h1>
      <span onClick={toggleTheme}>
        {theme === "light" ? <LuSunMedium size={30}/> : <LuSunMoon size={30}/> }

      </span>
    </nav>
  );
}

export default Header;
