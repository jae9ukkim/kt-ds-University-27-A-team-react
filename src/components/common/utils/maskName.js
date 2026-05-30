/**
 * 이름 마지막 글자만 *처리를 한다.
 * ex) 김선*, 신유*, 남궁민*
 */
export const maskName = (name) => {
  if (!name || name.length < 2) return name;
  const visible = name.slice(0, -1); // 마지막 글자 제외
  return `${visible}*`; // 마지막 글자 대신 *
};
