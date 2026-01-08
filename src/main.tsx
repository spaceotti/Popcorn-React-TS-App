import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
//import StarRating from "./components/StarRating";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    {/* <StarRating
      maxRating={5}
      color="#fcc419"
      size={32}
      messages={["Terrible", "Bad", "Ok", "Good", "Excellent"]}
      defaultRating={3}
    /> */}
  </StrictMode>
);
