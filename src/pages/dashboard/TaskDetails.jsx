import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useState, useContext } from "react";
import { AuthContext } from "../../providers/AuthProvider";
import { Calendar, DollarSign, Users, CheckCircle, AlertCircle, Clock, Upload } from "lucide-react";
import toast from "react-hot-toast";

const TaskDetails = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [axiosSecure] = useAxiosSecure();
    const navigate = useNavigate();
    const [submissionDetails, setSubmissionDetails] = useState("");

    const { data: task, isLoading } = useQuery({
        queryKey: ['task', id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/tasks/${id}`);
            return res.data;
        }
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        const submissionData = {
            task_id: task._id,
            task_title: task.task_title,
            payable_amount: task.payable_amount,
            worker_email: user.email,
            worker_name: user.displayName,
            buyer_email: task.buyer_email,
            buyer_name: task.buyer_name,
            submission_details: submissionDetails,
            current_date: new Date(),
            status: 'pending'
        };

        try {
            const res = await axiosSecure.post('/submissions', submissionData);
            if (res.data.insertedId) {
                toast.success("Submission received! Wait for buyer approval.");
                navigate('/dashboard/submissions');
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to submit work.");
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <span className="loading loading-spinner loading-lg text-indigo-600"></span>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            {/* Header / Hero */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-slate-900 text-white">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent z-10"></div>
                <img src={task.task_image_url} alt={task.task_title} className="absolute inset-0 w-full h-full object-cover opacity-50" />

                <div className="relative z-20 p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
                    <div className="space-y-4 max-w-2xl">
                        <div className="badge badge-accent badge-lg font-bold">Task Details</div>
                        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">{task.task_title}</h1>
                        <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-300">
                            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                                <Users size={16} className="text-accent" /> {task.required_workers} Openings
                            </span>
                            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                                <Calendar size={16} className="text-accent" /> Due: {new Date(task.completion_date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                                <Clock size={16} className="text-accent" /> Created: {new Date(task.created_at).toLocaleDateString()}
                            </span>
                        </div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center min-w-[150px]">
                        <p className="text-slate-300 text-sm font-medium uppercase tracking-wider mb-1">Payable Amount</p>
                        <div className="text-4xl font-extrabold text-accent flex items-center justify-center">
                            <DollarSign size={28} /> {task.payable_amount}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Details */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="card bg-base-100 shadow-xl border border-base-200">
                        <div className="card-body p-8">
                            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4 text-slate-800">
                                <CheckCircle className="text-indigo-600" /> What needed to be done?
                            </h2>
                            <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-wrap">
                                {task.task_detail}
                            </p>

                            <div className="divider my-8"></div>

                            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4 text-slate-800">
                                <AlertCircle className="text-indigo-600" /> Required Proof
                            </h2>
                            <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 text-indigo-900 whitespace-pre-wrap">
                                {task.submission_info}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Submission Form */}
                <div className="lg:col-span-1">
                    <div className="card bg-base-100 shadow-xl border border-base-200 sticky top-24">
                        <div className="card-body">
                            <h2 className="card-title text-xl mb-4 text-slate-800">Submit Your Work</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-medium text-slate-600">Submission Details</span>
                                    </label>
                                    <textarea
                                        className="textarea textarea-bordered h-40 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-base"
                                        placeholder="Type your proof here (e.g. Google Drive link, username used, etc.)"
                                        value={submissionDetails}
                                        onChange={(e) => setSubmissionDetails(e.target.value)}
                                        required
                                    ></textarea>
                                </div>

                                <button className="btn btn-primary w-full bg-indigo-600 hover:bg-indigo-700 text-white border-0 text-lg shadow-lg hover:shadow-indigo-500/30">
                                    <Upload size={18} /> Submit Work
                                </button>
                                <p className="text-xs text-center text-slate-400 mt-2">
                                    By submitting, you agree to the task terms.
                                </p>
                            </form>
                        </div>
                    </div>

                    <div className="mt-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <h4 className="font-bold text-slate-800 mb-2">Buyer Info</h4>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                                {task.buyer_name?.charAt(0) || 'B'}
                            </div>
                            <div>
                                <p className="font-medium text-slate-700">{task.buyer_name}</p>
                                <p className="text-xs text-slate-500">{task.buyer_email}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskDetails;
