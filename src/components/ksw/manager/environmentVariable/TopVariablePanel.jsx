import { useDispatch, useSelector } from "react-redux";
import {
  addTopVariable,
  clearError,
  saveNewTopVariable,
  selectTopVariable,
  updateNewTopVariable,
  updateVariableName,
} from "../../../../store/slices/environmentVariableSlice";
import Table from "../../../common/table/Table.jsx";
import InputGroup from "../../../common/inputGroup/InputGroup.jsx";
import VariableAction from "./VariableAction.jsx";

const TopVariablePanel = () => {
  const dispatch = useDispatch();
  const variables = useSelector((state) => state.environment.variables);
  const selectTopId = useSelector((state) => state.environment.selectTopId);
  const selectVariable = variables.find(
    (v) => v.ENVIRONMENT_VARIABLE_ID === selectTopId,
  );

  const newVariable = useSelector((state) => state.environment.newTopVariable);
  const error = useSelector((state) => state.environment.error);

  const listColumns = [
    { header: "환경 변수 ID", key: "ENVIRONMENT_VARIABLE_ID" },
    {
      header: "환경 변수 이름",
      key: "ENVIRONMENT_VARIABLE_NAME",
      render: (item) => (
        <span
          onClick={() =>
            dispatch(selectTopVariable(item.ENVIRONMENT_VARIABLE_ID))
          }
        >
          {item.ENVIRONMENT_VARIABLE_NAME}
        </span>
      ),
    },
  ];

  const detailColumns = [
    { header: "환경 변수 ID", key: "ENVIRONMENT_VARIABLE_ID" },
    {
      header: "환경 변수 이름",
      key: "ENVIRONMENT_VARIABLE_NAME",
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
    { header: "등록자", key: "REGIST_USER" },
    { header: "등록일", key: "REGIST_DATE" },
    { header: "수정자", key: "MODIFY_USER" },
    { header: "수정일", key: "MODIFY_DATE" },
  ];

  const newColumns = [
    {
      header: "환경 변수 ID",
      key: "ENVIRONMENT_VARIABLE_ID",
      render: (item) => (
        <InputGroup
          type="text"
          value={item.ENVIRONMENT_VARIABLE_ID || ""}
          onChange={(e) =>
            dispatch(
              updateNewTopVariable({
                field: "ENVIRONMENT_VARIABLE_ID",
                value: e.target.value,
              }),
            )
          }
        />
      ),
    },
    {
      header: "환경 변수 이름",
      key: "ENVIRONMENT_VARIABLE_NAME",
      render: (item) => (
        <InputGroup
          type="text"
          value={item.ENVIRONMENT_VARIABLE_NAME || ""}
          onChange={(e) =>
            dispatch(
              updateNewTopVariable({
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
      <h2>상위 분류</h2>
      <Table
        columns={listColumns}
        data={variables.filter((v) => v.TOP_ENVIRONMENT_VARIABLE_ID === null)}
        rowKey="ENVIRONMENT_VARIABLE_ID"
      />
      {selectVariable && (
        <Table
          columns={detailColumns}
          data={[selectVariable]}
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

      <VariableAction
        onAdd={() => dispatch(addTopVariable())}
        onSave={() =>
          dispatch(
            saveNewTopVariable({
              id: newVariable?.ENVIRONMENT_VARIABLE_ID,
              name: newVariable?.ENVIRONMENT_VARIABLE_NAME,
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
export default TopVariablePanel;
