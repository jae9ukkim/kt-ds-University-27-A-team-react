import { ToolkitProvider } from "./components/ihg/store/Provider";
import MainRouter from "./router/MainRouter";
export default function App() {
  return (
    <ToolkitProvider>
      <MainRouter />
    </ToolkitProvider>
  );
}
