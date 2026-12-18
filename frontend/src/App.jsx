
import { useEffect, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';

import API from './services/api';
import Sidebar from './components/Sidebar';
import StatsCards from './components/StatsCards';
import ApplicationTable from './components/ApplicationTable';
import ApplicationForm from './components/ApplicationForm';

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
                await API.put(
                    `/applications/${editingId}`,
                    applicationData
                );
            } else {
                await API.post('/applications', applicationData);
            }

            resetForm();
            await fetchApplications();
        } catch (err) {
            setFormError(
                getErrorMessage(
                    err,
                    'Unable to save application. Please try again.'
                )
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
                getErrorMessage(
                    err,
                    'Unable to delete application. Please try again.'
                )
            );
        }
    };

    const filteredApplications = applications.filter((application) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            application.company.toLowerCase().includes(searchText) ||
            application.role.toLowerCase().includes(searchText);

        const matchesStatus =
            statusFilter === 'All' ||
            application.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="app-shell">
            <Sidebar />

            <main className="main-content">
                <header className="topbar">
                    <div>
                        <span className="breadcrumb">
                            Workspace / Dashboard
                        </span>

                        <h1>Job Applications</h1>
                        <p>Keep track of your career opportunities.</p>
                    </div>

                    <button
                        className="primary-btn"
                        onClick={openAddForm}
                    >
                        <Plus size={18} />
                        Add Application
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

                <StatsCards applications={applications} />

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

                    <ApplicationTable
                        applications={filteredApplications}
                        loading={loading}
                        search={search}
                        statusFilter={statusFilter}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                </section>

                {showForm && (
                    <ApplicationForm
                        form={form}
                        setForm={setForm}
                        editingId={editingId}
                        submitting={submitting}
                        formError={formError}
                        setFormError={setFormError}
                        onSubmit={handleSubmit}
                        onClose={resetForm}
                    />
                )}
            </main>
        </div>
    );
}

export default App;
