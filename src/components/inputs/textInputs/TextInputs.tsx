import type { ComponentProps } from "react";
import styles from "./TextInputs.module.css";
/**
 * {
    name: string;
    value: string;
    onChange:  (event: React.ChangeEvent<HTMLInputElement>) => void;
     required: boolean;
  };
 */
type TextInputProps = {
  label: string;
  inputProps: ComponentProps<"input">
};

const TextInputs = ({ label, inputProps }: TextInputProps) => {



  return (
    <div className={styles.mb4}>
      <label htmlFor={inputProps.name} className={styles.label}>
        {label}:
        <input
       {...inputProps}
        />
      </label>
    </div>
  );
};

export default TextInputs;
