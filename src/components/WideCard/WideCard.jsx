import styles from './WideCard.module.css';

const WideCard = ({
  title,
  role,
  description,
  desktopImg,
  mobileImg,
  tags,
  desktopScrollDuration = "2s",
  mobileScrollDuration = "2.5s"
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.left}>
        <div className={styles.tags}>
            {tags.map((tag, index) => (
              <span key={index} className={styles.tag}>
                {index > 0 && <span className={styles.dot}>●</span>}
                {tag}
              </span>
            ))}
        </div>
        <div className={styles.info}>
          <h2 className={styles.title}>{title}</h2>
          <div className={styles.roleLabel}>Role: {role}</div>
          <p className={styles.description}>{description}</p>
        </div>
      </div>

      <div className={styles.right}>
        <img
            src={desktopImg}
            alt="Desktop Preview"
            className={styles.desktopImage}
            style={{ transitionDuration: desktopScrollDuration }}
        />
        <img
            src={mobileImg}
            alt="Mobile Preview"
            className={styles.mobileImage}
            style={{ transitionDuration: mobileScrollDuration }}
        />
      </div>
    </div>
  );
};

export default WideCard;
