import Link from "next/link";
import { LayoutDashboard, GraduationCap, Building2, Users } from "lucide-react";

export function Sidebar() {
  const menuItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Faculties", href: "/faculties", icon: Building2 },
    { name: "Departments", href: "/departments", icon: Building2 },
    { name: "Programs", href: "/programs", icon: LayoutDashboard },
    { name: "Students", href: "/students", icon: Users },
    { name: "Faculty", href: "/faculty", icon: Users },
    { name: "My Profile", href: "/portal/profile", icon: Users },
    { name: "Course Registration", href: "/portal/enrollment", icon: GraduationCap },
    { name: "My Schedule", href: "/portal/schedule", icon: LayoutDashboard },
    { name: "My Faculty Profile", href: "/portal/staff-profile", icon: Users },
    { name: "Courses", href: "/courses", icon: GraduationCap },
    { name: "Admissions", href: "/admissions/admin", icon: LayoutDashboard },
    { name: "Apply Now", href: "/admissions/apply", icon: GraduationCap },
  ];

  return (
    <aside className="sidebar">
      <h2>University ERP</h2>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link key={item.name} href={item.href}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <item.icon size={18} />
              {item.name}
            </div>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
