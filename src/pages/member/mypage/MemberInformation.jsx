import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useRef, useState, useMemo, useEffect } from "react";
import InputGroup from "@common/inputGroup/InputGroup";
import Select from "@common/Select/Select";
import Button from "@common/button/Button";
import Modal from "@common/Modal/Modal";
import { loginSuccess } from "@slices/userSlice";
import styles from "./MemberInformation.module.css";
import {
  getCompanyList,
  getMemberInfo,
  updateMemberProfile,
  withdrawMember,
} from "@api/memberFetch";

const companyOptions = {
  company: [{ name: "직접 입력" }],
};

const fetchCompanyOptions = async () => {
  try {
    const data = await getCompanyList();
    console.log("회사 목록 응답:", data);
    if (Array.isArray(data.company)) {
      companyOptions.company = [
        { name: "직접 입력" },
        ...data.company.map((company) => ({ name: company })),
      ];
    } else {
      console.error("회사 목록 응답이 배열이 아닙니다:", data);
    }
  } catch (error) {
    console.error("회사 목록을 가져오는 중 오류가 발생했습니다:", error);
  }
};

const MemberInformation = () => {
  const { userInfo } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const modalRef = useRef();
  console.log("회원 정보1111:", userInfo);

  const token = localStorage.getItem("accessToken");

  useEffect(() => {
    const restoreSession = async () => {
      if (!token) {
        alert("로그인 세션이 만료되었습니다. 다시 로그인 해주세요.");
        localStorage.removeItem("accessToken");
        navigate("/login");
        return;
      }
      try {
        const result = await getMemberInfo();
        console.log("세션 복구 API 응답:", result);
        if (!result.error) {
          console.log("세션 복구 성공 - 사용자 정보:", result);
          dispatch(loginSuccess(result));
        } else {
          alert("로그인 세션이 만료되었습니다. 다시 로그인 해주세요.");
          console.error("세션 복구 실패 - 토큰이 유효하지 않음:", result.error);
          localStorage.removeItem("accessToken");
          navigate("/login");
        }
      } catch (error) {
        console.error("세션 복구 중 오류 발생:", error);
        alert("로그인 세션이 만료되었습니다. 다시 로그인 해주세요.");
        localStorage.removeItem("accessToken");
        navigate("/login");
      }
    };

    restoreSession();
  }, [dispatch, navigate, token]);

  const [company, setCompany] = useState("직접 입력");
  const [customCompany, setCustomCompany] = useState(
    userInfo?.user?.company || "",
  );
  const [formData, setFormData] = useState({
    name: userInfo?.user?.name || "",
    email: userInfo?.user?.email || "",
  });

  // 기존의 회사명만 가져오던 useEffect를 아래와 같이 확장합니다.
  useEffect(() => {
    const initUserDataAndFetch = async () => {
      // 1. 회사 목록 API 호출
      await fetchCompanyOptions();

      // 2. 유저 정보가 존재하면 Form 데이터 및 회사명 바인딩
      if (userInfo?.user) {
        // 이름과 이메일 동기화
        setFormData({
          name: userInfo.user.name || "",
          email: userInfo.user.email || "",
        });

        // 회사명 동기화
        const userCompany = userInfo.user.company;
        if (userCompany) {
          const isExist = companyOptions.company.some(
            (item) => item.name !== "직접 입력" && item.name === userCompany,
          );

          if (isExist) {
            setCompany(userCompany);
            setCustomCompany("");
          } else {
            setCompany("직접 입력");
            setCustomCompany(userCompany);
          }
        }
      }
    };

    initUserDataAndFetch();
  }, [userInfo]); // userInfo가 비동기로 채워지면 이 useEffect가 다시 실행되면서 값을 채워줍니다.

  // 이메일 형식 정규식 검증
  const isEmailFormatValid = useMemo(() => {
    if (formData.email.trim() === "") return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  }, [formData.email]);

  const selectedCompany = useMemo(() => {
    return company === "직접 입력" ? customCompany.trim() : company;
  }, [company, customCompany]);

  const filteredCompanies = useMemo(() => {
    return customCompany.trim() !== ""
      ? companyOptions.company.filter((item) => {
          if (!item || !item.name) return false;
          const companyName = String(item.name);
          return (
            companyName !== "직접 입력" &&
            companyName.toLowerCase().includes(customCompany.toLowerCase())
          );
        })
      : [];
  }, [customCompany]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSuggestionClick = (selectedCompanyName) => {
    setCompany(selectedCompanyName);
    setCustomCompany("");
  };

  // 정보 수정 API 연동
  const handleUpdateProfile = async () => {
    if (!isEmailFormatValid) {
      alert("올바른 이메일 형식이 아닙니다. 이메일을 다시 확인해 주세요.");
      return;
    }

    const payload = {
      ...formData,
      company: selectedCompany,
    };
    console.log("업데이트 요청 페이로드:", payload);

    try {
      const result = await updateMemberProfile(payload);

      if (result.message) {
        alert(result.message || "정보가 성공적으로 수정되었습니다.");
        window.location.reload();
      } else {
        alert(result.error || "수정에 실패했습니다.");
      }
    } catch (error) {
      console.error("수정 중 오류 발생:", error);
      alert("서버 통신 오류가 발생했습니다.");
    }
  };

  const [checkboxes, setCheckboxes] = useState({
    confirm1: false,
    confirm2: false,
    confirm3: false,
  });
  const [textbox, setTextbox] = useState("");

  const secretChecked =
    checkboxes.confirm1 &&
    checkboxes.confirm2 &&
    checkboxes.confirm3 &&
    textbox.trim().length > 0;

  const handleSecretChange = () => {
    modalRef.current.showModal();
  };

  const handleCheckboxChange = (checkboxName) => {
    setCheckboxes((prev) => ({
      ...prev,
      [checkboxName]: !prev[checkboxName],
    }));
  };

  const handleDeleteAccount = async () => {
    try {
      const result = await withdrawMember({ delRsn: textbox });
      console.log("탈퇴 API 응답:", result);
      if (result.message) {
        alert("탈퇴되었습니다");
        localStorage.removeItem("accessToken");
        navigate("/login");
        window.location.reload();
      } else {
        alert(result.error || "탈퇴에 실패했습니다.");
      }
    } catch (error) {
      alert("서버 통신 오류가 발생했습니다.", error);
    }
  };

  return (
    <>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>회원 정보 관리</h1>
          <p className={styles.description}>
            회원 정보를 조회하고 수정할 수 있습니다.
          </p>
        </div>

        <div className={styles.formArea}>
          <InputGroup label="아이디" value={userInfo?.user?.id} readOnly />

          <InputGroup
            label="이름"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
          />

          <InputGroup
            label="이메일"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
          />

          {!isEmailFormatValid && formData.email.length > 0 && (
            <div className={styles.emailError}>
              올바른 이메일 형식이 아닙니다.
            </div>
          )}

          {/* 회사명 */}
          <div className={styles.companySection}>
            <label className={styles.companyLabel}>회사명</label>

            <div className={styles.companySelect}>
              <Select
                options={companyOptions.company}
                value={company}
                onChange={(e) => {
                  const val = e.target ? e.target.value : e;
                  setCompany(val);

                  if (val !== "직접 입력") {
                    setCustomCompany("");
                  }
                }}
              />
            </div>

            {company === "직접 입력" && (
              <>
                <input
                  className={styles.companyInput}
                  value={customCompany}
                  onChange={(e) => setCustomCompany(e.target.value)}
                  placeholder="회사명을 입력하세요"
                />

                {filteredCompanies.length > 0 && (
                  <ul className={styles.companyList}>
                    {filteredCompanies.map((item) => (
                      <li
                        key={item.name}
                        className={styles.companyItem}
                        onClick={() => handleSuggestionClick(item.name)}
                      >
                        {item.name}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>

          <div className={styles.infoRow}>가입일 : {userInfo?.user?.regDt}</div>
        </div>

        <div className={styles.actionArea}>
          <div className={styles.withdrawBox}>
            <span className={styles.withdrawText}>
              서비스 이용을 원하지 않으시나요?
            </span>

            <button
              type="button"
              className={styles.withdrawButton}
              onClick={handleSecretChange}
            >
              회원 탈퇴
            </button>
          </div>

          <div className={styles.buttonGroup}>
            <Button
              text="비밀번호 변경"
              variant="outline"
              onClick={() => navigate("/change-password")}
            />

            <Button
              text="정보 수정"
              onClick={handleUpdateProfile}
              disabled={!isEmailFormatValid}
              variant="primary"
            />
          </div>
        </div>
      </div>

      <Modal
        dialogRef={modalRef}
        title="정말 탈퇴하시겠습니까?"
        confirmText="탈퇴하기"
        isDisabled={!secretChecked}
        onConfirm={handleDeleteAccount}
      >
        <div className={styles.modalContent}>
          <label className={styles.checkboxRow}>
            <input
              type="checkbox"
              checked={checkboxes.confirm1}
              onChange={() => handleCheckboxChange("confirm1")}
            />
            <span>
              설문에 참여한 정보들은 제거되지 않으며 회원의 이름과 아이디,
              이메일만 제거됩니다.
            </span>
          </label>

          <label className={styles.checkboxRow}>
            <input
              type="checkbox"
              checked={checkboxes.confirm2}
              onChange={() => handleCheckboxChange("confirm2")}
            />
            <span>
              탈퇴 후 동일한 아이디와 이메일로 재가입하더라도 설문 참여 정보는
              조회할 수 없습니다.
            </span>
          </label>

          <label className={styles.checkboxRow}>
            <input
              type="checkbox"
              checked={checkboxes.confirm3}
              onChange={() => handleCheckboxChange("confirm3")}
            />
            <span>탈퇴 사유를 입력했으며 탈퇴에 동의합니다.</span>
          </label>
        </div>

        <textarea
          className={styles.reasonInput}
          placeholder="탈퇴 사유를 입력해주세요."
          value={textbox}
          onChange={(e) => setTextbox(e.target.value)}
        />
      </Modal>
    </>
  );
};

export default MemberInformation;
