import Button from "../common/button/Button";
import InputGroup from "../common/inputGroup/InputGroup";
import styles from "./css/AddManager.module.css";
import { datas } from "./data/PageData";

const AddSuperManager = ({ name }) => {
  const data = datas[name];
  if (!data) {
    return <h1>데이터 없음</h1>;
  }
  return (
    <div className={styles.wrapper}>
      <div className={styles.frame}>
        <h1>{data.title}</h1>
        <InputGroup label={data.input1} type="text" placeholder={data.input1} />
        <InputGroup label={data.input2} type="text" placeholder={data.input2} />
        <InputGroup
          label={data.input3}
          type="password"
          placeholder={data.input3}
        />
        <div className={styles.ipFrame}>
          <InputGroup label="지정PC" type="text" placeholder="192.168.0.1" />
          <div className={styles.width100}>
            <Button text="IP ADD" variant="outline" />
          </div>
        </div>
      </div>
      <div className={styles.submitButton}>
        <Button text="등록" variant="primary" />
      </div>
    </div>
  );
};
export default AddSuperManager;
