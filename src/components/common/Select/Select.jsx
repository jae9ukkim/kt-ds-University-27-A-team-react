import styles from "./Select.module.css";

const Select = ({ options, variant = "primary", ...props }) => {
  return (
    <>
      <select className={styles[variant]} name="" id="" {...props}>
        {options.length > 0 ? (
          options.map((option) => {
            const getName =
              option.name && option.name.trim() !== ""
                ? option.name
                : option.value;
            return (
              <option
                className={styles.option}
                key={option.value}
                value={option.value}
              >
                {getName}
              </option>
            );
          })
        ) : (
          <option className={styles.option} value="">
            데이터없음
          </option>
        )}
      </select>
    </>
  );
};
export default Select;
