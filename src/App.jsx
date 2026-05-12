import { ToolkitProvider } from "./store/Provider";
import MainRouter from "./router/MainRouter";
export default function App() {
  return (
    <ToolkitProvider>
      <MainRouter />
    </ToolkitProvider>
  );
}
