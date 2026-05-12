import InputGroup from "../../../components/common/inputGroup/InputGroup";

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
  return (
    <>
      <div className="memberCount">
        <div>전체 : </div>
        <div>참여 : </div>
        <div>미 참여 : </div>
      </div>
      <div className="subject">설문 제목</div>
      <div className="filter">
        검색 필터
        <div>
          참여 여부
          <select name="" id="">
            <option value="">전체</option>
            <option value="">참여</option>
            <option value="">미 참여</option>
          </select>
        </div>
        <div>
          참여 회사명
          <InputGroup type="text" text="참여자 명을 입력하세요." />
        </div>
        <div>검색</div>
      </div>
      <div className="pagination">
        <select name="" id="">
          <option value="">10명씩 보기</option>
          <option value="">30명씩 보기</option>
          <option value="">50명씩 보기</option>
          <option value="">100명씩 보기</option>
        </select>
      </div>
    </>
  );
};
export default ParticipantsListHeader;
