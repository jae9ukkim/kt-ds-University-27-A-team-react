import styles from "./Select.module.css";

const Select = ({ options, ...props }) => {
  return (
    <>
      <select className={styles.select} name="" id="">
        {options.map((option) => (
          <option
            className={styles.option}
            key={option.value}
            value={option.value}
          >
            {option.value}
          </option>
        ))}
      </select>
    </>
  );
};
export default Select;
