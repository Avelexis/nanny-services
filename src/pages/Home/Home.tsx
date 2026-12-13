import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';

import heroImage from '../../assets/hero.webp';

import styles from './Home.module.css';

function Home() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.title}>
          Make Life Easier for the Whole Family:
          <span> Find Babysitters Online</span>
        </h1>

        <p className={styles.description}>
          Find the perfect nanny for your family and enjoy more time for
          yourself. Trusted professionals are ready to help you.
        </p>

        <Link to="/nannies" className={styles.getStartedButton}>
          Get started
          <ArrowUpRight size={20} />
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
            <Check size={24} />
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
