import { datas } from "./data/PageData";
import "./css/detail.css";

const Detail = ({ name }) => {
  const data = datas[name];
  if (!data) {
    return <h1>데이터 없음</h1>;
  }
  return (
    <>
      <h1>{data.title}</h1>
      <div className="bframe">
        <>
          {name === "userDetail" && (
            <>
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

          <div>
            <div>
              <label>등록일</label>
              <input type="text" />
            </div>
            <div>
              <label>마지막수정일</label>
              <input type="date" />
            </div>
          </div>
          <div>
            <div>
              <label>삭제일</label>
              <input type="date" />
            </div>
            <div>
              <label>삭제사유</label>
              <input type="text" />
            </div>
          </div>
        </>
      </div>
      <table className="blistTable">
        <thead>
          <tr>
            <th>순번</th>
            <th>변경일</th>
            <th>변경자</th>
            <th>변경사유</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>data</td>
            <td>data</td>
            <td>data</td>
            <td>data</td>
          </tr>
        </tbody>
      </table>
      <div className="buttonGroup">
        <button>초기화</button>
        <button>삭제</button>
      </div>
      {name === "userDetail" && (
        <>
          <h3>참여한 설문조사 현황</h3>
          <ul className="ulList">
            <li className="liList">
              <div>1</div>
              설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1
            </li>
            <li className="liList">
              <div>2</div>
              설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1
            </li>
            <li className="liList">
              <div>3</div>
              설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1
            </li>
            <li className="liList">
              <div>4</div>
              설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1설문내용1
            </li>
          </ul>
        </>
      )}
    </>
  );
};
export default Detail;
