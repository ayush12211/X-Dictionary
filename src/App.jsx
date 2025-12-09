import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [dictionary] = useState([
    {
      word: "React",
      meaning: "A JavaScript library for building user interfaces.",
    },

    { word: "Component", meaning: "A reusable building block in React." },

    { word: "State", meaning: "An object that stores data for a component." },
  ]);

  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleSearch=()=>{
    const found=dictionary.find(
      (item)=>item.word.toLowerCase()===input.toLowerCase()
    );
    if(found){
      setResult(found.meaning)
    }else{
      setResult("Word not found in the dictionary.")
    }
  }

  return (
    <>
      <h1>Distionary App</h1>
      <input
        type="text"
        placeholder="Search for a word..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleSearch} >Search</button>
      <h3>Definition: </h3>
      <p>{result}</p>
    </>
  );
}

export default App;
