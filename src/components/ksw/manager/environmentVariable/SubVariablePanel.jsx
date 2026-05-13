import { useDispatch, useSelector } from "react-redux";
import VariableAction from "./VariableAction";
import {
  addSubVariable,
  clearError,
  saveNewSubVariable,
  selectSubVariable,
  updateNewSubVariable,
} from "../../../../store/slices/environmentVariableSlice";
import Table from "../../../common/table/Table";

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
      render: (item) => (
        <span
          onClick={() =>
            dispatch(selectSubVariable(item.ENVIRONMENT_VARIABLE_ID))
          }
        >
          {item.ENVIRONMENT_VARIABLE_NAME}
        </span>
      ),
    },
  ];

  // 상세정보 컬럼
  const detailColumns = [
    { header: "하위 변수 ID", key: "ENVIRONMENT_VARIABLE_ID" },
    { header: "상위 변수 ID", key: "TOP_ENVIRONMENT_VARIABLE_ID" },
    {
      header: "하위 변수 이름",
      key: "ENVIRONMENT_VARIABLE_NAME",
      render: (item) => (
        <input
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
    { header: "등록자", key: "REGIST_USER" },
    { header: "등록일", key: "REGIST_DATE" },
    { header: "수정자", key: "MODIFY_USER" },
    { header: "수정일", key: "MODIFY_DATE" },
  ];

  // 신규 입력폼 컬럼
  const newColumns = [
    {
      header: "하위 변수 ID",
      key: "ENVIRONMENT_VARIABLE_ID",
      render: (item) => (
        <input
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
        <input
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
      <Table
        columns={listColumns}
        data={variables.filter(
          (v) => v.TOP_ENVIRONMENT_VARIABLE_ID === selectTopId,
        )}
        rowKey="ENVIRONMENT_VARIABLE_ID"
      />

      {selectVariable && (
        <Table
          columns={detailColumns}
          data={[selectVariable]}
          rowKey="ENVIRONMENT_VARIABLE_ID"
        />
      )}

      {!selectVariable && newVariable && (
        <Table
          columns={newColumns}
          data={newVariable}
          rowKey="ENVIRONMENT_VARIABLE_ID"
        />
      )}

      <VariableAction
        onAdd={() =>
          dispatch(
            addSubVariable({
              topId: selectTopId,
            }),
          )
        }
        onSave={() =>
          dispatch(
            saveNewSubVariable({
              id: newVariable?.ENVIRONMENT_VARIABLE_ID,
              name: newVariable?.ENVIRONMENT_VARIABLE_NAME,
              topId: selectTopId,
            }),
          )
        }
      />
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
