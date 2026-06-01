const NotFoundPage = () => {
  return (
    <div className="container">
      <div style={{ borderStyle: "solid", borderColor: "#AAA", maxWidth: 640, margin: "0 auto", padding: 24 }}>

        <h1 style={{ color: "#555" }}> 요청하신 페이지를 바르게 표시할 수 없습니다. </h1>
        <div> 서비스 이용에 불편을 드려 죄송합니다. 다음과 같은 경우 이 페이지가 표시됩니다</div>

        <div style={{ borderBottom: "solid", borderWidth: 1, }}> </div>
        <div>
          <p>1. 그냥</p>
          <p>2. 없는 페이지</p>
          <p>3. 잘못된 요청</p>
        </div>


      </div>
    </div>
  );
};
export default NotFoundPage;
