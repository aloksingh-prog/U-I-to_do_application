import { useEffect, useRef } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { useFetch } from './useFetch';

/**
 * Custom hook to manage fetching tasks and syncing with TaskContext.
 * Uses a ref to prevent unnecessary state updates if data is identical.
 */
export const useTasks = (limit = 200, skip = 0) => {
    const { tasks, setTasks, setLoading, setError, total } = useTaskContext();
    const { data, loading, error } = useFetch(`https://dummyjson.com/todos?limit=${limit}&skip=${skip}`);
    const lastSyncUrl = useRef(null);

    useEffect(() => {
        // Only update context if loading/error state changed or new data arrived for this URL
        setLoading(loading);
        if (error) setError(error);

        const currentUrl = `limit=${limit}&skip=${skip}`;
        if (data?.todos && lastSyncUrl.current !== currentUrl) {
            setTasks(data.todos, data.total);
            lastSyncUrl.current = currentUrl;
        }
    }, [data, loading, error, limit, skip, setLoading, setError, setTasks]);

    return { tasks, loading, error, total };
};
