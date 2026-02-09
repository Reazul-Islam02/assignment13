import { useForm } from "react-hook-form";
import { Upload, Calendar, DollarSign, Users, Type, FileText } from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "../../providers/AuthProvider";
import { useNavigate } from "react-router-dom";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import toast from "react-hot-toast";

const AddTask = () => {
    const { user } = useContext(AuthContext);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [axiosSecure] = useAxiosSecure();

    const onSubmit = async (data) => {
        // Upload image to imgbb
        const imageFile = { image: data.task_image[0] };
        const formData = new FormData();
        formData.append('image', imageFile.image);

        try {
            // 1. Upload Image
            const imgRes = await fetch(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`, {
                method: 'POST',
                body: formData
            });
            const imgData = await imgRes.json();

            if (imgData.success) {
                // 2. Prepare Task Data
                const taskData = {
                    task_title: data.task_title,
                    task_detail: data.task_detail,
                    required_workers: parseInt(data.required_workers),
                    payable_amount: parseFloat(data.payable_amount),
                    completion_date: data.completion_date,
                    submission_info: data.submission_info,
                    task_image_url: imgData.data.url,
                    buyer_email: user.email,
                    buyer_name: user.displayName,
                    created_at: new Date()
                }

                // 3. Send to Backend
                const res = await axiosSecure.post('/tasks', taskData);
                if (res.data.insertedId) {
                    toast.success('Task added successfully!');
                    navigate('/dashboard/my-tasks');
                }
            }
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || "Failed to add task");
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-slate-800">Post New Task</h2>
                <p className="text-slate-500">Create a task for workers to complete</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Title */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-medium text-slate-700 flex items-center gap-2"><Type size={16} /> Task Title</span>
                        </label>
                        <input type="text" {...register("task_title", { required: true })} placeholder="e.g. Watch YouTube Video & Subscribe" className="input input-bordered w-full px-4 py-3 rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all" />
                        {errors.task_title && <span className="text-red-500 text-xs mt-1">Required</span>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Required Workers */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium text-slate-700 flex items-center gap-2"><Users size={16} /> Required Workers</span>
                            </label>
                            <input type="number" {...register("required_workers", { required: true, min: 1 })} placeholder="100" className="input input-bordered w-full px-4 py-3 rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all" />
                            {errors.required_workers && <span className="text-red-500 text-xs mt-1">Required</span>}
                        </div>

                        {/* Payable Amount */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium text-slate-700 flex items-center gap-2"><DollarSign size={16} /> Payable Amount (per worker)</span>
                            </label>
                            <input type="number" step="0.01" {...register("payable_amount", { required: true, min: 1 })} placeholder="5" className="input input-bordered w-full px-4 py-3 rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all" />
                            {errors.payable_amount && <span className="text-red-500 text-xs mt-1">Required</span>}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Completion Date */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium text-slate-700 flex items-center gap-2"><Calendar size={16} /> Completion Deadline</span>
                            </label>
                            <input type="date" {...register("completion_date", { required: true })} className="input input-bordered w-full px-4 py-3 rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all" />
                            {errors.completion_date && <span className="text-red-500 text-xs mt-1">Required</span>}
                        </div>

                        {/* Image Upload */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium text-slate-700 flex items-center gap-2"><Upload size={16} /> Task Image</span>
                            </label>
                            <input type="file" {...register("task_image", { required: true })} className="file-input file-input-bordered file-input-primary w-full rounded-xl border-slate-200" />
                            {errors.task_image && <span className="text-red-500 text-xs mt-1">Required</span>}
                        </div>
                    </div>

                    {/* Task Details */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-medium text-slate-700 flex items-center gap-2"><FileText size={16} /> Task Details</span>
                        </label>
                        <textarea {...register("task_detail", { required: true })} className="textarea textarea-bordered h-24 px-4 py-3 rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all" placeholder="Explain the task clearly..."></textarea>
                        {errors.task_detail && <span className="text-red-500 text-xs mt-1">Required</span>}
                    </div>

                    {/* Submission Info */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-medium text-slate-700 flex items-center gap-2"><FileText size={16} /> Submission Requirements</span>
                        </label>
                        <textarea {...register("submission_info", { required: true })} className="textarea textarea-bordered h-24 px-4 py-3 rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all" placeholder="What should the worker submit as proof? (e.g. screenshot, username)"></textarea>
                        {errors.submission_info && <span className="text-red-500 text-xs mt-1">Required</span>}
                    </div>

                    <div className="form-control mt-6">
                        <button className="btn bg-indigo-600 hover:bg-indigo-700 text-white border-0 rounded-xl py-3 font-bold text-lg shadow-lg hover:shadow-indigo-500/30 transition-all">Add Task</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddTask;
