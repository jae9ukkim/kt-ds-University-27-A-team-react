import { useDispatch, useSelector } from "react-redux";
import {
  addTopVariable,
  clearError,
  saveNewTopVariable,
  selectTopVariable,
  updateNewTopVariable,
  updateVariableName,
} from "../../../store/slices/environmentVariableSlice.js";
import Table from "../../../components/common/table/Table.jsx";
import KeyValueTable from "../../../components/common/table/KeyValueTable.jsx";

import InputGroup from "../../../components/common/inputGroup/InputGroup.jsx";
import VariableAction from "./VariableAction.jsx";

import styles from "./VariablePanel.module.css";

/**
 * 환경 변수 관리
 * 상위 변수 ( 우측 ) 관리 component
 */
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
    },
  ];

  const detailColumns = [
    { header: "환경 변수 ID", key: "ENVIRONMENT_VARIABLE_ID", mode: "single" },
    {
      header: "환경 변수 이름",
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

      <div className={styles.block}>
        <Table
          columns={listColumns}
          data={variables.filter((v) => v.TOP_ENVIRONMENT_VARIABLE_ID === null)}
          rowKey="ENVIRONMENT_VARIABLE_ID"
          onRowClick={(item) =>
            dispatch(selectTopVariable(item.ENVIRONMENT_VARIABLE_ID))
          }
        />
      </div>

      <div className={styles.block}>
        {selectVariable && (
          <KeyValueTable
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
      </div>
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
