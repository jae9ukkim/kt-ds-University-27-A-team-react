import { useEffect, useRef, useState } from "react";
import Button from "@common/button/Button";
import styles from "../mypage/ManagerMyPage.module.css";
import { datas } from "../data/PageData";
import {
  fetchManagerMyPage,
  addManagerMyPageIp,
  deleteManagerMyPageIp,
  updateManagerMyPageInfo,
} from "@api/managerFetch.js";
import Modal from "@common/Modal/Modal";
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
      <div className={styles.pageContainer}>
        <div className={styles.leftPanel}>
          <h1 className={styles.alignCenter}>Mypage</h1>

          <div className={styles.bframe}>
            <div className={styles.frameItem}>
              <div className={styles.label}>아이디</div>

              {isSuperManager ? (
                <input
                  type="text"
                  className="input"
                  value={managerId}
                  onChange={(e) => setManagerId(e.target.value)}
                />
              ) : (
                <div className={styles.valueText}>{managerId}</div>
              )}
            </div>

            <div className={styles.frameItem}>
              <div className={styles.label}>이름</div>

              {isSuperManager ? (
                <input
                  type="text"
                  className="input"
                  value={managerName}
                  onChange={(e) => setManagerName(e.target.value)}
                />
              ) : (
                <div className={styles.valueText}>{managerName}</div>
              )}
            </div>

            <div className={styles.frameItem}>
              <div className={styles.label}>{data.email}</div>

              {isSuperManager ? (
                <input
                  type="text"
                  className="input"
                  value={managerEmail}
                  onChange={(e) => setManagerEmail(e.target.value)}
                />
              ) : (
                <div className={styles.valueText}>{managerEmail}</div>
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

        <div className={styles.rightPanel}>
          <h1 className={styles.alignCenter}>허용 IP 관리</h1>

          <div className={styles.bframe}>
            <div className={styles.frameItem}>
              <div className={styles.label}>IP 추가</div>

              <div className={styles.ipInputArea}>
                <input
                  type="text"
                  placeholder="192.168.0.1"
                  className="input"
                  value={ip}
                  onChange={(e) => setIp(e.target.value)}
                />

                <Button variant="outline" text="추가" onClick={handleAddIp} />
              </div>
            </div>

            {ipList.map((item) => (
              <div key={item.ipId} className={styles.frameItem}>
                <div className={styles.label}>허용 IP</div>

                <div className={styles.ipItem}>
                  <input
                    type="text"
                    value={item.ip}
                    className="input"
                    disabled
                  />

                  <Button
                    variant="danger"
                    text="삭제"
                    onClick={() => handleRemoveIp(item.ipId)}
                  />
                </div>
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
