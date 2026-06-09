import { useMemo } from "react";
import buildMergeData from "./buildMergeData";
import MergeTable from "@common/mergeTable/MergeTable";

const TextAnswerSection = ({ data }) => {
  const groups = useMemo(() => {
    const grouped = {};

    data?.forEach((item) => {
      const key = `${item.displayOrder}_${item.question}`;

      if (!grouped[key]) {
        grouped[key] = {
          displayOrder: item.displayOrder,

          question: item.question,

          answers: [],
        };
      }

      grouped[key].answers.push(item);
    });

    return Object.values(grouped).sort(
      (a, b) => a.displayOrder - b.displayOrder,
    );
  }, [data]);

  const columns = [
    {
      header: "차수",
      key: "lvl",
      align: "center",

      render: (item) => {
        if (!item.showLvl) {
          return {
            rowSpan: 0,
            content: null,
          };
        }

        return {
          content: `${item.lvl}차`,
          rowSpan: item.rowSpan,
        };
      },
    },

    {
      header: "응답내용",
      key: "answerText",
    },
  ];

  return (
    <section>
      <h2>입력형 문항</h2>

      {groups.map((group) => {
        const tableData = buildMergeData(group.answers);

        return (
          <div
            key={group.displayOrder}
            style={{
              marginBottom: "32px",
            }}
          >
            <h3>{group.question}</h3>

            <MergeTable columns={columns} data={tableData} rowKey="srvyAwrId" />
          </div>
        );
      })}
    </section>
  );
};

export default TextAnswerSection;
