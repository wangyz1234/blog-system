import React from 'react';
import { Link } from 'react-router-dom';

const Layout = ({ children }) => {
  return (
    <div style={styles.container}>
      {/* 导航栏 */}
      <header style={styles.header}>
        <nav style={styles.nav}>
          <Link to="/" style={styles.logo}>
            SSR 博客系统
          </Link>
          <div style={styles.navLinks}>
            <Link to="/articles" style={styles.link}>
              文章列表页
            </Link>
          </div>
        </nav>
      </header>

      {/* 主要内容区域 */}
      <main style={styles.main}>
        {children}
      </main>

    </div>
  );
};

// 样式对象
const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column'
  },
  header: {
    backgroundColor: '#2c3e50',
    color: '#fff',
    padding: '1rem 0',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  nav: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#fff',
    textDecoration: 'none'
  },
  navLinks: {
    display: 'flex',
    gap: '2rem'
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1rem',
    transition: 'opacity 0.3s'
  },
  main: {
    flex: 1,
    maxWidth: '1200px',
    width: '100%',
    margin: '0 auto',
    padding: '2rem'
  },
  footer: {
    backgroundColor: '#34495e',
    color: '#fff',
    textAlign: 'center',
    padding: '1.5rem 0',
    marginTop: 'auto'
  },
  footerText: {
    margin: 0,
    fontSize: '0.9rem'
  }
};

export default Layout;