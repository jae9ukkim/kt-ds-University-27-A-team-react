import { useDispatch, useSelector } from "react-redux";
import Table from "../../../../components/common/table/Table.jsx";
import { maskName } from "../../../../components/common/utils/maskName.js";
import { setSort } from "../../../../store/slices/participantsSlice.js";
import Button from "../../../../components/common/button/Button.jsx";

const ParticipantsListMain = () => {
  const dispatch = useDispatch();

  const { members, searchResults, searchMessage, filter } = useSelector(
    (state) => state.participants,
  );

  const dataToShow = searchResults.length > 0 ? searchResults : members;

  // 정렬 적용
  const sortedData = [...dataToShow].sort((a, b) => {
    const key = filter.sortKey;
    const order = filter.sortOrder === "asc" ? 1 : -1;

    let valA = a[key];
    let valB = b[key];

    // 참여 여부는 boolean → 문자열로 변환
    if (key === "participation") {
      valA = a.participation ? "참여" : "미참여";
      valB = b.participation ? "참여" : "미참여";
    }

    // null/undefined 방어
    if (!valA) valA = "";
    if (!valB) valB = "";

    return valA > valB ? order : valA < valB ? -order : 0;
  });

  // 검색 결과 없음
  if (searchMessage) {
    return <div>{searchMessage}</div>;
  }

  // Pagination 적용
  const startIndex = (filter.currentPage - 1) * filter.pageSize;
  const endIndex = startIndex + filter.pageSize;
  const paginatedResults = sortedData
    .slice(startIndex, endIndex)
    .map((item, i) => ({
      ...item,
      index: startIndex + i + 1,
    }));

  const getSortIcon = (key, sortKey, sortOrder) => {
    if (sortKey !== key) return "▲▼"; // 정렬 중이 아닌 컬럼
    return sortOrder === "asc" ? "▲" : "▼"; // 정렬 중인 컬럼
  };

  console.log("meemba", members);
  // Table column
  const columns = [
    {
      key: "index",
      header: "순번",
    },
    {
      key: "company",
      header: (
        <>
          회사명
          <Button
            variant="calcel"
            onClick={() => dispatch(setSort({ key: "company" }))}
            text={getSortIcon("company", filter.sortKey, filter.sortOrder)}
          />
        </>
      ),
    },
    {
      key: "member",
      header: (
        <>
          이름
          <Button
            variant="calcel"
            onClick={() => dispatch(setSort({ key: "member" }))}
            text={getSortIcon("member", filter.sortKey, filter.sortOrder)}
          />
        </>
      ),
      render: (item) => maskName(item.member),
    },
    {
      key: "participation",
      header: (
        <>
          참여 여부
          <Button
            variant="calcel"
            onClick={() => dispatch(setSort({ key: "participation" }))}
            text={getSortIcon(
              "participation",
              filter.sortKey,
              filter.sortOrder,
            )}
          />
        </>
      ),
      render: (item) => (item.participation ? "참여" : "미참여"),
    },
    {
      key: "rspDate",
      header: (
        <>
          날짜
          <Button
            variant="calcel"
            onClick={() => dispatch(setSort({ key: "rspDate" }))}
            text={getSortIcon("rspDate", filter.sortKey, filter.sortOrder)}
          />
        </>
      ),
      render: (item) => (item.rspDate ? item.rspDate : "-"),
    },
  ];

  return <Table columns={columns} data={paginatedResults} />;
};

export default ParticipantsListMain;
