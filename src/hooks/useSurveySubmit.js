import { useRef, useState } from "react";
import {
  createSurvey,
  saveSurveyDraft,
  cancelSurvey,
} from "@api/surveysMemberfetch";
import { createSurveyPayload } from "../utils/surveyPayload";
import { clearSurveyStorage } from "../utils/surveyStorage";

export const useSurveySubmit = ({
  surveyId,
  srvyRspId,
  currentStep,
  currentField,
  answers,
  storageKeys,
  goBack,
  isViewMode,
}) => {
  const dialogRef = useRef();
  const [modalType, setModalType] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 제출
  const submit = async () => {
    if (isViewMode) return;

    const payload = createSurveyPayload({
      srvyRspId,
      currentStep,
      currentField,
      answers,
    });
    console.log("payload:", {
      srvyRspId,
      currentStep,
      currentField,
      answers,
    });

    await createSurvey(surveyId, payload);

    clearSurveyStorage(storageKeys);
    goBack();
  };

  // 임시저장
  const tempSave = async () => {
    const payload = createSurveyPayload({
      srvyRspId,
      currentStep,
      currentField,
      answers,
    });

    await saveSurveyDraft(surveyId, payload);
  };

  // 취소
  const cancel = async () => {
    await cancelSurvey(surveyId);

    clearSurveyStorage(storageKeys);
    goBack();
  };

  // 모달 오픈
  const openSaveModal = () => {
    setModalType("SAVE");
    dialogRef.current?.showModal();
    console.log(dialogRef.current);
  };

  const openSubmitModal = () => {
    setModalType("SUBMIT");
    dialogRef.current?.showModal();
  };

  const openCancelModal = () => {
    setModalType("CANCEL");
    dialogRef.current?.showModal();
  };

  // 확인 버튼
  const confirmAction = async () => {
    try {
      setIsSubmitting(true);

      if (modalType === "SAVE") {
        await tempSave();
      }

      if (modalType === "SUBMIT") {
        await submit();
      }

      if (modalType === "CANCEL") {
        await cancel();
      }

      dialogRef.current?.close();
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    dialogRef,
    modalType,
    isSubmitting,
    openSaveModal,
    openSubmitModal,
    openCancelModal,
    confirmAction,
  };
};
