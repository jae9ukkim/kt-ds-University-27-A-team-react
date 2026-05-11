export const MemberLayout = ({ children }) => {
  return (
    <div>
      <header>
        <h2>고객센터</h2>
      </header>
      <main>{children}</main>
    </div>
  );
};
