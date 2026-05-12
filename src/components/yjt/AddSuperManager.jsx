import "./css/Admin.css";
import { datas } from "./data/PageData";

const AddSuperManager = ({ name }) => {
  const onAddIpButtonClickHandler = () => {
    console.log("onAddIpButtonClickHandler");
  };
  const onSaveButtonClickHandler = () => {
    console.log("onSaveButtonClickHandler");
  };
  const data = datas[name];
  if (!data) {
    return <h1>데이터 없음</h1>;
  }
  return (
    <div className="frame">
      <h1>{data.title}</h1>
      <label htmlFor="">{data.input1}</label>
      <input className="dataInput" type="text" placeholder={data.input1} />
      <label htmlFor="">{data.input2}</label>
      <input className="dataInput" type="text" placeholder={data.input2} />
      <label htmlFor="">{data.input3}</label>
      <input className="dataInput" type="text" placeholder={data.input3} />
      <div className="ipFrame">
        <input className="ipInput" placeholder="192.168.0.1" />
        <button onClick={onAddIpButtonClickHandler} className="addButton">
          IP ADD
        </button>
      </div>
      <button className="addButton" onClick={onSaveButtonClickHandler}>
        등록하기
      </button>
    </div>
  );
};
export default AddSuperManager;
