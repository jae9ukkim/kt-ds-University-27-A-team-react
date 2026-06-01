import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import AddManager from "../pages/manager/regist/AddManager";

const IsSuperManager = () => {
  const [loading, setLoading] = useState(true);
  const [exists, setExists] = useState(null);

  useEffect(() => {
    const checkSuperManager = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/isSuperManager",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        if (!response.ok) {
          throw new Error("슈퍼관리자 존재 여부 확인 실패");
        }

        const data = await response.json();

        setExists(data);
        console.log("superManager존재확인:", data);
      } catch (error) {
        console.error("슈퍼관리자 존재 여부 확인 실패", error);

        setExists(true);
      } finally {
        setLoading(false);
      }
    };

    checkSuperManager();
  }, []);

  if (loading) {
    return <div>확인 중...</div>;
  }

  if (exists) {
    return <Navigate to="/login" replace />;
  }

  return <AddManager name="addSuperManager" />;
};

export default IsSuperManager;
