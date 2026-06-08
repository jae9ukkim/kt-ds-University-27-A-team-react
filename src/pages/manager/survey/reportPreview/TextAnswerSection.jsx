import Table from "@common/table/Table";
import { useMemo } from "react";

const TextAnswerSection = ({ data }) => {
  const groups = useMemo(() => {
    if (!data) return [];

    const grouped = data.reduce((acc, cur) => {
      const key = `${cur.displayOrder}_${cur.question}`;

      if (!acc[key]) {
        acc[key] = {
          displayOrder: cur.displayOrder,
          question: cur.question,
          answers: [],
        };
      }

      acc[key].answers.push(cur);

      return acc;
    }, {});

    return Object.values(grouped).sort(
      (a, b) => a.displayOrder - b.displayOrder,
    );
  }, [data]);

  return (
    <section>
      {groups.map((group) => {
        const columns = [
          {
            header: "차수",
            key: "lvl",
            align: "center",
            render: (item) => `${item.lvl}차`,
          },
          {
            header: "응답내용",
            key: "answerText",
          },
        ];

        return (
          <div
            key={group.displayOrder}
            style={{
              marginBottom: "32px",
            }}
          >
            <h3>{group.question}</h3>

            <Table columns={columns} data={group.answers} rowKey="answerText" />
          </div>
        );
      })}
    </section>
  );
};

export default TextAnswerSection;
