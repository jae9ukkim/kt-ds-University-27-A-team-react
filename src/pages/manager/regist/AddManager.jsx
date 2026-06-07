import { useRef, useState } from "react";
import Modal, { InfoModal } from "@common/Modal/Modal";
import Button from "@common/button/Button";
import InputGroup from "@common/inputGroup/InputGroup";
import styles from "../regist/AddManager.module.css";
import { datas } from "../data/PageData";
import { registManager } from "@api/managerFetch.js";
import { isValidIp, validateManagerRegistForm } from "./AddManagerValidation";
import Message from "@common/message/Message";
import { useNavigate } from "react-router-dom";

const AddManager = ({ name }) => {
  const navigate = useNavigate();
  const data = datas[name];
  const [ip, setIp] = useState("");
  const [ipList, setIpList] = useState([]);
  const [email, setEmail] = useState("");
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");
  const [errors, setErrors] = useState({});
  const resultModalRef = useRef();

  const [resultModal, setResultModal] = useState({
    title: "",
    message: "",
    success: false,
  });
  if (!data) {
    return <h1>데이터 없음</h1>;
  }

  const handleSubmit = async () => {
    const validationErrors = validateManagerRegistForm({
      email,
      id,
      password,
      userName,
      ipList,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      managerEmail: email.trim(),
      id: id.trim(),
      pwd: password,
      name: userName.trim(),
      accessAllowIp: ipList.map((ip) => ({ ip })),
    };

    try {
      const result = await registManager(payload);

      if (result?.result === "fail" || result?.error) {
        setResultModal({
          title: "관리자 추가 실패",
          message:
            result?.error || "관리자 추가에 실패했습니다. 다시 시도해주세요.",
          success: false,
        });

        resultModalRef.current.showModal();
        return;
      }

      setEmail("");
      setId("");
      setPassword("");
      setUserName("");
      setIpList([]);
      setIp("");
      setErrors({});

      setResultModal({
        title: "관리자 추가 완료",
        message: "관리자가 추가되었습니다.",
        success: true,
      });

      resultModalRef.current.showModal();
    } catch (error) {
      setResultModal({
        title: "관리자 추가 실패",
        message:
          error.message || "관리자 추가에 실패했습니다. 다시 시도해주세요.",
        success: false,
      });

      resultModalRef.current.showModal();
    }
  };
  const handleAddIp = () => {
    if (!isValidIp(ip)) {
      alert("올바른 IP 주소 형식이 아닙니다.");
      return;
    }

    const trimmedIp = ip.trim();

    if (!ipList.includes(trimmedIp)) {
      setIpList([...ipList, trimmedIp]);
      setIp("");

      setErrors((prev) => ({
        ...prev,
        ipList: "",
      }));
    }
  };

  const renderErrorMessage = (field) => {
    if (!errors[field]) {
      return null;
    }

    return (
      <div className={styles.errorText}>
        <Message
          message={errors[field]}
          color="#d93025"
          backgroundColor="transparent"
        />
      </div>
    );
  };
  const handleRemoveIp = (removeIp) => {
    const nextIpList = ipList.filter((item) => item !== removeIp);

    setIpList(nextIpList);

    if (nextIpList.length === 0) {
      setErrors((prev) => ({
        ...prev,
        ipList: "허용 IP를 1개 이상 추가해주세요.",
      }));
    }
  };

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>관리자 등록</h1>

      <div className={styles.formArea}>
        <InputGroup
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          label="이메일"
          placeholder="이메일 입력"
        />
        {renderErrorMessage("email")}

        <InputGroup
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          label="이름"
          placeholder="이름 입력"
        />
        {renderErrorMessage("userName")}
        <InputGroup
          value={id}
          onChange={(e) => setId(e.target.value)}
          label="아이디"
          placeholder="아이디 입력"
        />
        {renderErrorMessage("id")}
        <InputGroup
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          label="비밀번호"
          placeholder="비밀번호 입력"
        />
        {renderErrorMessage("password")}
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

        {renderErrorMessage("ipList")}
      </div>

      <div className={styles.buttonArea}>
        <Button text="등록" variant="primary" onClick={handleSubmit} />
      </div>
      <InfoModal
        dialogRef={resultModalRef}
        title={resultModal.title}
        onConfirm={() => {
          if (resultModal.success) {
            navigate("/managerList");
          }
        }}
      >
        <p>{resultModal.message}</p>
      </InfoModal>
    </div>
  );
};

export default AddManager;
