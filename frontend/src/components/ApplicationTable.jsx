
import {
    BriefcaseBusiness,
    Pencil,
    Trash2
} from 'lucide-react';

function ApplicationTable({
    applications,
    loading,
    search,
    statusFilter,
    onEdit,
    onDelete
}) {
    if (loading) {
        return <div className="empty-state">Loading applications...</div>;
    }

    if (applications.length === 0) {
        return (
            <div className="empty-state">
                <BriefcaseBusiness size={38} />
                <h3>No applications found</h3>
                <p>
                    {search || statusFilter !== 'All'
                        ? 'Try changing your search or filter.'
                        : 'Add your first job application to get started.'}
                </p>
            </div>
        );
    }

    return (
        <div className="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>COMPANY & ROLE</th>
                        <th>STATUS</th>
                        <th>DATE ADDED</th>
                        <th>ACTIONS</th>
                    </tr>
                </thead>

                <tbody>
                    {applications.map(application => (
                        <tr key={application._id}>
                            <td>
                                <strong>{application.company}</strong>
                                <small>{application.role}</small>
                            </td>

                            <td>
                                <span
                                    className={`status-badge ${application.status.toLowerCase()}`}
                                >
                                    {application.status}
                                </span>
                            </td>

                            <td>
                                {new Date(
                                    application.createdAt || application.date
                                ).toLocaleDateString()}
                            </td>

                            <td>
                                <div className="actions">
                                    <button
                                        type="button"
                                        onClick={() => onEdit(application)}
                                        title="Edit"
                                        aria-label={`Edit ${application.company}`}
                                    >
                                        <Pencil size={17} />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => onDelete(application._id)}
                                        title="Delete"
                                        aria-label={`Delete ${application.company}`}
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ApplicationTable;
