import { Link } from 'react-router-dom';

const TaskList = ({ tasks, onDelete }) => {
  if (!tasks.length) return <p className="text-center mt-4">No tasks found.</p>;

  return (
    <div className="row g-3">
      {tasks.map(task => (
        <div key={task._id} className="col-sm-12 col-md-6 col-lg-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">{task.title}</h5>
              <p className="card-text text-truncate">{task.description || 'No description'}</p>
              <p className="mb-1">
                <strong>Status: </strong>
                <span className={`badge ${
                  task.status === 'completed' ? 'bg-success' :
                  task.status === 'in-progress' ? 'bg-warning text-dark' :
                  'bg-secondary'
                }`}>
                  {task.status}
                </span>
              </p>
              <p className="mb-3">
                <strong>Due:</strong> {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'N/A'}
              </p>
              <div className="mt-auto d-flex justify-content-between">
                <Link to={`/tasks/${task._id}`} className="btn btn-primary btn-sm">
                  Edit
                </Link>
                <button
                  onClick={() => onDelete(task._id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
