import { Routes, Route } from "react-router-dom";
import Checkout from "./pages/Checkout";
import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer";

function App() {
  return (
    <>
      <NavBar />

      <Routes>
        <Route
          path="/"
          element={<ItemListContainer greeting="Bienvenido a nuestra tienda" />}
        />

        <Route path="/product/:id" element={<ItemDetailContainer />} />

        <Route path="/cart" element={<Checkout />} />
      </Routes>
    </>
  );
}

export default App;
