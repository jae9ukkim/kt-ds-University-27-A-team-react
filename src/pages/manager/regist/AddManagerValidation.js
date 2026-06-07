const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

const IP_REGEX =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

const XSS_REGEX =
  /(<script|<\/script|javascript:|onerror\s*=|onload\s*=|onclick\s*=|<iframe|<object|<embed|<svg|<img)/i;

export const hasXssPattern = (value) => {
  if (!value) {
    return false;
  }

  return XSS_REGEX.test(value);
};

export const isValidIp = (ip) => {
  if (!ip) {
    return false;
  }

  return IP_REGEX.test(ip.trim());
};

export const validateManagerRegistForm = ({
  email,
  id,
  password,
  userName,
  ipList,
}) => {
  const errors = {};

  if (!email.trim()) {
    errors.email = "관리자 이메일을 입력해주세요.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "관리자 이메일 형식이 올바르지 않습니다.";
  } else if (email.length > 100) {
    errors.email = "관리자 이메일은 100자 이하로 입력해주세요.";
  } else if (hasXssPattern(email)) {
    errors.email = "관리자 이메일에 허용되지 않는 문자가 포함되어 있습니다.";
  }

  if (!userName.trim()) {
    errors.userName = "이름을 입력해주세요.";
  } else if (userName.length > 36) {
    errors.userName = "이름은 36자 이하로 입력해주세요.";
  } else if (hasXssPattern(userName)) {
    errors.userName = "이름에 허용되지 않는 문자가 포함되어 있습니다.";
  }

  if (!id.trim()) {
    errors.id = "아이디를 입력해주세요.";
  } else if (id.length > 100) {
    errors.id = "아이디는 100자 이하로 입력해주세요.";
  } else if (hasXssPattern(id)) {
    errors.id = "아이디에 허용되지 않는 문자가 포함되어 있습니다.";
  }

  if (!password.trim()) {
    errors.password = "비밀번호를 입력해주세요.";
  } else if (!PASSWORD_REGEX.test(password)) {
    errors.password =
      "비밀번호는 8자 이상이며 대문자, 소문자, 숫자, 특수문자를 각각 1개 이상 포함해야 합니다.";
  }

  if (!ipList || ipList.length === 0) {
    errors.ipList = "허용 IP를 1개 이상 추가해주세요.";
  }

  return errors;
};
