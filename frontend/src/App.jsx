
import { useEffect, useState } from 'react';
import {
  BriefcaseBusiness,
  Plus,
  Search,
  LayoutDashboard,
  Clock,
  CheckCircle2,
  XCircle,
  Pencil,
  Trash2,
  X
} from 'lucide-react';
import API from './services/api';
import './App.css';

const statuses = ['Applied', 'Interview', 'Offer', 'Rejected'];

function getErrorMessage(err, fallback) {
  const response = err.response?.data;

  if (response?.errors?.length) {
    return response.errors.map(item => item.msg).join('. ');
  }

  return response?.message || fallback;
}

function App() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [formError, setFormError] = useState('');

  const [form, setForm] = useState({
    company: '',
    role: '',
    status: 'Applied',
    notes: ''
  });

  const fetchApplications = async () => {
    try {
      const response = await API.get('/applications');
      setApplications(response.data);
      setError('');
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          'Could not load applications. Check your backend connection.'
        )
      );
    } finally {
      setLoading(false);
    }
  };

  // Load applications when the component first mounts.
  useEffect(() => {
    let ignore = false;

    const loadApplications = async () => {
      try {
        const response = await API.get('/applications');

        if (!ignore) {
          setApplications(response.data);
          setError('');
        }
      } catch (err) {
        if (!ignore) {
          setError(
            getErrorMessage(
              err,
              'Could not load applications. Check your backend connection.'
            )
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadApplications();

    return () => {
      ignore = true;
    };
  }, []);

  const resetForm = () => {
    setForm({
      company: '',
      role: '',
      status: 'Applied',
      notes: ''
    });

    setEditingId(null);
    setFormError('');
    setShowForm(false);
  };

  const openAddForm = () => {
    resetForm();
    setError('');
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    const company = form.company.trim();
    const role = form.role.trim();

    if (!company || !role) {
      setFormError('Company name and job role are required.');
      return;
    }

    if (!statuses.includes(form.status)) {
      setFormError('Please select a valid application status.');
      return;
    }

    const applicationData = {
      company,
      role,
      status: form.status,
      notes: form.notes.trim()
    };

    try {
      setSubmitting(true);
      setFormError('');
      setError('');

      if (editingId) {
        await API.put(`/applications/${editingId}`, applicationData);
      } else {
        await API.post('/applications', applicationData);
      }

      resetForm();
      await fetchApplications();
    } catch (err) {
      setFormError(
        getErrorMessage(err, 'Unable to save application. Please try again.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (application) => {
    setForm({
      company: application.company,
      role: application.role,
      status: application.status,
      notes: application.notes || ''
    });

    setEditingId(application._id);
    setFormError('');
    setError('');
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application?')) return;

    try {
      setError('');
      await API.delete(`/applications/${id}`);
      await fetchApplications();
    } catch (err) {
      setError(
        getErrorMessage(err, 'Unable to delete application. Please try again.')
      );
    }
  };

  const filteredApplications = applications.filter((application) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      application.company.toLowerCase().includes(searchText) ||
      application.role.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === 'All' || application.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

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
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <BriefcaseBusiness size={22} />
          </div>
          <span>CareerTrack</span>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <div className="nav-item active">
          <LayoutDashboard size={19} /> Dashboard
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">PG</div>
          <div>
            <strong>My Workspace</strong>
            <small>Job Seeker</small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / Dashboard</span>
            <h1>Job Applications</h1>
            <p>Keep track of your career opportunities.</p>
          </div>

          <button className="primary-btn" onClick={openAddForm}>
            <Plus size={18} /> Add Application
          </button>
        </header>

        {error && (
          <div className="error-message" role="alert">
            {error}
            <button
              type="button"
              onClick={() => setError('')}
              aria-label="Dismiss error"
            >
              <X size={16} />
            </button>
          </div>
        )}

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

        <section className="applications-section">
          <div className="section-heading">
            <div>
              <h2>All Applications</h2>
              <p>Manage and monitor your job search.</p>
            </div>
          </div>

          <div className="toolbar">
            <div className="search-box">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search company or role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="empty-state">Loading applications...</div>
          ) : filteredApplications.length === 0 ? (
            <div className="empty-state">
              <BriefcaseBusiness size={38} />
              <h3>No applications found</h3>
              <p>
                {search || statusFilter !== 'All'
                  ? 'Try changing your search or filter.'
                  : 'Add your first job application to get started.'}
              </p>
            </div>
          ) : (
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
                  {filteredApplications.map(application => (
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
                            onClick={() => handleEdit(application)}
                            title="Edit"
                            aria-label={`Edit ${application.company}`}
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(application._id)}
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
          )}
        </section>

        {showForm && (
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
                  onClick={resetForm}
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

              <form onSubmit={handleSubmit}>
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
                    onClick={resetForm}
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
        )}
      </main>
    </div>
  );
}

export default App;
