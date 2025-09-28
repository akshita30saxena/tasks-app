import { useEffect, useState } from 'react';
import TaskList from '../components/TaskList';
import TaskFilter from '../components/TaskFilter';
import { getTasks, deleteTask } from '../api';
import { Link, useLocation } from 'react-router-dom';

const HomePage = () => {
    const location = useLocation();
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState('');

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(status ? res.filter(t => t.status === status) : res);
  };

  useEffect(() => {
    fetchTasks();
  }, [status,location.state?.refresh]);

  const handleDelete = async id => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(id);
      fetchTasks();
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-view">
        <h1>Task Manager</h1>
        <div>
            <TaskFilter status={status} setStatus={setStatus} />
            <Link to="/tasks/new" className="btn btn-success">
            + Add Task
            </Link>
        </div>
      </div>

      

      <TaskList tasks={tasks} onDelete={handleDelete} />
    </div>
  );
};

export default HomePage;
