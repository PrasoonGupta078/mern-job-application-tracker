
import { BriefcaseBusiness, LayoutDashboard } from 'lucide-react';

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon">
                    <BriefcaseBusiness size={22} />
                </div>
                <span>CareerTrack</span>
            </div>

            <div className="nav-label">WORKSPACE</div>

            <div className="nav-item active">
                <LayoutDashboard size={19} />
                Dashboard
            </div>

            <div className="sidebar-bottom">
                <div className="profile-avatar">PG</div>
                <div>
                    <strong>My Workspace</strong>
                    <small>Job Seeker</small>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
