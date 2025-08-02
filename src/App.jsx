import {Route, Routes} from "react-router-dom";
import Main from './Components/Main.jsx';
import InsertUser from "./Components/InsertUser.jsx";
import DeleteUser from "./Components/DeleteUser.jsx";
import UpdateUser from "./Components/UpdateUser.jsx";
import RetrieveUsers from "./Components/RetriveUsers.jsx";
function App() {

  return (
    <>
      <Routes>
          <Route path="/" element={<Main/>} />
          <Route path="/insert" element={<InsertUser/>} />
          <Route path="/update" element={<UpdateUser/>} />
          <Route path="/retrieve" element={<RetrieveUsers/>} />
          <Route path="/delete" element={<DeleteUser/>} />
      </Routes>
    </>
  )
}

export default App
