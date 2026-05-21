import { useDispatch, useSelector } from "react-redux";
import VariableAction from "./VariableAction.jsx";
import {
  addSavedVariable,
  addSubVariable,
  clearError,
  clearNewSubVariable,
  replaceVariable,
  resetSubVariable,
  selectSubVariable,
  setError,
  setLoading,
  updateEditingSubVariable,
  updateNewSubVariable,
} from "../../../store/slices/environmentVariableSlice.js";
import Table from "../../../components/common/table/Table.jsx";
import KeyValueTable from "../../../components/common/table/KeyValueTable.jsx";
import InputGroup from "../../../components/common/inputGroup/InputGroup.jsx";
import {
  createChildEnv,
  getChildById,
  updateChildEnv,
} from "./fetch/envfetch.js";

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
          onAdd={() => dispatch(addSubVariable({ topId: selectTopId }))}
          onSave={async () => {
            const isEditing = Boolean(editingSubVariable);
            const editingTarget = editingSubVariable;

            if (isEditing) {
              if (!editingTarget.ENVIRONMENT_VARIABLE_NAME) {
                dispatch(setError("환경 변수 이름은 필수 입력값입니다."));
                return;
              }

              dispatch(setLoading(true));
              dispatch(clearError());
              try {
                const payload = {
                  ENVIRONMENT_VARIABLE_ID:
                    editingTarget.ENVIRONMENT_VARIABLE_ID,
                  ENVIRONMENT_VARIABLE_NAME:
                    editingTarget.ENVIRONMENT_VARIABLE_NAME,
                  TOP_ENVIRONMENT_VARIABLE_ID:
                    editingTarget.TOP_ENVIRONMENT_VARIABLE_ID,
                };
                await updateChildEnv(
                  editingTarget.TOP_ENVIRONMENT_VARIABLE_ID,
                  editingTarget.ENVIRONMENT_VARIABLE_ID,
                  payload,
                );

                // 항상 최신 조회
                const refreshed = await getChildById(
                  editingTarget.TOP_ENVIRONMENT_VARIABLE_ID,
                  editingTarget.ENVIRONMENT_VARIABLE_ID,
                );

                dispatch(replaceVariable(refreshed));
                dispatch(selectSubVariable(refreshed.ENVIRONMENT_VARIABLE_ID));
                dispatch(resetSubVariable());
              } catch (e) {
                console.error("Sub env update error:", e);
                dispatch(setError("하위 환경 변수 수정에 실패했습니다."));
              } finally {
                dispatch(setLoading(false));
              }
              return;
            }

            // 신규 하위 변수 저장
            if (
              !newVariable?.ENVIRONMENT_VARIABLE_ID ||
              !newVariable?.ENVIRONMENT_VARIABLE_NAME
            ) {
              dispatch(setError("환경 변수 ID와 명은 필수 입력값입니다."));
              return;
            }
            const topId =
              newVariable?.TOP_ENVIRONMENT_VARIABLE_ID || selectTopId;
            if (!topId) {
              dispatch(setError("상위 변수 ID가 필요합니다."));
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
              dispatch(
                setError(
                  "이미 사용중인 아이디입니다. 다른 아이디를 입력하세요",
                ),
              );
              return;
            }

            dispatch(setLoading(true));
            dispatch(clearError());
            try {
              const payload = {
                envVarId: newVariable.ENVIRONMENT_VARIABLE_ID,
                envVarName: newVariable.ENVIRONMENT_VARIABLE_NAME,
                prntEnvVarId: topId,
              };
              await createChildEnv(topId, payload);

              // 항상 최신 조회
              const refreshed = await getChildById(
                topId,
                newVariable.ENVIRONMENT_VARIABLE_ID,
              );

              dispatch(addSavedVariable(refreshed));
              dispatch(clearNewSubVariable());
              dispatch(selectSubVariable(refreshed.ENVIRONMENT_VARIABLE_ID));
            } catch (e) {
              console.error("Create sub env error:", e);
              dispatch(
                setError(e.message || "하위 환경 변수 저장에 실패했습니다."),
              );
            } finally {
              dispatch(setLoading(false));
            }
          }}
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
