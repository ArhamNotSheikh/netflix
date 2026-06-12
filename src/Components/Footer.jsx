import "../Css/footer.css";

const footerLinks = [
  {
    title: "FAQ",
    links: ["Investor Relations", "Privacy", "Speed Test"],
  },
  {
    title: "Help Centre",
    links: ["Jobs", "Cookie Preferences", "Legal Notices"],
  },
  {
    title: "Account",
    links: ["Ways to Watch", "Corporate Information", "Only on Netflix"],
  },
  {
    title: "Media Centre",
    links: ["Terms of Use", "Contact Us"],
  },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <a href="#" className="footer__contact">
          Questions? Contact us.
        </a>
        <div className="footer__grid">
          {footerLinks.map((col) => (
            <div key={col.title} className="footer__column">
              {col.links.map((link) => (
                <a key={link} href="#" className="footer__link">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
        <button type="button" className="footer__service-code">
          Service Code
        </button>
        <p className="footer__copy">&copy; 1997-2026 Netflix, Inc.</p>
      </div>
    </footer>
  );
}

export default Footer;
