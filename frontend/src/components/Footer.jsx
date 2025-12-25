import React from "react";

function Footer() {
  return (
    <footer className="text-center py-4 bg-(--seven) text-black text-sm">
      © {new Date().getFullYear()} Hindustan College of Science & Technology
    </footer>
  );
}

export default Footer;
