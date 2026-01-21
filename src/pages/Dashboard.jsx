import React, { useMemo, useState } from 'react';
import { List } from 'react-window';
import { useTasks } from '../hooks/useTasks';
import { useNavigate } from 'react-router-dom';
import { Eye, CheckCircle2, Circle, ListFilter } from 'lucide-react';

const Dashboard = () => {
    const [skip, setSkip] = useState(0);
    const limit = 200;

    const { tasks, loading, error, total } = useTasks(limit, skip);
    const [filter, setFilter] = useState('all');
    const navigate = useNavigate();

    const filteredTasks = useMemo(() => {
        if (filter === 'completed') return tasks.filter(t => t.completed);
        if (filter === 'pending') return tasks.filter(t => !t.completed);
        return tasks;
    }, [tasks, filter]);

    // Row component for react-window v2
    // It receives 'index' and 'style' props
    const TaskRow = ({ index, style }) => {
        const task = filteredTasks[index];
        if (!task) return null;

        return (
            <div className="virtual-row-container" style={style}>
                <div className="virtual-cell" style={{ color: 'var(--text-muted)' }}>
                    {index + 1}
                </div>
                <div className="virtual-cell" title={task.todo}>
                    {task.todo}
                </div>
                <div className="virtual-cell">
                    <span className={`status-badge status-${task.completed}`}>
                        {task.completed ? (
                            <><CheckCircle2 size={12} style={{ marginRight: '6px' }} /> Done</>
                        ) : (
                            <><Circle size={12} style={{ marginRight: '6px' }} /> Pending</>
                        )}
                    </span>
                </div>
                <div className="virtual-cell">
                    <button
                        className="btn-primary"
                        style={{ padding: '0.4rem 0.8rem', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}
                        onClick={() => navigate(`/task/${task.id}`)}
                    >
                        <Eye size={14} /> Details
                    </button>
                </div>
            </div>
        );
    };

    if (error) return <div className="loader">Error: {error}</div>;

    return (
        <div className="container" style={{ display: 'flex', flexDirection: 'column', height: '90vh' }}>
            <div className="screen-header" style={{ flexShrink: 0 }}>
                <div>
                    <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Pro Dashboard</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Virtualized with Global State (200 items)</p>
                </div>

                <div className="filter-group" style={{ margin: 0 }}>
                    <button
                        className={`btn-filter ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All
                    </button>
                    <button
                        className={`btn-filter ${filter === 'completed' ? 'active' : ''}`}
                        onClick={() => setFilter('completed')}
                    >
                        Completed
                    </button>
                    <button
                        className={`btn-filter ${filter === 'pending' ? 'active' : ''}`}
                        onClick={() => setFilter('pending')}
                    >
                        Pending
                    </button>
                </div>
            </div>

            <div className="table-container" style={{ flexGrow: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <div className="virtual-table-header" style={{ flexShrink: 0 }}>
                    <div>#</div>
                    <div>Task Description</div>
                    <div>Status</div>
                    <div>Actions</div>
                </div>

                {loading ? (
                    <div className="loader" style={{ flexGrow: 1 }}>
                        <div className="spinner"></div>
                    </div>
                ) : (
                    <div style={{ flexGrow: 1, overflow: 'hidden' }}>
                        {/* 
                            Note for react-window v2: 
                            It requires rowComponent, rowCount, rowHeight, and rowProps.
                        */}
                        {filteredTasks.length > 0 && (
                            <List
                                rowCount={filteredTasks.length}
                                rowHeight={60}
                                rowComponent={TaskRow}
                                rowProps={{}}
                                style={{ height: '500px', width: '100%' }}
                            />
                        )}
                    </div>
                )}

                <div className="pagination-footer" style={{
                    padding: '1rem var(--space-md)',
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexShrink: 0,
                    background: 'rgba(255, 255, 255, 0.02)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                        <ListFilter size={16} />
                        Showing {filteredTasks.length} tasks (Virtualized)
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--primary)' }}>
                        Source: <strong>Context Global Store</strong>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
