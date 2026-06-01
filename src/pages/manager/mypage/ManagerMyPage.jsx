import { useEffect, useRef, useState } from "react";
import Button from "../../../components/common/button/Button";
import styles from "../mypage/ManagerMyPage.module.css";
import { datas } from "../data/PageData";
import {
  fetchManagerMyPage,
  addManagerMyPageIp,
  deleteManagerMyPageIp,
  updateManagerMyPageInfo,
} from "../fetch/fetch.js";
import Modal from "../../../components/common/Modal/Modal";
import InputGroup from "../../../components/common/inputGroup/InputGroup";
import { useNavigate } from "react-router-dom";

const ManagerMyPage = ({ name }) => {
  const data = datas[name];
  const navigate = useNavigate();
  const [uuid, setUuid] = useState("");
  const [managerName, setManagerName] = useState("");
  const [managerId, setManagerId] = useState("");
  const [managerEmail, setManagerEmail] = useState("");
  const [ip, setIp] = useState("");
  const [ipList, setIpList] = useState([]);
  const updateConfirmModalRef = useRef();
  useEffect(() => {
    loadManagerMyPage();
  }, []);

  const loadManagerMyPage = async () => {
    const result = await fetchManagerMyPage();

    if (result.error) {
      alert(result.error);
      return;
    }

    setUuid(result.uuid || "");
    setManagerId(result.id || "");
    setManagerEmail(result.managerEmail || "");
    setManagerName(result.name || "");
    setIpList(result.ip || []);
  };

  const handleAddIp = async () => {
    const ipRegex =
      /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

    if (!ipRegex.test(ip)) {
      alert("올바른 IP 주소 형식이 아닙니다.");
      return;
    }

    const isDuplicate = ipList.some((item) => item.ip === ip);

    if (isDuplicate) {
      alert("이미 추가된 IP입니다.");
      return;
    }

    try {
      await addManagerMyPageIp(ip);
      setIp("");
      await loadManagerMyPage();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleRemoveIp = async (ipId) => {
    if (!window.confirm("해당 IP를 삭제하시겠습니까?")) {
      return;
    }

    try {
      await deleteManagerMyPageIp(ipId);
      await loadManagerMyPage();
    } catch (err) {
      alert(err.message);
    }
  };
  const handleUpdateInfo = async () => {
    if (!managerId.trim()) {
      alert("아이디를 입력하세요.");
      return;
    }

    if (!managerEmail.trim()) {
      alert("이메일을 입력하세요.");
      return;
    }

    try {
      await updateManagerMyPageInfo(managerId, managerEmail, managerName);
      alert("수정되었습니다.");
      await loadManagerMyPage();
    } catch (err) {
      alert(err.message);
    }
  };
  if (!data) {
    return <h1>데이터 없음</h1>;
  }
  const isSuperManager = name == "superManagerMyPage";
  return (
    <>
      <div className={styles.wrapper}>
        <div className={styles.ipWrapper}>
          <h1 className={styles.alignCenter}>Mypage</h1>

          <div className={styles.bframe}>
            <div className={styles.frameItem}>
              <div className={styles.label}>아이디</div>
              {isSuperManager ? (
                <InputGroup
                  className={styles.value}
                  value={managerId}
                  onChange={(e) => setManagerId(e.target.value)}
                />
              ) : (
                <InputGroup
                  className={styles.value2}
                  value={managerId}
                  disable
                />
              )}
            </div>

            <div className={styles.frameItem}>
              <div className={styles.label}>이름</div>
              {isSuperManager ? (
                <InputGroup
                  className={styles.value}
                  value={managerName}
                  onChange={(e) => setManagerName(e.target.value)}
                />
              ) : (
                <InputGroup
                  className={styles.value2}
                  value={managerName}
                  disable
                />
              )}
            </div>

            <div className={styles.frameItem}>
              <div className={styles.label}>{data.email}</div>
              {isSuperManager ? (
                <InputGroup
                  className={styles.value}
                  value={managerEmail}
                  onChange={(e) => setManagerEmail(e.target.value)}
                />
              ) : (
                <InputGroup
                  className={styles.value}
                  value={managerEmail}
                  disabled
                />
              )}
            </div>
          </div>
          <div className={styles.buttonGroup}>
            <Button
              onClick={() => navigate("/managerChangePassword")}
              variant="primary"
              text="비밀번호 변경"
            />
            {isSuperManager ? (
              <Button
                variant="primary"
                text="저장"
                onClick={() => updateConfirmModalRef.current.showModal()}
              />
            ) : (
              <></>
            )}
          </div>
        </div>
      </div>

      <div className={styles.wrapper}>
        {/* <h1 className={styles.alignCenter}>{data.title2}</h1> */}

        <div className={styles.ipWrapper}>
          <div className={styles.searchGroup}>
            <input
              type="text"
              placeholder="아이피를 입력하세요  ex : 192.168.0.1"
              className="input"
              value={ip}
              onChange={(e) => setIp(e.target.value)}
            />
            <Button variant="outline" text="추가" onClick={handleAddIp} />
          </div>

          <div className={styles.ipWrapper2}>
            {ipList.map((item) => (
              <div key={item.ipId} className={styles.searchGroup}>
                <input type="text" value={item.ip} className="input" disabled />
                <Button
                  variant="danger"
                  text="삭제"
                  onClick={() => handleRemoveIp(item.ipId)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Modal
        dialogRef={updateConfirmModalRef}
        title="저장 확인"
        onConfirm={handleUpdateInfo}
      >
        <p>변경사항을 저장하시겠습니까?</p>
      </Modal>
    </>
  );
};

export default ManagerMyPage;
