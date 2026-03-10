// src/pageA.jsx
import { useNavigate } from "react-router-dom"; // React Routerを使うためのもの
import Button from "./Component/Button"; // Buttonコンポーネントを参照
import { useState } from "react";

function PageA() {
  const [text, setText] = useState("sign in");
  const signout = () => {
    setText("sign out");
  };
  const navigate = useNavigate();
  const changePage = () => {
    navigate("/pageB");
  };
  return (
    <>
      <p>{text}</p>
      <h1>pageA</h1>
      <Button onClick={changePage}>pageBへ遷移</Button>
      <Button onClick={signout}>change text</Button>
    </>
  );
}
export default PageA;
