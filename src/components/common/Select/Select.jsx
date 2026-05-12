import styles from "./Select.module.css";

const Select = ({ options, ...props }) => {
  return (
    <>
      <select className={styles.select} name="" id="">
        {options.length > 0 ? (
          options.map((option) => (
            <option
              className={styles.option}
              key={option.value}
              value={option.value}
            >
              {option.value}
            </option>
          ))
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
