import styles from "../history/ExcelHistory.module.css";
import Table from "@common/table/Table";
import Button from "@common/button/Button";
import { useEffect, useState } from "react";
import { fetchExcelDownHistoryList } from "@api/managerFetch.js";
import { excelHistoryTableHeaders } from "./ExcelHistoryColumn.jsx";

const ExcelHistory = () => {
  const today = new Date().toISOString().split("T")[0];

  const [tableData, setTableData] = useState([]);

  const [search, setSearch] = useState({
    downRsn: "",
    fileName: "",
    id: "",
    name: "",
    startDt: today,
    endDt: today,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSearch((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const loadExcelHistory = async () => {
    const result = await fetchExcelDownHistoryList(search);

    if (result.error) {
      alert(result.error);
      return;
    }

    const numberedData = result.result.map((item, index) => ({
      ...item,
      id: index + 1,
    }));

    setTableData(numberedData);
  };

  useEffect(() => {
    loadExcelHistory();
  }, []);

  const handleSearch = () => {
    loadExcelHistory();
  };

  const handleReset = () => {
    const resetSearch = {
      downRsn: "",
      fileName: "",
      id: "",
      name: "",
      startDt: today,
      endDt: today,
    };

    setSearch(resetSearch);
  };

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.alignCenter}>엑셀 다운로드 이력</h1>

      <div className={styles.searchSection}>
        <div className={styles.searchGrid}>
          <div className={styles.searchRow}>
            <div className={styles.label}>다운로드 사유</div>
            <div className={styles.field}>
              <input
                type="text"
                name="downRsn"
                value={search.downRsn}
                onChange={handleChange}
                className={styles.input}
                placeholder="다운로드 사유 입력"
              />
            </div>

            <div className={styles.label}>파일명</div>
            <div className={styles.field}>
              <input
                type="text"
                name="fileName"
                value={search.fileName}
                onChange={handleChange}
                className={styles.input}
                placeholder="파일명 입력"
              />
            </div>
          </div>

          <div className={styles.searchRow}>
            <div className={styles.label}>다운로드자 ID</div>
            <div className={styles.field}>
              <input
                type="text"
                name="id"
                value={search.id}
                onChange={handleChange}
                className={styles.input}
                placeholder="아이디 입력"
              />
            </div>

            <div className={styles.label}>다운로드자 이름</div>
            <div className={styles.field}>
              <input
                type="text"
                name="name"
                value={search.name}
                onChange={handleChange}
                className={styles.input}
                placeholder="이름 입력"
              />
            </div>
          </div>

          <div className={styles.searchRow}>
            <div className={styles.label}>시작일</div>
            <div className={styles.field}>
              <input
                type="date"
                name="startDt"
                value={search.startDt}
                onChange={handleChange}
                className={styles.input}
              />
            </div>

            <div className={styles.label}>종료일</div>
            <div className={styles.field}>
              <input
                type="date"
                name="endDt"
                value={search.endDt}
                onChange={handleChange}
                className={styles.input}
              />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.searchButton}>
        <Button text="초기화" variant="outline" onClick={handleReset} />
        <Button text="검색" variant="primary" onClick={handleSearch} />
      </div>

      <Table columns={excelHistoryTableHeaders} data={tableData} />
    </div>
  );
};

export default ExcelHistory;
