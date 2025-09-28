const TaskFilter = ({ status, setStatus }) => {
  const statuses = ['', 'pending', 'in-progress', 'completed'];

  return (
    <div className="btn-group" role="group" 
         style={{marginRight: 15}} aria-label="Filter tasks by status">
      {statuses.map(s => (
        <button
          key={s || 'all'}
          type="button"
          className={`btn btn-outline-primary ${status === s ? 'active' : ''}`}
          onClick={() => setStatus(s)}
        >
          {s ? s.charAt(0).toUpperCase() + s.slice(1) : 'All'}
        </button>
      ))}
    </div>
  );
};

export default TaskFilter;
