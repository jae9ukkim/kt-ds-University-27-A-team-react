/**
 * 이름 첫 글자, 마지막 글자를 제외하고는 *처리를 한다.
 * ex) 김*우, 신*철, 남**우
 */
export const maskName = (name) => {
  if (!name || name.length < 2) return name;
  const first = name[0];
  const last = name[name.length - 1];
  const middle = "*".repeat(name.length - 2);
  return `${first}${middle}${last}`;
};
