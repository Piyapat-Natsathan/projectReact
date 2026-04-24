import Header from "./components/Header";
import PersonList from "./components/PersonList";
import "./App.css";
import { useState, useEffect } from "react";
import AddFrom from "./components/AddForm";

function App() {
  const [data, setData] = useState([
    { id: 1, name: "Piyapat", gender: "ชาย" },
    { id: 2, name: "Ploypilin", gender: "หญิง" },
    { id: 3, name: "Pongsakorn", gender: "ชาย" },
    { id: 4, name: "Piyatida", gender: "หญิง" },
  ]);

  const [theme, setTheme] = useState(localStorage.getItem("mode") || "light") 

  function deleteUser(id) {
    const result = data.filter((user) => user.id !== id); // Arrayใหม่
    setData(result);
  }
  useEffect(() => {
    localStorage.setItem("mode",theme)
  }, [theme]);

  return (
    <div className={theme}>
      <div className="App">
        <Header title="Person Manager" theme={theme} setTheme={setTheme} />
        <main>
          <AddFrom data={data} setData={setData} />
          <PersonList data={data} deleteUser={deleteUser} />
        </main>
      </div>
    </div>
  );
}
export default App;
