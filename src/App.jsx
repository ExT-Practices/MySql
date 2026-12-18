import { Routes, Route } from "react-router-dom";
import Product from "./Product";
import Auth from "./Auth";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Product />} />
            <Route path="/auth" element={<Auth />} />
        </Routes>
    );
}

export default App;