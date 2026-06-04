import { Link } from "react-router-dom";
import { getStatusClass } from "../../../utils/managerListState.js";

export const getManagerTableHeaders = ({
  isAllSelected,
  setIsAllSelected,
  selectedId,
  setSelectedId,
  currentData,
  managers,
}) => [
  {
    header: (
      <input
        type="checkbox"
        checked={isAllSelected}
        onChange={(e) => {
          if (e.target.checked) {
            // 전체 선택은 상태 검사 없이 그냥 가능하게 둠
            setIsAllSelected(true);
            setSelectedId(currentData.map((m) => m.id));
          } else {
            setIsAllSelected(false);
            setSelectedId([]);
          }
        }}
      />
    ),
    key: "checkboxAll",
    render: (item) => (
      <input
        type="checkbox"
        checked={selectedId.includes(item.id)}
        onChange={(e) => {
          if (e.target.checked) {
            // 개별 선택 시 상태 비교
            if (selectedId.length > 0) {
              const firstSelected = managers.find(
                (m) => m.id === selectedId[0],
              );

              if (firstSelected && firstSelected.state !== item.state) {
                alert("상태가 같은 계정만 선택할 수 있습니다.");
                return; // 선택 취소
              }
            }

            const newSelected = [...selectedId, item.id];
            setSelectedId(newSelected);

            if (newSelected.length === currentData.length) {
              setIsAllSelected(true);
            }
          } else {
            const newSelected = selectedId.filter((id) => id !== item.id);
            setSelectedId(newSelected);
            setIsAllSelected(false);
          }
        }}
      />
    ),
  },
  {
    header: "번호",
    key: "count",
  },
  {
    header: "아이디",
    key: "id",
  },
  {
    header: "이메일",
    key: "managerEmail",
  },
  {
    header: "이름",
    key: "name",

    render: (item, tableStyles) => (
      <Link
        to={`/managerDetail/${item.uuid}`}
        className={tableStyles.titleLink}
      >
        {item.name}
      </Link>
    ),
  },
  {
    header: "등록일",
    key: "crtDt",
  },
  {
    header: "잠김상태",
    key: "blockYn",
  },
  {
    header: "비밀번호 실패횟수",
    key: "lgnFailCnt",
  },
  {
    header: "활성화상태",
    key: "state",
    render: (item, tableStyles) => (
      <span
        className={`${tableStyles.status} ${
          tableStyles[getStatusClass(item.state)]
        }`}
      >
        {item.state}
      </span>
    ),
  },
  {
    header: "활성화 코멘트",
    key: "stateComment",
    render: (item, tableStyles) => (
      <span
        className={`${tableStyles.status} ${
          tableStyles[getStatusClass(item.stateComment)]
        }`}
      >
        {item.stateComment}
      </span>
    ),
  },
];
