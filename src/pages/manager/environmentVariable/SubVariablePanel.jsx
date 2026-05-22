import { useDispatch, useSelector } from "react-redux";
import VariableAction from "./VariableAction.jsx";
import {
  addSubVariable,
  resetSubVariable,
  selectSubVariable,
  updateEditingSubVariable,
  updateNewSubVariable,
} from "../../../store/slices/environmentVariableSlice.js";
import Table from "../../../components/common/table/Table.jsx";
import KeyValueTable from "../../../components/common/table/KeyValueTable.jsx";
import InputGroup from "../../../components/common/inputGroup/InputGroup.jsx";
import {
  createSubVariable,
  saveSubVariable,
} from "../../../store/slices/environmentVariableThunks.js";
import EnvErrorMessage from "./EnvErrorMessage.jsx";
import useEnvPanelError from "./useEnvPanelError.js";

import styles from "./VariablePanel.module.css";

/**
 * 환경 변수 관리
 * 하위 변수 ( 좌측 ) 관리 component
 */
const SubVariablePanel = () => {
  const dispatch = useDispatch();
  const variables = useSelector((state) => state.environment.variables);
  const editingSubVariable = useSelector(
    (state) => state.environment.editingSubVariable,
  );

  const selectTopId = useSelector((state) => state.environment.selectTopId);
  const newVariable = useSelector((state) => state.environment.newSubVariable);
  const { error, setError, clearError } = useEnvPanelError();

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
              updateEditingSubVariable({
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
  // 신규 입력폼 컬럼
  const newColumns = [
    {
      header: "상위 변수 ID",
      key: "TOP_ENVIRONMENT_VARIABLE_ID",
      mode: "pair",
      render: (item) => <span>{item.TOP_ENVIRONMENT_VARIABLE_ID}</span>, // 상위 ID는 유지
    },
    {
      header: "하위 변수 ID",
      key: "ENVIRONMENT_VARIABLE_ID",
      mode: "pair",
      render: (item) => (
        <InputGroup
          type="number"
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
      header: "하위 변수 이름",
      key: "ENVIRONMENT_VARIABLE_NAME",
      mode: "single",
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
    { header: "등록자", key: "REGIST_USER", mode: "single" },
    { header: "등록일", key: "REGIST_DATE", mode: "single" },
    { header: "수정자", key: "MODIFY_USER", mode: "single" },
    { header: "수정일", key: "MODIFY_DATE", mode: "single" },
  ];
  return (
    <>
      <h2>하위 분류</h2>

      <div className={styles.block}>
        <Table
          columns={listColumns}
          data={
            selectTopId
              ? variables.filter(
                  (v) => v.TOP_ENVIRONMENT_VARIABLE_ID == selectTopId,
                )
              : []
          }
          rowKey="ENVIRONMENT_VARIABLE_ID"
          onRowClick={(item) =>
            dispatch(selectSubVariable(item.ENVIRONMENT_VARIABLE_ID))
          }
        />
      </div>
      <div className={styles.block}>
        {newVariable && selectTopId ? (
          // 신규 입력폼이 존재하면 → 신규 입력폼 표시
          <KeyValueTable
            columns={newColumns}
            data={[newVariable]}
            rowKey="NEW_ROW_KEY"
          />
        ) : editingSubVariable ? (
          // 신규 입력폼이 없고 편집 중인 변수가 있으면 → 상세정보 표시
          <KeyValueTable
            columns={detailColumns}
            data={[editingSubVariable]}
            rowKey="ENVIRONMENT_VARIABLE_ID"
          />
        ) : (
          // 아무것도 없으면 빈 테이블 표시
          <KeyValueTable
            columns={detailColumns}
            data={[{}]}
            rowKey="ENVIRONMENT_VARIABLE_ID"
          />
        )}
      </div>

      <div className={styles.block}>
        <VariableAction
          onAdd={() => {
            clearError();
            dispatch(resetSubVariable());
            if (!selectTopId) {
              setError(
                "상위 변수를 먼저 선택해야 하위 변수를 추가할 수 있습니다.",
              );
              return;
            }
            dispatch(addSubVariable({ topId: selectTopId }));
          }}
          onSave={async () => {
            const isEditing = Boolean(editingSubVariable);
            const editingTarget = editingSubVariable;

            if (isEditing) {
              if (!editingTarget.ENVIRONMENT_VARIABLE_NAME) {
                setError("환경 변수 이름은 필수 입력값입니다.");
                return;
              }

              clearError();
              try {
                await dispatch(
                  saveSubVariable({
                    TOP_ENVIRONMENT_VARIABLE_ID:
                      editingTarget.TOP_ENVIRONMENT_VARIABLE_ID,
                    ENVIRONMENT_VARIABLE_ID:
                      editingTarget.ENVIRONMENT_VARIABLE_ID,
                    ENVIRONMENT_VARIABLE_NAME:
                      editingTarget.ENVIRONMENT_VARIABLE_NAME,
                  }),
                );
              } catch (e) {
                console.error("Sub env update error:", e);
                setError("하위 환경 변수 수정에 실패했습니다.");
              }
              return;
            }

            // 신규 하위 변수 저장
            if (
              !newVariable?.ENVIRONMENT_VARIABLE_ID ||
              !newVariable?.ENVIRONMENT_VARIABLE_NAME
            ) {
              setError("환경 변수 ID와 명은 필수 입력값입니다.");
              return;
            }
            const topId =
              newVariable?.TOP_ENVIRONMENT_VARIABLE_ID || selectTopId;
            if (!topId) {
              setError("상위 변수 ID가 필요합니다.");
              return;
            }
            // 중복 ID 체크
            const exists = variables.some(
              (v) =>
                v.ENVIRONMENT_VARIABLE_ID ===
                  newVariable.ENVIRONMENT_VARIABLE_ID &&
                v.TOP_ENVIRONMENT_VARIABLE_ID === topId,
            );
            if (exists) {
              setError("이미 사용중인 아이디입니다. 다른 아이디를 입력하세요");
              return;
            }

            clearError();
            try {
              await dispatch(
                createSubVariable({
                  TOP_ENVIRONMENT_VARIABLE_ID: topId,
                  ENVIRONMENT_VARIABLE_ID: newVariable.ENVIRONMENT_VARIABLE_ID,
                  ENVIRONMENT_VARIABLE_NAME:
                    newVariable.ENVIRONMENT_VARIABLE_NAME,
                }),
              );
            } catch (e) {
              console.error("Create sub env error:", e);
              setError(e.message || "하위 환경 변수 저장에 실패했습니다.");
            }
          }}
        />
      </div>

      <EnvErrorMessage error={error} onClose={clearError} />
    </>
  );
};

export default SubVariablePanel;
