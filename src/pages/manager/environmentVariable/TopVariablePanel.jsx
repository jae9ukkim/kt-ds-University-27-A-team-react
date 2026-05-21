import React from "react";
import { useDispatch, useSelector, useStore } from "react-redux";
import {
  addSavedVariable,
  addTopVariable,
  clearError,
  clearNewTopVariable,
  replaceVariable,
  resetSubVariable,
  selectTopVariable,
  setError,
  setLoading,
  updateEditingTopVariable,
  updateNewTopVariable,
} from "../../../store/slices/environmentVariableSlice.js";
import Table from "../../../components/common/table/Table.jsx";
import KeyValueTable from "../../../components/common/table/KeyValueTable.jsx";
import {
  createEnvironmentVariable,
  getParentById,
  updateEnvironmentVariable,
} from "./fetch/envfetch.js";

import InputGroup from "../../../components/common/inputGroup/InputGroup.jsx";
import VariableAction from "./VariableAction.jsx";

import styles from "./VariablePanel.module.css";

/**
 * 환경 변수 관리
 * 상위 변수 ( 우측 ) 관리 component
 */
const TopVariablePanel = () => {
  const dispatch = useDispatch();
  const store = useStore();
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
  const error = useSelector((state) => state.environment.error);

  // 상태 변경 추적 로깅
  React.useEffect(() => {}, [
    selectTopId,
    editingTopVariable,
    variables.length,
    store,
  ]);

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

      <div className={styles.block}>
        {editingTopVariable && (
          <KeyValueTable
            columns={detailColumns}
            data={[editingTopVariable]}
            rowKey="ENVIRONMENT_VARIABLE_ID"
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
        onAdd={() => dispatch(addTopVariable())}
        onSave={async () => {
          const isEditing = Boolean(editingTopVariable || selectedTopVariable);
          const editingTarget = editingTopVariable || selectedTopVariable;

          if (isEditing) {
            if (!editingTarget.ENVIRONMENT_VARIABLE_NAME) {
              dispatch(setError("환경 변수 이름은 필수 입력값입니다."));
              return;
            }

            dispatch(setLoading(true));
            dispatch(clearError());
            try {
              const payload = {
                ENVIRONMENT_VARIABLE_ID: editingTarget.ENVIRONMENT_VARIABLE_ID,
                ENVIRONMENT_VARIABLE_NAME:
                  editingTarget.ENVIRONMENT_VARIABLE_NAME,
              };
              const saved = await updateEnvironmentVariable(
                editingTarget.ENVIRONMENT_VARIABLE_ID,
                payload,
              );

              let dataToUse = saved;
              if (typeof saved === "boolean" && saved === true) {
                // 백엔드가 boolean만 반환하면 다시 조회하여 메타데이터 갱신
                const refreshed = await getParentById(
                  editingTarget.ENVIRONMENT_VARIABLE_ID,
                );
                dataToUse = refreshed;
              }

              dispatch(replaceVariable(dataToUse));
              const savedId = dataToUse.ENVIRONMENT_VARIABLE_ID;
              if (savedId) {
                dispatch(selectTopVariable(savedId));
              }
            } catch (e) {
              console.error("Parent env update error:", e);
              dispatch(setError("상위 환경 변수 수정에 실패했습니다."));
            } finally {
              dispatch(setLoading(false));
            }
            return;
          }

          // 신규 상위 변수 저장
          if (
            !newVariable?.ENVIRONMENT_VARIABLE_ID ||
            !newVariable?.ENVIRONMENT_VARIABLE_NAME
          ) {
            dispatch(setError("환경 변수 ID와 명은 필수 입력값입니다."));
            return;
          }
          // 중복 ID 체크
          const exists = variables.some(
            (v) =>
              v.ENVIRONMENT_VARIABLE_ID === newVariable.ENVIRONMENT_VARIABLE_ID,
          );
          if (exists) {
            dispatch(
              setError("이미 사용중인 아이디입니다. 다른 아이디를 입력하세요"),
            );
            return;
          }

          dispatch(setLoading(true));
          dispatch(clearError());
          try {
            const payload = {
              envVarId: newVariable.ENVIRONMENT_VARIABLE_ID,
              envVarName: newVariable.ENVIRONMENT_VARIABLE_NAME,
            };
            const saved = await createEnvironmentVariable(payload);

            let dataToUse = saved;
            if (typeof saved === "boolean" && saved === true) {
              // 백엔드가 boolean만 반환하면 다시 조회하여 메타데이터 갱신
              const refreshed = await getParentById(
                newVariable.ENVIRONMENT_VARIABLE_ID,
              );
              dataToUse = refreshed;
            }

            dispatch(addSavedVariable(dataToUse));
            dispatch(clearNewTopVariable());
            const savedId = dataToUse.ENVIRONMENT_VARIABLE_ID;
            if (savedId) {
              dispatch(selectTopVariable(savedId));
            }
          } catch (e) {
            console.error("Create parent env error:", e);
            dispatch(setError("상위 환경 변수 저장에 실패했습니다."));
          } finally {
            dispatch(setLoading(false));
          }
        }}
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
