import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { ArrowLeft, CheckCircle2, Circle, User } from 'lucide-react';

const TaskDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: todo, loading, error } = useFetch(`https://dummyjson.com/todos/${id}`);

    if (error) return <div className="loader">Error: {error}</div>;

    return (
        <div className="container">
            <button
                className="btn-filter"
                onClick={() => navigate('/dashboard')}
                style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
                <ArrowLeft size={18} /> Back to Dashboard
            </button>

            {loading ? (
                <div className="loader">
                    <div className="spinner"></div>
                </div>
            ) : (
                <div className="card" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
                    <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>
                        Task Information
                    </h1>

                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        <div>
                            <label style={{ color: 'var(--text-muted)', fontSize: '0.875rem', display: 'block', marginBottom: '0.5rem' }}>
                                PROJECT DESCRIPTION
                            </label>
                            <p style={{ fontSize: '1.25rem', fontWeight: '500' }}>{todo.todo}</p>
                        </div>

                        <div style={{ display: 'flex', gap: '3rem' }}>
                            <div>
                                <label style={{ color: 'var(--text-muted)', fontSize: '0.875rem', display: 'block', marginBottom: '0.5rem' }}>
                                    CURRENT STATUS
                                </label>
                                <span className={`status-badge status-${todo.completed}`}>
                                    {todo.completed ? (
                                        <><CheckCircle2 size={14} style={{ marginRight: '6px' }} /> Completed</>
                                    ) : (
                                        <><Circle size={14} style={{ marginRight: '6px' }} /> In Progress</>
                                    )}
                                </span>
                            </div>

                            <div>
                                <label style={{ color: 'var(--text-muted)', fontSize: '0.875rem', display: 'block', marginBottom: '0.5rem' }}>
                                    ASSIGNED USER
                                </label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <User size={16} color="var(--primary)" />
                                    <span>User #{todo.userId}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskDetails;
