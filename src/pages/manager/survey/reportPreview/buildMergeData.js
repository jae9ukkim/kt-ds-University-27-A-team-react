const buildMergeData = (answers) => {
  const grouped = {};

  answers.forEach((item) => {
    if (!grouped[item.lvl]) {
      grouped[item.lvl] = [];
    }

    grouped[item.lvl].push(item);
  });

  const result = [];

  Object.entries(grouped)
    .sort(([a], [b]) => Number(a) - Number(b))
    .forEach(([lvl, items]) => {
      items.forEach((item, index) => {
        result.push({
          ...item,

          showLvl: index === 0,

          rowSpan: index === 0 ? items.length : 1,
        });
      });
    });

  return result;
};

export default buildMergeData;
