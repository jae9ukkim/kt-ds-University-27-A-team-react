import { useDispatch, useSelector } from "react-redux";
import InputGroup from "../../../../components/common/inputGroup/InputGroup.jsx";
import {
  setCompanyFilter,
  setParticipationFilter,
  setCurrentPage,
  runSearch,
  setPageSize,
} from "../../../../store/slices/participantsSlice.js";
import Button from "../../../../components/common/button/Button.jsx";
import Select from "../../../../components/common/Select/Select.jsx";
import Pagination from "../../../../components/common/pagination/Pagination.jsx";
import selectData from "../../../../dummyData/manager/survey/pagination/participantsListSelectData.json";
import Message from "../../../../components/common/message/Message.jsx";
import { useState } from "react";

/**
 * Header 안에 들어갈 내용
 * 전체 : member.json의 count | 참여 : participation: true의 count | 미 참여 : participation: false의 count
 * 설문 제목
 * 검색 필터 | 참여 여부 | 전체/참여/미참여(select) | 참여 회사 명 | InputGroup
 *                                              | 검색(Button)
 * select
 * 10, 30, 50, 100 ==> Pagenation
 */
const ParticipantsListHeader = () => {
  const dispatch = useDispatch();
  const { members, filter, searchResults } = useSelector(
    (state) => state.participants,
  );
  const [clicked, setClicked] = useState(false);

  const handleSearchClick = () => {
    setClicked(true);
    dispatch(runSearch());
  };

  const totalCount = members.length;
  const participatedCount = members.filter((m) => m.participation).length;
  const notParticipatedCount = members.filter((m) => !m.participation).length;

  console.log("filter:", filter);
  console.log("searchResults:", searchResults);
  console.log("members:", members);

  return (
    <>
      <div className="memberCount">
        <div>전체 : {totalCount}</div>
        <div>참여 : {participatedCount}</div>
        <div>미 참여 : {notParticipatedCount}</div>
      </div>
      {/* 나중에 DB에서 해당 설문의 title을 받아와 작성 예정 */}
      <div className="subject">설문 제목</div>
      <div className="filter">
        검색 필터
        <div>
          참여 여부
          <Select
            options={selectData.participationOptions}
            variant="primary"
            value={filter.participation}
            onChange={(e) => {
              console.log("선택값:", e.target.value);
              dispatch(setParticipationFilter(e.target.value));
            }}
          />
        </div>
        <div>
          참여 회사명
          <InputGroup
            type="text"
            text="참여자 명을 입력하세요."
            value={filter.company}
            onChange={(e) => dispatch(setCompanyFilter(e.target.value))}
          />
        </div>
        <div>
          <Button text="검색" onClick={handleSearchClick} />
          {clicked && (
            <Message
              message={`${searchResults.length > 0 ? searchResults.length : 0}명이 검색되었습니다.`}
            />
          )}
        </div>
      </div>
      <div className="pagination">
        <Select
          options={selectData.paginationOptions}
          variant="primary"
          value={filter.pageSize}
          onChange={(e) => dispatch(setPageSize(Number(e.target.value)))}
        />
        <Pagination
          totalItems={
            searchResults.length >= 0 ? searchResults.length : members.length
          }
          itemPerPage={filter.pageSize}
          currentPage={filter.currentPage}
          onPageChange={(page) => dispatch(setCurrentPage(page))}
        />
      </div>
    </>
  );
};
export default ParticipantsListHeader;
