const createSurveyTableColumns = (columns, selectedIds, setSelectedIds) => {
  return [
    {
      header: "",
      key: "checkbox",
      width: "60px",
      align: "center",

      render: (item) => (
        <input
          type="checkbox"
          checked={selectedIds.includes(item.id)}
          onChange={(e) => {
            if (e.target.checked) {
              setSelectedIds((prev) => [...prev, item.id]);
            } else {
              setSelectedIds((prev) => prev.filter((id) => id !== item.id));
            }
          }}
        />
      ),
    },

    ...columns,
  ];
};

export default createSurveyTableColumns;
