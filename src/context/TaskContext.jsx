import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
    const [tasks, setTasksState] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [total, setTotal] = useState(0);

    const setTasks = useCallback((newData, count) => {
        setTasksState(newData);
        setTotal(count);
    }, []);

    const value = useMemo(() => ({
        tasks,
        setTasks,
        loading,
        setLoading,
        error,
        setError,
        total
    }), [tasks, setTasks, loading, error, total]);

    return (
        <TaskContext.Provider value={value}>
            {children}
        </TaskContext.Provider>
    );
};

export const useTaskContext = () => {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error('useTaskContext must be used within a TaskProvider');
    }
    return context;
};
