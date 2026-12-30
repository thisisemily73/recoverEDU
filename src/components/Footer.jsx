function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>Footer text goes here.</p>
        <p className="footer__small">© {new Date().getFullYear()} recoverEDU</p>
      </div>
    </footer>
  )
}

export default Footer
