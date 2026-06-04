export const getStatusClass = (status) => {
  switch (status) {
    case "Y":
      return "progress"; // 진행중 스타일

    case "N":
      return "wait"; // 대기 스타일

    case "로그인성공":
      return "complete"; // 완료 스타일

    default:
      return "expired"; // 종료 스타일
  }
};
export const getLoginStatusClass = (status) => {
  switch (status) {
    case "전체":
      return "";

    case "성공":
      return "success";

    case "실패":
      return "fail";

    case "잠금":
      return "lock";

    default:
      return "default";
  }
};
