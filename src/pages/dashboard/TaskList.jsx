import { useState, useEffect } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import TaskCard from "../../components/TaskCard";
import { Filter, SlidersHorizontal } from "lucide-react";

const TaskList = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [axiosSecure] = useAxiosSecure();

    useEffect(() => {
        // Fetch all available tasks 
        // Note: Real endpoint likely needs to be /tasks/available or similar logic
        // For now using the buyer logic but we need a general public/worker read endpoint
        // Let's assume we need to add GET /tasks endpoint for workers

        // Temporary: fetching all tasks (need to add backend route)
        const fetchTasks = async () => {
            try {
                const res = await axiosSecure.get('/tasks');
                setTasks(res.data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        fetchTasks();
    }, [axiosSecure]);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Available Tasks</h1>
                    <p className="text-slate-500">Explore and start earning today</p>
                </div>

                <div className="flex items-center gap-3">
                    <button className="btn btn-sm bg-white border border-slate-200 text-slate-600 hover:border-indigo-200 hover:text-indigo-600 gap-2 normal-case font-medium rounded-lg h-10 px-4">
                        <Filter size={16} /> Filter
                    </button>
                    <button className="btn btn-sm bg-white border border-slate-200 text-slate-600 hover:border-indigo-200 hover:text-indigo-600 gap-2 normal-case font-medium rounded-lg h-10 px-4">
                        <SlidersHorizontal size={16} /> Sort
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                        <div key={i} className="bg-white rounded-3xl p-5 h-[340px] animate-pulse">
                            <div className="bg-slate-200 h-48 rounded-2xl mb-4 w-full"></div>
                            <div className="bg-slate-200 h-4 w-3/4 rounded mb-2"></div>
                            <div className="bg-slate-200 h-4 w-1/2 rounded mb-6"></div>
                            <div className="flex justify-between mt-auto">
                                <div className="bg-slate-200 h-8 w-8 rounded-full"></div>
                                <div className="bg-slate-200 h-8 w-24 rounded"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {tasks.map(task => (
                        <TaskCard key={task._id} task={task} />
                    ))}
                </div>
            )}

            {!loading && tasks.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                    <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-state-2130362-1800926.png" alt="No tasks" className="w-64 mx-auto opacity-50 mb-4 mix-blend-multiply" />
                    <h3 className="text-xl font-bold text-slate-800">No Tasks Available</h3>
                    <p className="text-slate-500 max-w-sm mx-auto mt-2">Check back later or try adjusting your filters to see more results.</p>
                </div>
            )}
        </div>
    );
};

export default TaskList;
