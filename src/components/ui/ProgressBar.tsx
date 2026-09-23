import styles from './ProgressBar.module.css';

type ProgressBarProps = {
  label: string;
  meta: string;
  percent: number;
};

export function ProgressBar({ label, meta, percent }: ProgressBarProps) {
  return (
    <div className={styles.row}>
      <div className={styles.labels}>
        <span className="t-label-m">{label}</span>
        <span className="t-body-s">{meta}</span>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}