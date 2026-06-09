import styles from "./ParticipantsList.module.css";

import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  participationOptions,
  paginationOptions,
} from "./participantsListOption.js";

import Button from "@common/button/Button.jsx";
import Select from "@common/Select/Select.jsx";
import Message from "@common/message/Message.jsx";
import InputGroup from "@common/inputGroup/InputGroup.jsx";

import {
  setCompanyFilter,
  setParticipationFilter,
  runSearch,
  setPageSize,
} from "@slices/participantsSlice.js";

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
  console.log("styles:", styles);
  const location = useLocation();
  const { surveyTitle } = location.state || {};

  const dispatch = useDispatch();
  const {
    filter,
    searchResults,
    totalCount,
    participatedCount,
    notParticipatedCount,
  } = useSelector((state) => state.participants);
  const [clicked, setClicked] = useState(false);

  const handleSearchClick = () => {
    setClicked(true);
    dispatch(runSearch());
  };

  return (
    <>
      <div className={styles.memberCount}>
        <div>전체 : {totalCount}</div>
        <div>참여 : {participatedCount}</div>
        <div>미 참여 : {notParticipatedCount}</div>
      </div>
      <div className={styles.subject}>{surveyTitle}</div>
      <div className={styles.parentFilter}>
        <div className={styles.filter}>
          <div className={styles.participationFilter}>
            <Select
              options={participationOptions}
              variant="primary"
              value={filter.participation}
              onChange={(e) => {
                console.log("선택값:", e.target.value);
                dispatch(setParticipationFilter(e.target.value));
              }}
            />
          </div>
          <div className={styles.companyFilter}>
            <InputGroup
              type="text"
              placeholder="이름 또는 회사명을 입력하세요."
              value={filter.company}
              onChange={(e) => dispatch(setCompanyFilter(e.target.value))}
            />
          </div>
          <div className={styles.searchButton}>
            <Button text="검색" onClick={handleSearchClick} />
          </div>
          <div className={styles.searchMessage}>
            {clicked && (
              <Message
                message={`${searchResults.length > 0 ? searchResults.length : 0}명이 검색되었습니다.`}
              />
            )}
          </div>
        </div>
        <div className={styles.paginationOption}>
          <Select
            options={paginationOptions}
            variant="primary"
            value={filter.pageSize}
            onChange={(e) => dispatch(setPageSize(Number(e.target.value)))}
          />
        </div>
      </div>
    </>
  );
};
export default ParticipantsListHeader;
