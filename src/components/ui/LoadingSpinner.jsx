import styles from './LoadingSpinner.module.css';
import UI_STRINGS from '../../constants/uiStrings.js';

export const LoadingSpinner = ({ text, overlay = false }) => {
  const content = (
    <div className={styles.spinnerContainer}>
      <div className={styles.spinner}></div>
      {text && <div className={styles.spinnerText}>{text}</div>}
    </div>
  );
  
  if (overlay) {
    return <div className={styles.overlay}>{content}</div>;
  }
  
  return content;
};

export default LoadingSpinner;
