import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TaskForm = ({ onSubmit, onCancel, initialData = {} }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState(initialData);

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = e => {
        e.preventDefault();
        if (!formData.title.trim()) return alert('Title is required');
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '600px' }}>
        <div className="mb-3">
            <label htmlFor="title" className="form-label">
            Title <span className="text-danger">*</span>
            </label>
            <input
            type="text"
            id="title"
            name="title"
            className="form-control"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter task title"
            />
        </div>

        <div className="mb-3">
            <label htmlFor="description" className="form-label">
            Description
            </label>
            <textarea
            id="description"
            name="description"
            className="form-control"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            placeholder="Task details"
            />
        </div>

        <div className="mb-3">
            <label htmlFor="status" className="form-label">
            Status
            </label>
            <select
            id="status"
            name="status"
            className="form-select"
            value={formData.status}
            onChange={handleChange}
            >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            </select>
        </div>

        <div className="mb-4">
            <label htmlFor="dueDate" className="form-label">
            Due Date
            </label>
            <input
            type="date"
            id="dueDate"
            name="dueDate"
            className="form-control"
            value={formData.dueDate ? formData.dueDate.slice(0, 10) : ''}
            onChange={handleChange}
            />
        </div>

        <div className='flex-view'>
            <button type="submit" className="btn btn-primary w-100">
                Save Task
            </button>
            <button type="button" className="btn btn-secondary w-20" 
                    style={{marginLeft: 10}}
                    onClick={(e) => {
                        e.preventDefault();
                        onCancel();
                    }}>
                Cancel
            </button>
        </div>
        </form>
    );
};

export default TaskForm;
