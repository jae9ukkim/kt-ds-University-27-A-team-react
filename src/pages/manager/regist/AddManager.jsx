import { useState } from "react";
import Button from "../../../components/common/button/Button";
import InputGroup from "../../../components/common/inputGroup/InputGroup";
import styles from "../regist/AddManager.module.css";
import { datas } from "../data/PageData";
import { registManager } from "../fetch/fetch.js";

const AddManager = ({ name }) => {
  const data = datas[name];
  const [ip, setIp] = useState("");
  const [ipList, setIpList] = useState([]);
  const [email, setEmail] = useState("");
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");

  if (!data) {
    return <h1>데이터 없음</h1>;
  }

  const handleSubmit = async () => {
    const payload = {
      managerEmail: email,
      id,
      pwd: password,
      name: userName || null,
      accessAllowIp: ipList.map((ip) => ({ ip })),
    };

    try {
      const result = await registManager(payload);
      alert("등록 성공: " + JSON.stringify(result));
      setEmail("");
      setId("");
      setPassword("");
      setUserName("");
      setIpList([]);
      setIp("");
    } catch (error) {
      alert("등록 실패: " + error.message);
    }
  };
  const handleAddIp = () => {
    // IPv4 정규식
    const ipRegex =
      /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

    if (!ipRegex.test(ip)) {
      alert("올바른 IP 주소 형식이 아닙니다.");
      return;
    }

    if (ip && !ipList.includes(ip)) {
      setIpList([...ipList, ip]);
      setIp(""); // 입력창 초기화
    }
  };

  const handleRemoveIp = (removeIp) => {
    setIpList(ipList.filter((item) => item !== removeIp));
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.frame}>
        <h1>{data.title}</h1>
        <InputGroup
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          label={data.email}
          type="text"
          placeholder={data.email}
        />
        <InputGroup
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          label={data.name}
          type="text"
          placeholder={data.name}
        />
        <InputGroup
          value={id}
          onChange={(e) => setId(e.target.value)}
          label={data.id}
          type="text"
          placeholder={data.id}
        />
        <InputGroup
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          label={data.password}
          type="password"
          placeholder={data.password}
        />
        <div className={styles.ipFrame}>
          <InputGroup
            label="지정PC"
            type="text"
            placeholder="192.168.0.1"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
          />
          <div className={styles.width100}>
            <Button text="IP ADD" variant="outline" onClick={handleAddIp} />
          </div>
        </div>
      </div>
      <div className={styles.frame}>
        <div className={styles.wrapper}>
          {ipList.map((item, index) => (
            <div key={index} className={styles.ipItem}>
              <span>{item}</span>
              <Button
                className={styles.removeBtn}
                onClick={() => handleRemoveIp(item)}
                text="X"
                variant="danger"
              />
            </div>
          ))}
        </div>
      </div>

      <div className={styles.submitButton}>
        <Button text="등록" variant="primary" onClick={handleSubmit} />
      </div>
    </div>
  );
};

export default AddManager;
