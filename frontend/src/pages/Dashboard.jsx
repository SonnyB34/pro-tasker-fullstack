import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/api';
import ErrorMessage from '../components/ErrorMessage';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setProjects(await api('/api/projects'));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const newProject = await api('/api/projects', {
        method: 'POST',
        body: form,
      });
      setProjects([newProject, ...projects]);
      setForm({ name: '', description: '' });
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project and all its tasks?')) return;
    try {
      await api(`/api/projects/${id}`, { method: 'DELETE' });
      setProjects(projects.filter((p) => p._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p className="center">Loading projects...</p>;

  return (
    <div className="container">
      <h1>My Projects</h1>
      <ErrorMessage message={error} />

      <form className="card form" onSubmit={handleCreate}>
        <input
          placeholder="Project name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button>Add project</button>
      </form>

      {projects.length === 0 && <p>No projects yet. Create your first one!</p>}

      <div className="grid">
        {projects.map((p) => (
          <div className="card" key={p._id}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <button>
              <Link to={`/projects/${p._id}`}>Open</Link>
            </button>
            <button className="danger" onClick={() => handleDelete(p._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
