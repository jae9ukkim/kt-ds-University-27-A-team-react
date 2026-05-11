import "./App.css";
import { ToolkitProvider } from "./components/ihg/store/Provider";
import MainRouter from "./components/ihg/page/MainRouter";

export default function App() {
  return (
    <ToolkitProvider>
      <MainRouter />
    </ToolkitProvider>
  );
}
