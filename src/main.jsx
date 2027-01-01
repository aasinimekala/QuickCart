import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import store from "./store.js";
import 'bootstrap/dist/css/bootstrap.min.css';

//find root element in index.html and render the application
createRoot(document.getElementById("root")).render(
  //strictmode identifies potential problems in application
  <StrictMode>
  {/*provider makes the redux store available to all components*/}
    <Provider store={store}>
    {/*renders the main app component*/}
      <App />
    </Provider>
  </StrictMode>,
);
