import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useRef, useState, useMemo, useEffect } from "react";
import InputGroup from "../../../components/common/inputGroup/InputGroup";
import Select from "../../../components/common/Select/Select";
import Button from "../../../components/common/button/Button";
import Modal from "../../../components/common/Modal/Modal";
import { loginSuccess } from "../../../store/slices/userSlice";

const companyOptions = {
  company: [{ name: "직접 입력" }],
};

const fetchCompanyOptions = async () => {
  try {
    const response = await fetch(
      "http://localhost:8080/api/company/getcompanyList",
    );
    const data = await response.json();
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
        const response = await fetch(
          "http://localhost:8080/api/member/findMyInfo",
          {
            method: "GET",
            headers: {
              Authorization: token,
              "Content-Type": "application/json",
            },
          },
        );
        const result = await response.json();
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
      const response = await fetch(
        "http://localhost:8080/api/member/update-profile",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify(payload),
        },
      );

      const result = await response.json();

      if (response.ok && !result.error) {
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
      const response = await fetch(
        "http://localhost:8080/api/member/withdraw",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({ delRsn: textbox }),
        },
      );
      const result = await response.json();

      if (result.message) {
        alert("탈퇴되었습니다");
        localStorage.removeItem("accessToken");
        navigate("/login");
        window.location.reload();
      } else {
        alert(result.error || "탈퇴에 실패했습니다.");
      }
    } catch (error) {
      alert("서버 통신 오류가 발생했습니다.");
    }
  };

  return (
    <>
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "12px",
          padding: "20px",
          background: "#fff",
        }}
      >
        <div style={{ marginBottom: "20px" }}>
          <div
            style={{ display: "block", marginBottom: "8px", fontSize: "18px" }}
          >
            내 정보
          </div>
          <div style={{ lineHeight: "1.75" }}>
            <InputGroup
              label="아이디"
              type="text"
              value={userInfo?.user?.id}
              readOnly={true}
              style={{ backgroundColor: "#f5f5f5", cursor: "not-allowed" }}
            />
            <InputGroup
              label="이름"
              type="text"
              name="name"
              value={formData?.name}
              onChange={handleInputChange}
            />

            <InputGroup
              label="이메일"
              type="email"
              name="email"
              value={formData?.email}
              onChange={handleInputChange}
            />
            {!isEmailFormatValid && formData?.email?.length > 0 && (
              <div style={{ color: "red", fontSize: "13px", marginTop: "4px" }}>
                올바른 이메일 형식이 아닙니다. (예: user@example.com)
              </div>
            )}
            <div style={{ margin: "12px 0 16px 0", position: "relative" }}>
              <label style={{ display: "block", marginBottom: "6px" }}>
                회사명
              </label>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  paddingBottom: 8,
                }}
              >
                <Select
                  options={companyOptions?.company}
                  value={company}
                  onChange={(e) => {
                    const val = e.target ? e.target.value : e;
                    setCompany(val);
                    if (val !== "직접 입력") setCustomCompany("");
                  }}
                  variant="cancel"
                />
              </div>

              {company === "직접 입력" && (
                <div style={{ position: "relative" }}>
                  <input
                    type="text"
                    value={customCompany}
                    onChange={(e) => setCustomCompany(e.target.value)}
                    placeholder="회사명을 직접 입력하세요"
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      border: "1px solid #ddd",
                      borderRadius: "6px",
                      fontSize: "14px",
                      outline: "none",
                    }}
                  />

                  {filteredCompanies?.length > 0 && (
                    <ul
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        right: 0,
                        zIndex: 10,
                        backgroundColor: "#fff",
                        border: "1px solid #ddd",
                        borderRadius: "6px",
                        listStyle: "none",
                        padding: 0,
                        margin: "4px 0 0 0",
                        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                        maxHeight: "150px",
                        overflowY: "auto",
                      }}
                    >
                      {filteredCompanies.map((item) => (
                        <li
                          key={item.name}
                          onClick={() => handleSuggestionClick(item.name)}
                          style={{
                            padding: "10px 14px",
                            cursor: "pointer",
                            borderBottom: "1px solid #f5f5f5",
                            fontSize: "14px",
                            color: "#333",
                          }}
                          onMouseEnter={(e) =>
                            (e.target.style.backgroundColor = "#f5f5f5")
                          }
                          onMouseLeave={(e) =>
                            (e.target.style.backgroundColor = "transparent")
                          }
                        >
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            <div>가입일: {userInfo?.user?.regDt}</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 12,
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <Button
            text="정보 수정"
            onClick={handleUpdateProfile}
            disabled={!isEmailFormatValid}
            variant={isEmailFormatValid ? "primary" : "disabled"}
          />
          <Button
            text="비밀번호변경으로 이동"
            onClick={() => navigate("/change-password")}
          />
        </div>

        <div
          style={{
            marginTop: 16,
            display: "flex",
            gap: 12,
            alignItems: "center",
            justifyContent: "end",
          }}
        >
          <Button
            text="회원 탈퇴"
            onClick={handleSecretChange}
            variant="danger"
          />
        </div>

        <Modal
          dialogRef={modalRef}
          title="정말 탈퇴하시겠습니까?"
          confirmText="탈퇴하기"
          isDisabled={!secretChecked}
          onConfirm={handleDeleteAccount}
        >
          <div style={{ margin: "16px 0" }}>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <input
                type="checkbox"
                style={{ marginRight: "8px" }}
                checked={checkboxes.confirm1}
                onChange={() => handleCheckboxChange("confirm1")}
              />
              <span>
                설문에 참여한 정보들은 제거되지 않으며 회원의 이름과 아이디,
                이메일만 제거됩니다.
              </span>
            </label>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <input
                type="checkbox"
                style={{ marginRight: "8px" }}
                checked={checkboxes.confirm2}
                onChange={() => handleCheckboxChange("confirm2")}
              />
              <span>
                탈퇴 후 동일한 아이디와 이메일로 재 가입하더라도 설문 참여
                정보는 조회할 수 없습니다.
              </span>
            </label>
            <label style={{ display: "flex", alignItems: "center" }}>
              <input
                type="checkbox"
                style={{ marginRight: "8px" }}
                checked={checkboxes.confirm3}
                onChange={() => handleCheckboxChange("confirm3")}
              />
              <span>탈퇴 사유를 입력했으며 탈퇴에 동의합니다.</span>
            </label>
          </div>
          <textarea
            placeholder="탈퇴 사유를 입력해주세요."
            value={textbox}
            onChange={(e) => setTextbox(e.target.value)}
            style={{ width: "100%", height: "100px", marginTop: "12px" }}
          />
        </Modal>
      </div>
    </>
  );
};

export default MemberInformation;
