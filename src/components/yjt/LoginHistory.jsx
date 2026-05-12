import { datas } from "./data/PageData";
import { SelectData } from "../common/Select/SelectData";
import "./css/LoginHistory.css";
import Select from "../common/Select/Select";
const LoginHistory = ({ name }) => {
  const data = datas[name];
  if (!data) {
    return <h1>데이터 없음</h1>;
  }
  return (
    <>
      <h1>{data.title}</h1>

      <div className="lframe">
        <select className="log-searchBox" name="" id="">
          <option value="관리자">관리자</option>
          <option value="사용자">사용자</option>
        </select>
        <div className="log-frame">
          <div className="log-top-frame">
            <label>아이디</label>
            <input className="log-input" type="text" />
          </div>
          <div className="log-top-frame">
            <label for="company">회사명</label>
            <input
              className="log-input"
              list="companyOptions"
              id="company"
              name="company"
            />
            <Select options={SelectData} />
            <datalist id="companyOptions">
              <option value="KT" />
              <option value="KTDS" />
              <option value="SKT" />
            </datalist>
          </div>
        </div>
      </div>
      <div className="lframe">
        <label>로그인날짜</label>
        <input type="date" />
        <label>결과</label>
        <select className="log-selectBox" name="" id="">
          <option value="성공">성공</option>
          <option value="실패">실패</option>
          <option value="잠금">잠금</option>
        </select>
        <button className="log-searchBox">검색</button>
      </div>
      <table className="llistTable">
        <thead>
          <tr>
            <th>사용자 유형</th>
            <th>아이디</th>
            <th>사용자 이름</th>
            <th>회사명</th>
            <th>로그인결과</th>
            <th>로그인시간</th>
            <th>누적실패횟수</th>
            <th>실패사유</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>data</td>
            <td>data</td>
            <td>data</td>
            <td>data</td>
            <td>data</td>
            <td>data</td>
            <td>data</td>
            <td>data</td>
          </tr>
        </tbody>
      </table>
      <div className="lbuttonGroup">
        <button>Excel</button>
      </div>
    </>
  );
};
export default LoginHistory;
