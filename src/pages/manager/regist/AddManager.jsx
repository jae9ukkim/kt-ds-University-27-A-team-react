import { useState } from "react";
import Button from "@common/button/Button";
import InputGroup from "@common/inputGroup/InputGroup";
import styles from "../regist/AddManager.module.css";
import { datas } from "../data/PageData";
import { registManager } from "@api/managerFetch.js";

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
      <h1 className={styles.title}>{data.title}</h1>

      <div className={styles.formArea}>
        <InputGroup
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          label="이메일"
          placeholder="이메일 입력"
        />

        <InputGroup
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          label="이름"
          placeholder="이름 입력"
        />

        <InputGroup
          value={id}
          onChange={(e) => setId(e.target.value)}
          label="아이디"
          placeholder="아이디 입력"
        />

        <InputGroup
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          label="비밀번호"
          placeholder="비밀번호 입력"
        />

        <div className={styles.ipSection}>
          <InputGroup
            label="허용 IP"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            placeholder="192.168.0.1"
          />
          <div className={styles.ipInfo}>
            <Button text="IP 추가" variant="outline" onClick={handleAddIp} />
          </div>
        </div>

        <div className={styles.ipList}>
          {ipList.length === 0 ? (
            <div className={styles.emptyIp}>등록된 허용 IP가 없습니다.</div>
          ) : (
            ipList.map((item) => (
              <div key={item} className={styles.ipItem}>
                <span>{item}</span>

                <Button
                  text="삭제"
                  variant="danger"
                  onClick={() => handleRemoveIp(item)}
                />
              </div>
            ))
          )}
        </div>
      </div>

      <div className={styles.buttonArea}>
        <Button text="등록" variant="primary" onClick={handleSubmit} />
      </div>
    </div>
  );
};

export default AddManager;
