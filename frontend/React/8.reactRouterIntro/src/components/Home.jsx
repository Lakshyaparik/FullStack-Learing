import { useNavigate } from "react-router";
export default function Home() {
    const navigate = useNavigate()
    const handleClick = ()=>{
      navigate('/about')
    }

    return (
      <>
      <h1>Home Page</h1>
      <button onClick={handleClick}
      >Go To about through navigate</button>
      </>
    );
}