import { useDispatch, useSelector } from "react-redux";
import VariableAction from "./VariableAction.jsx";
import {
  addSubVariable,
  clearError,
  saveNewSubVariable,
  selectSubVariable,
  updateNewSubVariable,
  updateVariableName,
} from "../../../store/slices/environmentVariableSlice.js";
import Table from "../../../components/common/table/Table.jsx";
import KeyValueTable from "../../../components/common/table/KeyValueTable.jsx";
import InputGroup from "../../../components/common/inputGroup/InputGroup.jsx";

import styles from "./VariablePanel.module.css";

/**
 * 환경 변수 관리
 * 하위 변수 ( 좌측 ) 관리 component
 */
const SubVariablePanel = () => {
  const dispatch = useDispatch();
  const variables = useSelector((state) => state.environment.variables);
  const selectSubId = useSelector((state) => state.environment.selectSubId);
  const selectVariable = variables.find(
    (v) => v.ENVIRONMENT_VARIABLE_ID === selectSubId,
  );

  const selectTopId = useSelector((state) => state.environment.selectTopId);
  const newVariable = useSelector((state) => state.environment.newTopVariable);
  const error = useSelector((state) => state.environment.error);

  // 리스트 컬럼 (하위 변수 전용)
  const listColumns = [
    { header: "하위 변수 ID", key: "ENVIRONMENT_VARIABLE_ID" },
    {
      header: "하위 변수 이름",
      key: "ENVIRONMENT_VARIABLE_NAME",
    },
  ];

  // 상세정보 컬럼
  const detailColumns = [
    {
      header: "상위 변수 ID",
      key: "TOP_ENVIRONMENT_VARIABLE_ID",
      mode: "pair",
    },
    { header: "하위 변수 ID", key: "ENVIRONMENT_VARIABLE_ID", mode: "pair" },
    {
      header: "하위 변수 이름",
      key: "ENVIRONMENT_VARIABLE_NAME",
      mode: "single",
      render: (item) => (
        <InputGroup
          type="text"
          value={item.ENVIRONMENT_VARIABLE_NAME || ""}
          onChange={(e) =>
            dispatch(
              updateVariableName({
                id: item.ENVIRONMENT_VARIABLE_ID,
                name: e.target.value,
              }),
            )
          }
        />
      ),
    },
    { header: "등록자", key: "REGIST_USER", mode: "single" },
    { header: "등록일", key: "REGIST_DATE", mode: "single" },
    { header: "수정자", key: "MODIFY_USER", mode: "single" },
    { header: "수정일", key: "MODIFY_DATE", mode: "single" },
  ];
  // 신규 입력폼 컬럼
  const newColumns = [
    {
      header: "하위 변수 ID",
      key: "ENVIRONMENT_VARIABLE_ID",
      render: (item) => (
        <InputGroup
          type="text"
          value={item.ENVIRONMENT_VARIABLE_ID || ""}
          onChange={(e) =>
            dispatch(
              updateNewSubVariable({
                field: "ENVIRONMENT_VARIABLE_ID",
                value: e.target.value,
              }),
            )
          }
        />
      ),
    },
    {
      header: "상위 변수 ID",
      key: "TOP_ENVIRONMENT_VARIABLE_ID",
      render: (item) => <span>{item.TOP_ENVIRONMENT_VARIABLE_ID}</span>, // 상위 ID는 유지
    },
    {
      header: "하위 변수 이름",
      key: "ENVIRONMENT_VARIABLE_NAME",
      render: (item) => (
        <InputGroup
          type="text"
          value={item.ENVIRONMENT_VARIABLE_NAME || ""}
          onChange={(e) =>
            dispatch(
              updateNewSubVariable({
                field: "ENVIRONMENT_VARIABLE_NAME",
                value: e.target.value,
              }),
            )
          }
        />
      ),
    },
  ];

  return (
    <>
      <h2>하위 분류</h2>

      <div className={styles.block}>
        <Table
          columns={listColumns}
          data={variables.filter(
            (v) => v.TOP_ENVIRONMENT_VARIABLE_ID === selectTopId,
          )}
          rowKey="ENVIRONMENT_VARIABLE_ID"
          onRowClick={(item) =>
            dispatch(selectSubVariable(item.ENVIRONMENT_VARIABLE_ID))
          }
        />
      </div>
      <div className={styles.block}>
        {selectVariable ? (
          // 선택된 변수 → 상세정보 출력
          <KeyValueTable
            columns={detailColumns}
            data={[selectVariable]}
            rowKey="ENVIRONMENT_VARIABLE_ID"
          />
        ) : (
          // 아무것도 없으면 테이블 형식만 출력
          <KeyValueTable
            columns={detailColumns}
            data={[{}]}
            rowKey="ENVIRONMENT_VARIABLE_ID"
          />
        )}
        {/* 신규 입력폼 */}
        {!selectVariable && newVariable && (
          <Table
            columns={newColumns}
            data={[newVariable]}
            rowKey="ENVIRONMENT_VARIABLE_ID"
          />
        )}
      </div>
      {/* TODO : 추가, 저장 버튼은 DB연결 후 진행예정.
       * 현재 구조 : 입력시 store에 값이 변경 => 화면에 즉시 반영
       * 추후 구조 : 입력시 로컬상태에만 반영 => 저장 버튼을 눌러야 store에 반영
       */}
      <div className={styles.block}>
        <VariableAction
          onAdd={() => dispatch(addSubVariable())}
          onSave={() =>
            dispatch(
              saveNewSubVariable({
                id: newVariable?.ENVIRONMENT_VARIABLE_ID,
                name: newVariable?.ENVIRONMENT_VARIABLE_NAME,
              }),
            )
          }
        />
      </div>

      {/* 에러 모달 */}
      {error && (
        <div className="modal">
          <p>{error}</p>
          <button onClick={() => dispatch(clearError())}>닫기</button>
        </div>
      )}
    </>
  );
};

export default SubVariablePanel;
