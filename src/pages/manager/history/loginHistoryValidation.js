const XSS_REGEX =
  /(<script|<\/script|javascript:|onerror\s*=|onload\s*=|onclick\s*=|<iframe|<object|<embed|<svg|<img)/i;

const ROLE_REGEX = /^(ROLE_SUPER|ROLE_MANAGER|ROLE_MEMBER)?$/;

const LOGIN_DATE_REGEX = /^(\d{4}-\d{2}-\d{2})?$/;

const LOGIN_STATE_REGEX = /^(성공|실패|잠금)?$/;

const hasXssPattern = (value) => {
  if (!value) {
    return false;
  }

  return XSS_REGEX.test(value);
};

export const validateLoginHistorySearchForm = (search) => {
  const errors = [];

  const role = search?.role ?? "";
  const id = search?.userId ?? "";
  const company = search?.company ?? "";
  const loginDt = search?.loginDt ?? "";
  const blockYn = search?.blockYn ?? "";
  const name = search?.userName ?? "";

  if (!ROLE_REGEX.test(role)) {
    errors.push("권한 값이 올바르지 않습니다.");
  }

  if (id.length > 40) {
    errors.push("아이디는 40자 이하로 입력해주세요.");
  }

  if (hasXssPattern(id)) {
    errors.push("아이디에 허용되지 않는 문자가 포함되어 있습니다.");
  }

  if (company.length > 50) {
    errors.push("회사명은 50자 이하로 입력해주세요.");
  }

  if (hasXssPattern(company)) {
    errors.push("회사명에 허용되지 않는 문자가 포함되어 있습니다.");
  }

  if (!LOGIN_DATE_REGEX.test(loginDt)) {
    errors.push("로그인 날짜 형식이 올바르지 않습니다. 예: 2026-05-18");
  }

  if (!LOGIN_STATE_REGEX.test(blockYn)) {
    errors.push("로그인 상태 값이 올바르지 않습니다.");
  }

  if (name.length > 20) {
    errors.push("이름은 20자 이하로 입력해주세요.");
  }

  if (hasXssPattern(name)) {
    errors.push("이름에 허용되지 않는 문자가 포함되어 있습니다.");
  }

  return errors;
};

export const validateLoginHistoryExcelForm = ({ search, excelInfo }) => {
  const errors = validateLoginHistorySearchForm(search);

  const downRsn = excelInfo?.downRsn ?? "";

  if (!downRsn.trim()) {
    errors.push("다운로드 사유를 입력해주세요.");
  }

  if (downRsn.length > 100) {
    errors.push("사유는 100자 이하로 입력해주세요.");
  }

  if (hasXssPattern(downRsn)) {
    errors.push("사유에 허용되지 않는 문자가 포함되어 있습니다.");
  }

  return errors;
};
