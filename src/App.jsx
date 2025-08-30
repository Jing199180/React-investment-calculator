import { useState } from "react";
import Header from "./components/Header";
import Results from "./components/Results";
import UserInput from "./components/UserInput";

function App() {
  // 用一個物件來統一管控state
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  const inputIsValid = userInput.duration >= 1;

  function handleInput(inputIdentfier, value) {
    //箭頭函數如果是一行以上程式碼，需要return
    setUserInput((prev) => {
      return { ...prev, [inputIdentfier]: value };
    });
  }

  return (
    <>
      <Header />
      <UserInput input={userInput} onChange={handleInput} />
      {!inputIsValid && (
        <p className="center">Please enter a duration greater than zero.</p>
      )}
      {inputIsValid && <Results input={userInput} />}
    </>
  );
}

export default App;
