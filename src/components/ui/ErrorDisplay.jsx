import styles from './ErrorDisplay.module.css';
import UI_STRINGS from '../../constants/uiStrings.js';

export const ErrorDisplay = ({ 
  message, 
  onRetry, 
  onSkip, 
  overlay = false 
}) => {
  const content = (
    <div className={styles.errorContainer}>
      <svg 
        className={styles.errorIcon} 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
        />
      </svg>
      
      <div className={styles.errorTitle}>{UI_STRINGS.ERROR_GENERIC}</div>
      <div className={styles.errorMessage}>{message || UI_STRINGS.ERROR_STREAM_PLAYBACK}</div>
      
      <div className={styles.errorActions}>
        {onRetry && (
          <button 
            className={`${styles.errorButton} ${styles.primaryButton}`}
            onClick={onRetry}
          >
            {UI_STRINGS.RETRY}
          </button>
        )}
        {onSkip && (
          <button 
            className={`${styles.errorButton} ${styles.secondaryButton}`}
            onClick={onSkip}
          >
            {UI_STRINGS.SKIP_TO_NEXT}
          </button>
        )}
      </div>
    </div>
  );
  
  if (overlay) {
    return <div className={styles.overlay}>{content}</div>;
  }
  
  return content;
};

export default ErrorDisplay;
