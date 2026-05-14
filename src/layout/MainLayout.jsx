import { Outlet } from "react-router-dom";
import Header from "./Header";

const MainLayout = () => {
  return (
    <div className="app-layout">
      <Header />
      <div className="container main-layout">
        {/* URL에 따라 각 페이지 컴포넌트가 이 자리에 렌더링됩니다 */}
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
