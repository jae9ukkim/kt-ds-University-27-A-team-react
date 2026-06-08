import styles from "./ManagerShowTable.module.css";

const ManagerShowTable = ({
    columns = [],
    data = [],
    rowKey = "id",
    emptyText = "데이터가 없습니다.",
    onRowClick,
}) => {
    const safeData = Array.isArray(data) ? data : [];

    return (
        <div className={styles.tableWrapper}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        {columns.map((column, index) => (
                            <th
                                key={column.key || index}
                                style={{
                                    width: column.width || "auto",
                                }}
                                className={`
                  ${column.thClassName || ""}
                  ${column.align ? styles[column.align] : ""}
                `}
                            >
                                {column.header}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {safeData.length > 0 ? (
                        safeData.map((item, index) => (
                            <tr
                                key={item[rowKey] || index}
                                onClick={() => onRowClick && onRowClick(item)}
                                className={onRowClick ? styles.clickableRow : ""}
                            >
                                {columns.map((column, colIndex) => (
                                    <td
                                        key={column.key || colIndex}
                                        className={`
                      ${column.tdClassName || ""}
                      ${column.align ? styles[column.align] : ""}
                    `}
                                    >
                                        {column.render
                                            ? column.render(item, styles)
                                            : item[column.key]}
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length} className={styles.empty}>
                                {emptyText}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ManagerShowTable;