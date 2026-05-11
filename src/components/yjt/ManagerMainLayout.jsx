import { Link, Outlet } from "react-router-dom";

const ManagerMainLayout = () => {
  return (
    <>
      <Outlet />
      <ul>
        <li>
          <Link to="/addAdmin">addAdmin</Link>
        </li>
        <li>
          {" "}
          <Link to="/addUser">addUser</Link>
        </li>
        <li>
          {" "}
          <Link to="/adminList">adminList</Link>
        </li>
        <li>
          {" "}
          <Link to="/userList">userList</Link>
        </li>
        <li>
          {" "}
          <Link to="/adminDetail">adminDetail</Link>
        </li>
        <li>
          {" "}
          <Link to="/userDetail">userDetail</Link>
        </li>
        <li>
          {" "}
          <Link to="/loginHistory">loginHistory</Link>
        </li>
      </ul>
    </>
  );
};
export default ManagerMainLayout;
