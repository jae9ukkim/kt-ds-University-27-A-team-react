import { datas } from "./data/PageData";
import style from "./css/List.module.css";
import { Link } from "react-router-dom";
const AccountList = ({ name }) => {
  const onExcelButtonClickHandler = () => {
    console.log("onExcelButtonClickHandler");
  };
  const onResetButtonClickHandler = () => {
    console.log("onResetButtonClickHandler");
  };
  const onDeleteButtonClickHandler = () => {
    console.log("onDeleteButtonClickHandler");
  };
  const data = datas[name];
  if (!data) {
    return <h1>데이터 없음</h1>;
  }
  return (
    <>
      <h1>{data.title}</h1>
      <div className="aframe">
        {name === "adminList" ? (
          <div>
            <div>
              <label>회원명</label>
              <input type="text" />
            </div>
            <div>
              <label>회원이메일</label>
              <input type="text" />
            </div>
          </div>
        ) : (
          <>
            <div>
              <div className="layer">
                <label>회사아이디</label>
                <input type="text" />
              </div>
              <div>
                <label>등록기간</label>
                <input type="date" />
              </div>
            </div>
            <div>
              <div>
                <label>회사명</label>
                <input type="text" />
              </div>
              <div>
                <label>등록기간</label>
                <input type="date" />
              </div>
            </div>
            <div>
              <div>
                <label>회원명</label>
                <input type="text" />
              </div>
              <div>
                <label>회원이메일</label>
                <input type="text" />
              </div>
            </div>
          </>
        )}
      </div>
      <select className="selectBox" name="" id="">
        <option value="10">10개씩보기</option>
        <option value="30">30개씩보기</option>
        <option value="50">50개씩보기</option>
        <option value="100">100개씩보기</option>
      </select>
      <table className="listTable">
        <thead>
          <tr>
            <th>선택</th>
            <th>순번</th>
            <th>아이디</th>
            <th>회사명</th>
            <th>회원명</th>
            <th>회원이메일</th>
            <th>등록일</th>
            <th>마지막수정일</th>
            <th>등록자</th>
            <th>마지막수정자</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <input type="checkbox" name="" id="" />
            </td>
            <td>data</td>
            <td>data</td>
            <td>data</td>
            <td>
              {name === "adminList" ? (
                <Link to="/adminDetail">adminDetail</Link>
              ) : (
                <Link to="/userDetail">userDetail</Link>
              )}
            </td>
            <td>data</td>
            <td>data</td>
            <td>data</td>
            <td>data</td>
            <td>data</td>
          </tr>
        </tbody>
      </table>
      <div className="buttonGroup">
        <button onClick={onExcelButtonClickHandler}>Excel</button>
        <button onClick={onResetButtonClickHandler}>초기화</button>
        <button onClick={onDeleteButtonClickHandler}>삭제</button>
      </div>
    </>
  );
};
export default AccountList;
