import logo from "../assets/investment-calculator-logo.png";
//用 import 的好處就是打包工具會自動幫你處理路徑，確保部署到伺服器時圖片還能正確顯示。

export default function Header() {
  return (
    <header id="header">
      <img src={logo} alt="logo showing a money bag" />
      <h1>Investment Calculator</h1>
    </header>
  );
}
