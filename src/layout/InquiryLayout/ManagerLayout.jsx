import { Outlet, useMatches } from "react-router-dom";
import styles from "./Layout.module.css";

const ManagerLayout = () => {
  const matches = useMatches();
  console.log(matches);

  const matchedTitle = matches.filter((m) => m.handle?.title).at(-1)
    ?.handle?.title;

  const surveyType = matches.find((m) => m.params?.surveyType)?.params
    ?.surveyType;

  const surveyTypeMap = {
    satisfaction: "만족도",
    demand: "수요",
    "pre-post": "사전/사후",
  };

  const currentTitle =
    surveyType && matchedTitle
      ? `${surveyTypeMap[surveyType] || surveyType} ${matchedTitle}`
      : matchedTitle;

  return (
    <div className={styles.mainLayout}>
      <div className={styles.container}>
        {currentTitle && <h2 className={styles.pageTitle}>{currentTitle}</h2>}
        <Outlet />
      </div>
    </div>
  );
};

export default ManagerLayout;
