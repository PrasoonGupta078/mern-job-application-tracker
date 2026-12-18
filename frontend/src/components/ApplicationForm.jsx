
import { X } from 'lucide-react';

const statuses = ['Applied', 'Interview', 'Offer', 'Rejected'];

function ApplicationForm({
    form,
    setForm,
    editingId,
    submitting,
    formError,
    setFormError,
    onSubmit,
    onClose
}) {
    return (
        <div className="modal-overlay">
            <div
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="application-form-title"
            >
                <div className="modal-header">
                    <h2 id="application-form-title">
                        {editingId ? 'Edit Application' : 'Add Application'}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        aria-label="Close form"
                    >
                        <X size={21} />
                    </button>
                </div>

                {formError && (
                    <div className="error-message" role="alert">
                        {formError}
                    </div>
                )}

                <form onSubmit={onSubmit}>
                    <label htmlFor="company">Company Name</label>
                    <input
                        id="company"
                        required
                        maxLength={100}
                        value={form.company}
                        onChange={e => {
                            setForm({ ...form, company: e.target.value });
                            setFormError('');
                        }}
                        placeholder="e.g. Google"
                    />

                    <label htmlFor="role">Job Role</label>
                    <input
                        id="role"
                        required
                        maxLength={100}
                        value={form.role}
                        onChange={e => {
                            setForm({ ...form, role: e.target.value });
                            setFormError('');
                        }}
                        placeholder="e.g. Java Backend Developer"
                    />

                    <label htmlFor="status">Application Status</label>
                    <select
                        id="status"
                        value={form.status}
                        onChange={e =>
                            setForm({ ...form, status: e.target.value })
                        }
                    >
                        {statuses.map(status => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>

                    <label htmlFor="notes">Notes</label>
                    <textarea
                        id="notes"
                        maxLength={1000}
                        value={form.notes}
                        onChange={e =>
                            setForm({ ...form, notes: e.target.value })
                        }
                        placeholder="Add notes..."
                    />

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="secondary-btn"
                            onClick={onClose}
                            disabled={submitting}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-btn"
                            disabled={submitting}
                        >
                            {submitting
                                ? 'Saving...'
                                : editingId
                                    ? 'Save Changes'
                                    : 'Add Application'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ApplicationForm;
