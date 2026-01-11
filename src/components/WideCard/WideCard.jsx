import styles from './WideCard.module.css';

const WideCard = ({
  title,
  role,
  description,
  desktopImg,
  mobileImg,
  mobileImages, // Array of 3 image URLs (or nested arrays for stacks)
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
        {mobileImages ? (
            <div className={styles.scrollGrid}>
                {mobileImages.map((column, colIndex) => {
                    const images = Array.isArray(column) ? column : [column];
                    return (
                        <div key={colIndex} className={styles.scrollColumn}>
                            <div className={styles.slideTrack}>
                                {images.map((src, imgIndex) => (
                                    <img key={imgIndex} src={src} className={styles.scrollImage} alt="" />
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        ) : (
            <>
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
            </>
        )}
      </div>
    </div>
  );
};

export default WideCard;
