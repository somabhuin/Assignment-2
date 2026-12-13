import { GraduationCap, Users } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        <GraduationCap size={30} />
        <span>Campus<span className="logo-highlight">Connect</span></span>
      </div>

      <div className="header-info">
        <Users size={18} />
        <span>Student Portal</span>
      </div>
    </header>
  );
}

export default Header;