'use client';
import Image from 'next/image';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <Image src="/images/logo.png" alt="Paripakv Foundation" width={52} height={52} className={styles.logo} />
          <div>
            <div className={styles.name}>Paripakv Foundation</div>
            <div className={styles.tagline}>Empowering Education. Transforming Lives.</div>
          </div>
        </div>

        <div className={styles.links}>
          {[
            { label: 'About', href: '#about' },
            { label: 'Founders', href: '#founders' },
            { label: 'निर्मला Bright Scholar', href: '#nirmala' },
            { label: 'समझ', href: '#samajh' },
            { label: 'Get Involved', href: '#get-involved' },
            { label: 'Contact', href: '#contact' },
          ].map((l) => (
            <a key={l.href} href={l.href} className={styles.link}>
              {l.label}
            </a>
          ))}
        </div>

        <div className={styles.right}>
          <a href="mailto:paripakvfoundation@gmail.com" className={styles.emailLink}>
            paripakvfoundation@gmail.com
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>&copy; {new Date().getFullYear()} Paripakv Foundation. All rights reserved.</span>
      </div>
    </footer>
  );
}
