export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Your Motors. All rights reserved.</p>
        <p>Prices exclude taxes and registration fees. Images are for illustration only.</p>
      </div>
    </footer>
  );
}
