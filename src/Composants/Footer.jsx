function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <p className="footer-text">
            © {currentYear} : TechEdu Learning Center.
          </p>
          <p className="footer-subtitle">
           
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
