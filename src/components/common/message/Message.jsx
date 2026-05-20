import styles from "./Message.module.css";
const Message = ({ message, color, ...props }) => {
  // console.log(color);
  const textcolor = {
    color: color,
    backgroundColor: props.backgroundColor,
  };
  return (
    <>
      <div className={styles.message} style={textcolor}>
        {message}
      </div>
    </>
  );
};
export default Message;
