import { useState } from "react";

export default function UserInput({ input, onChange }) {
  // 把狀態管理提升至 App.jsx

  // 用一個物件來統一管控state
  // const [userInput, setUserInput] = useState({
  //   initialInvestment: 10000,
  //   annualInvestment: 1200,
  //   expectedReturn: 6,
  //   duration: 10,
  // });

  // function handleInput(inputIdentfier, value) {
  //   //箭頭函數如果是一行以上程式碼，需要return
  //   setUserInput((prev) => {
  //     return { ...prev, [inputIdentfier]: value };
  //   });
  // }

  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label>Intial Investment</label>
          <input
            type="number"
            required
            value={input.initialInvestment}
            onChange={(e) =>
              onChange("initialInvestment", Number(e.target.value))
            }
          ></input>
        </p>
        <p>
          <label>Annual Investment</label>
          <input
            type="number"
            required
            value={input.annualInvestment}
            onChange={(e) =>
              onChange("annualInvestment", Number(e.target.value))
            }
          ></input>
        </p>
      </div>
      <div className="input-group">
        <p>
          <label>Expected Return</label>
          <input
            type="number"
            required
            value={input.expectedReturn}
            onChange={(e) => onChange("expectedReturn", Number(e.target.value))}
          ></input>
        </p>
        <p>
          <label>Duration</label>
          <input
            type="number"
            required
            value={input.duration}
            onChange={(e) => onChange("duration", Number(e.target.value))}
          ></input>
        </p>
      </div>
    </section>
  );
}
