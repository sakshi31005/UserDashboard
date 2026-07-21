import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import "./index.css";


import Users from "./pages/Users";
import UseUsers from "./hooks/UseUser";

import UserDetails from "./pages/UserDetails";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Users />}
        />

        <Route
          path="/users/:id"
          element={<UserDetails />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;