const XSS_REGEX =
  /(<script|<\/script|javascript:|onerror\s*=|onload\s*=|onclick\s*=|<iframe|<object|<embed|<svg|<img)/i;

const DATE_REGEX = /^(\d{4}-\d{2}-\d{2})?$/;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const hasXssPattern = (value) => {
  if (!value) {
    return false;
  }

  return XSS_REGEX.test(value);
};

export const validateMemberSearchForm = (search) => {
  const errors = [];

  const id = search?.id ?? "";
  const company = search?.company ?? "";
  const name = search?.name ?? "";
  const email = search?.email ?? "";
  const startDt = search?.startDt ?? "";
  const endDt = search?.endDt ?? "";
  const blockYn = search?.blockYn ?? "";

  if (hasXssPattern(id)) {
    errors.push("아이디에 허용되지 않는 문자가 포함되어 있습니다.");
  }
  if (id.length > 100) {
    errors.push("아이디는 100자 이하로 입력해주세요.");
  }
  if (company.length > 50) {
    errors.push("회사명은 50자 이하로 입력해주세요.");
  }

  if (hasXssPattern(company)) {
    errors.push("회사명에 허용되지 않는 문자가 포함되어 있습니다.");
  }

  if (name.length > 36) {
    errors.push("이름은 36자 이하로 입력해주세요.");
  }

  if (hasXssPattern(name)) {
    errors.push("이름에 허용되지 않는 문자가 포함되어 있습니다.");
  }

  if (hasXssPattern(email)) {
    errors.push("이메일에 허용되지 않는 문자가 포함되어 있습니다.");
  }

  if (email && !EMAIL_REGEX.test(email)) {
    errors.push("이메일 형식이 올바르지 않습니다.");
  }

  if (!DATE_REGEX.test(startDt)) {
    errors.push("시작 날짜 형식이 올바르지 않습니다. 예: 2026-05-18");
  }

  if (!DATE_REGEX.test(endDt)) {
    errors.push("종료 날짜 형식이 올바르지 않습니다. 예: 2026-05-18");
  }

  if (hasXssPattern(blockYn)) {
    errors.push("상태 값에 허용되지 않는 문자가 포함되어 있습니다.");
  }

  return errors;
};

export const validateMemberExcelForm = ({ search, excelInfo }) => {
  const errors = validateMemberSearchForm(search);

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
