
import {
    BriefcaseBusiness,
    Clock,
    CheckCircle2,
    XCircle
} from 'lucide-react';

function StatsCards({ applications }) {
    const stats = [
        {
            label: 'Total Applications',
            value: applications.length,
            icon: BriefcaseBusiness
        },
        {
            label: 'Interviews',
            value: applications.filter(a => a.status === 'Interview').length,
            icon: Clock
        },
        {
            label: 'Offers',
            value: applications.filter(a => a.status === 'Offer').length,
            icon: CheckCircle2
        },
        {
            label: 'Rejected',
            value: applications.filter(a => a.status === 'Rejected').length,
            icon: XCircle
        }
    ];

    return (
        <section className="stats-grid">
            {stats.map(({ label, value, icon: Icon }) => (
                <div className="stat-card" key={label}>
                    <div className="stat-top">
                        <span>{label}</span>
                        <Icon size={20} />
                    </div>
                    <h2>{value}</h2>
                </div>
            ))}
        </section>
    );
}

export default StatsCards;
