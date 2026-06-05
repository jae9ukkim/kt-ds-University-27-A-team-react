import { useRef, useState } from "react";
import styles from "../mypage/ManagerChangePassword.module.css";
import { changeMyManagerPassword } from "@api/managerFetch.js";
import { useNavigate } from "react-router-dom";
import InputGroup from "@common/inputGroup/InputGroup";
import Message from "@common/message/Message";
import Button from "@common/button/Button";
import { InfoModal } from "@common/Modal/Modal";

const ManagerChangePassword = () => {
  const navigate = useNavigate();
  const successModalRef = useRef();
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    newPasswordConfirm: "",
  });

  const [errors, setErrors] = useState({
    currentPassword: "",
    newPassword: "",
    newPasswordConfirm: "",
    global: "",
    success: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      global: "",
      success: "",
    }));
  };

  const validate = () => {
    const nextErrors = {
      currentPassword: "",
      newPassword: "",
      newPasswordConfirm: "",
      global: "",
      success: "",
    };

    if (!form.currentPassword.trim()) {
      nextErrors.currentPassword = "현재 비밀번호를 입력해주세요.";
    }

    if (!form.newPassword.trim()) {
      nextErrors.newPassword = "새 비밀번호를 입력해주세요.";
    }

    if (!form.newPasswordConfirm.trim()) {
      nextErrors.newPasswordConfirm = "새 비밀번호 확인을 입력해주세요.";
    }

    if (
      form.newPassword &&
      form.newPasswordConfirm &&
      form.newPassword !== form.newPasswordConfirm
    ) {
      nextErrors.newPasswordConfirm = "새 비밀번호가 일치하지 않습니다.";
    }

    if (
      form.currentPassword &&
      form.newPassword &&
      form.currentPassword === form.newPassword
    ) {
      nextErrors.newPassword = "현재 비밀번호와 다른 비밀번호를 입력해주세요.";
    }

    setErrors(nextErrors);

    return !Object.values(nextErrors).some((message) => message);
  };

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    try {
      const result = await changeMyManagerPassword(form);

      if (result.result !== "true") {
        setErrors((prev) => ({
          ...prev,
          [result.field || "global"]:
            result.error || "비밀번호 변경에 실패했습니다.",
        }));
        return;
      }

      setForm({
        currentPassword: "",
        newPassword: "",
        newPasswordConfirm: "",
      });

      setErrors({
        currentPassword: "",
        newPassword: "",
        newPasswordConfirm: "",
        global: "",
      });

      successModalRef.current.showModal();
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        global: "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
      }));
    }
  };

  return (
    <>
      <div className={styles.wrapper}>
        <div className={styles.head1}>
          <h1 className={styles.title}>비밀번호 변경</h1>

          <div className={styles.formArea}>
            <InputGroup
              label="현재 비밀번호"
              name="currentPassword"
              type="password"
              value={form.currentPassword}
              onChange={handleChange}
              placeholder="현재 비밀번호를 입력하세요"
            />
            {errors.currentPassword && (
              <Message message={errors.currentPassword} color="red" />
            )}

            <InputGroup
              label="새 비밀번호"
              name="newPassword"
              type="password"
              value={form.newPassword}
              onChange={handleChange}
              placeholder="새 비밀번호를 입력하세요"
            />
            {errors.newPassword && (
              <Message message={errors.newPassword} color="red" />
            )}

            <InputGroup
              label="새 비밀번호 확인"
              name="newPasswordConfirm"
              type="password"
              value={form.newPasswordConfirm}
              onChange={handleChange}
              placeholder="새 비밀번호를 다시 입력하세요"
            />
            {errors.newPasswordConfirm && (
              <Message message={errors.newPasswordConfirm} color="red" />
            )}

            {errors.global && <Message message={errors.global} color="red" />}

            {errors.success && (
              <Message message={errors.success} color="green" />
            )}
          </div>

          <div className={styles.buttonArea}>
            <Button
              text="비밀번호 변경"
              variant="primary"
              onClick={handleSubmit}
            />
          </div>
        </div>
      </div>
      <InfoModal
        dialogRef={successModalRef}
        title="비밀번호 변경 완료"
        onConfirm={() => {
          localStorage.removeItem("accessToken");
          navigate("/admin/login", { replace: true });
        }}
      >
        {" "}
        비밀번호 변경이 완료되었습니다.{" "}
      </InfoModal>
    </>
  );
};

export default ManagerChangePassword;
