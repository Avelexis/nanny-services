import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';

import heroImage from '../../assets/hero.webp';

import styles from './Home.module.css';

function Home() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.heroText}>
          <h1 className={styles.title}>Make Life Easier for the Family:</h1>
          <p className={styles.description}>
            Find Babysitters Online for All Occasions
          </p>
        </div>

        <Link to="/nannies" className={styles.getStartedButton}>
          Get started
          <ArrowUpRight className={styles.arrowIcon} />
        </Link>
      </div>

      <div className={styles.heroImageWrapper}>
        <img
          src={heroImage}
          alt="A caring nanny spending time with a child"
          className={styles.heroImage}
        />

        <div className={styles.infoBadge}>
          <div className={styles.badgeIcon}>
            <Check className={styles.badgeSvgIcon} />
          </div>

          <div className={styles.badgeContent}>
            <span className={styles.badgeDescription}>Experienced nannies</span>

            <span className={styles.badgeCount}>15,000</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
