// src/pageA.jsx
import { useNavigate } from "react-router-dom"; // React Routerを使うためのもの

function PageA() {
  const navigate = useNavigate();
  const changePage = () => {
    navigate("/pageB");
  };
  return (
    <>
      <h1>pageA</h1>
      <button onClick={changePage}>pageBへ遷移</button>
    </>
  );
}
export default PageA;
