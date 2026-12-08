import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api/api';
import ErrorMessage from '../components/ErrorMessage';

const STATUSES = ['To Do', 'In Progress', 'Done'];

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'To Do',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [projectData, taskData] = await Promise.all([
          api(`/api/projects/${id}`),
          api(`/api/projects/${id}/tasks`),
        ]);
        setProject(projectData);
        setTasks(taskData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const task = await api(`/api/projects/${id}/tasks`, {
        method: 'POST',
        body: form,
      });
      setTasks([...tasks, task]);
      setForm({ title: '', description: '', status: 'To Do' });
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatusChange = async (task, status) => {
    try {
      const updated = await api(`/api/projects/${id}/tasks/${task._id}`, {
        method: 'PUT',
        body: { title: task.title, description: task.description, status },
      });
      setTasks(tasks.map((t) => (t._id === task._id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await api(`/api/projects/${id}/tasks/${taskId}`, { method: 'DELETE' });
      setTasks(tasks.filter((t) => t._id !== taskId));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p className="center">Loading...</p>;
  if (!project)
    return (
      <div className="container">
        <ErrorMessage message={error} />
        <Link to="/">Back</Link>
      </div>
    );

  return (
    <div className="container">
      <Link to="/" className="back-link">
        ← Back to dashboard
      </Link>
      <div className="project-header">
        <h1>{project.name}</h1>
        <p>{project.description}</p>
      </div>

      <ErrorMessage message={error} />

      <form className="card form task-form" onSubmit={handleAddTask}>
        <input
          placeholder="Task title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button>Add task</button>
      </form>

      <div className="grid task-board">
        {STATUSES.map((status) => (
          <div key={status}>
            <h3>{status}</h3>
            {tasks
              .filter((t) => t.status === status)
              .map((task) => (
                <div className="card" key={task._id}>
                  <strong>{task.title}</strong>
                  <p>{task.description}</p>
                  <select
                    value={task.status}
                    onChange={(e) => handleStatusChange(task, e.target.value)}>
                    {STATUSES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                  <button
                    className="danger"
                    onClick={() => handleDeleteTask(task._id)}>
                    Delete
                  </button>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}
