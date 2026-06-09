import styles from "./VariablePanel.module.css";

import { useDispatch, useSelector } from "react-redux";
import VariableAction from "./VariableAction.jsx";
import EnvErrorMessage from "./EnvErrorMessage.jsx";
import useEnvPanelError from "./useEnvPanelError.js";

import Table from "@common/table/Table.jsx";
import KeyValueTable from "@common/table/KeyValueTable.jsx";
import InputGroup from "@common/inputGroup/InputGroup.jsx";

import {
  addTopVariable,
  resetSubVariable,
  selectTopVariable,
  updateEditingTopVariable,
  updateNewTopVariable,
} from "@slices/environmentVariableSlice.js";
import {
  createTopVariable,
  saveTopVariable,
} from "@slices/environmentVariableThunks.js";

/**
 * 환경 변수 관리
 * 상위 변수 ( 우측 ) 관리 component
 */
const TopVariablePanel = () => {
  const dispatch = useDispatch();
  const variablesRaw = useSelector((state) => state.environment.variables);
  const variables = Array.isArray(variablesRaw) ? variablesRaw : [];
  const filteredParents = variables.filter(
    (v) => v.TOP_ENVIRONMENT_VARIABLE_ID == null,
  );

  const selectTopId = useSelector((state) => state.environment.selectTopId);
  const editingTopVariable = useSelector(
    (state) => state.environment.editingTopVariable,
  );

  const selectedTopVariable = variables.find(
    (v) => v.ENVIRONMENT_VARIABLE_ID == selectTopId,
  );

  const newVariable = useSelector((state) => state.environment.newTopVariable);
  const { error, setError, clearError } = useEnvPanelError();

  const listColumns = [
    { header: "환경 변수 ID", key: "ENVIRONMENT_VARIABLE_ID", width: "100px" },
    {
      header: "환경 변수 이름",
      key: "ENVIRONMENT_VARIABLE_NAME",
      width: "500px",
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
              updateEditingTopVariable({
                field: "ENVIRONMENT_VARIABLE_NAME",
                value: e.target.value,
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
      mode: "single",
      render: (item) => (
        <InputGroup
          type="number"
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
      mode: "single",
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
    { header: "등록자", key: "REGIST_USER", mode: "single" },
    { header: "등록일", key: "REGIST_DATE", mode: "single" },
    { header: "수정자", key: "MODIFY_USER", mode: "single" },
    { header: "수정일", key: "MODIFY_DATE", mode: "single" },
  ];

  return (
    <>
      <h2>상위 분류</h2>

      <div className={styles.block}>
        <Table
          columns={listColumns}
          data={filteredParents}
          rowKey="ENVIRONMENT_VARIABLE_ID"
          onRowClick={(item) => {
            dispatch(selectTopVariable(item.ENVIRONMENT_VARIABLE_ID));
            // 하위 변수 상태 초기화
            dispatch(resetSubVariable());
          }}
        />
      </div>

      <div className={styles.detailArea}>
        {editingTopVariable && (
          <KeyValueTable
            columns={detailColumns}
            data={[editingTopVariable]}
            rowKey="ENVIRONMENT_VARIABLE_ID"
            scrollable
            maxHeight={250}
          />
        )}
        {/* 신규 입력폼 */}
        {!editingTopVariable && newVariable && (
          <KeyValueTable
            columns={newColumns}
            data={[newVariable]}
            rowKey="NEW_ROW_KEY"
          />
        )}
      </div>
      <VariableAction
        onAdd={() => {
          clearError();
          dispatch(addTopVariable());
          dispatch(resetSubVariable());
        }}
        onSave={async () => {
          const isEditing = Boolean(editingTopVariable || selectedTopVariable);
          const editingTarget = editingTopVariable || selectedTopVariable;

          if (isEditing) {
            if (!editingTarget.ENVIRONMENT_VARIABLE_NAME) {
              setError("환경 변수 이름은 필수 입력값입니다.");
              return;
            }

            clearError();
            try {
              await dispatch(
                saveTopVariable({
                  ENVIRONMENT_VARIABLE_ID:
                    editingTarget.ENVIRONMENT_VARIABLE_ID,
                  ENVIRONMENT_VARIABLE_NAME:
                    editingTarget.ENVIRONMENT_VARIABLE_NAME,
                }),
              );
            } catch (e) {
              console.error("Parent env update error:", e);
              setError("상위 환경 변수 수정에 실패했습니다.");
            }
            return;
          }

          // 신규 상위 변수 저장
          if (
            !newVariable?.ENVIRONMENT_VARIABLE_ID ||
            !newVariable?.ENVIRONMENT_VARIABLE_NAME
          ) {
            setError("환경 변수 ID와 명은 필수 입력값입니다.");
            return;
          }
          // 중복 ID 체크
          const exists = variables.some(
            (v) =>
              v.ENVIRONMENT_VARIABLE_ID === newVariable.ENVIRONMENT_VARIABLE_ID,
          );
          if (exists) {
            setError("이미 사용중인 아이디입니다. 다른 아이디를 입력하세요");
            return;
          }

          clearError();
          try {
            const created = await dispatch(
              createTopVariable({
                ENVIRONMENT_VARIABLE_ID: newVariable.ENVIRONMENT_VARIABLE_ID,
                ENVIRONMENT_VARIABLE_NAME:
                  newVariable.ENVIRONMENT_VARIABLE_NAME,
              }),
            );
            const createdId =
              created?.ENVIRONMENT_VARIABLE_ID ||
              newVariable.ENVIRONMENT_VARIABLE_ID;
            if (createdId) {
              dispatch(selectTopVariable(createdId));
              dispatch(resetSubVariable());
            }
          } catch (e) {
            console.error("Create parent env error:", e);
            setError("상위 환경 변수 저장에 실패했습니다.");
          }
        }}
      />

      <EnvErrorMessage error={error} onClose={clearError} />
    </>
  );
};
export default TopVariablePanel;
