import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useContext } from "react";
import { AuthContext } from "../../providers/AuthProvider";
import { Check, X, Eye, Clock } from "lucide-react";
import toast from "react-hot-toast";

const BuyerSubmissions = () => {
    const { user } = useContext(AuthContext);
    const [axiosSecure] = useAxiosSecure();

    const { data: submissions = [], refetch, isLoading } = useQuery({
        queryKey: ['buyer-submissions', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/submissions/buyer/${user.email}`);
            return res.data;
        }
    });

    const handleApprove = async (submission) => {
        try {
            const res = await axiosSecure.patch(`/submissions/approve/${submission._id}`);
            if (res.data.modifiedCount > 0) {
                toast.success(`Task approved! ${submission.worker_name} has been paid.`);
                refetch();
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to approve task.");
        }
    };

    const handleReject = async (submission) => {
        try {
            const res = await axiosSecure.patch(`/submissions/reject/${submission._id}`);
            if (res.data.modifiedCount > 0) {
                toast.success("Task rejected.");
                refetch();
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to reject task.");
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <span className="loading loading-spinner loading-lg text-indigo-600"></span>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Review Submissions</h1>
                    <p className="text-slate-500">Approve or reject work submitted by workers</p>
                </div>
                <div className="badge badge-primary badge-lg">{submissions.length} Pending Reviews</div>
            </div>

            <div className="overflow-x-auto bg-white rounded-3xl shadow-sm border border-slate-100">
                <table className="table">
                    {/* head */}
                    <thead className="bg-slate-50 text-slate-500 font-semibold text-sm uppercase tracking-wider">
                        <tr>
                            <th className="py-4 pl-6">Worker</th>
                            <th>Task</th>
                            <th>Payable</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {submissions.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center py-12 text-slate-400">
                                    No submissions to review yet.
                                </td>
                            </tr>
                        ) : (
                            submissions.map((item) => (
                                <tr key={item._id} className="hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-none">
                                    <td className="pl-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="avatar placeholder">
                                                <div className="bg-indigo-100 text-indigo-600 rounded-full w-10">
                                                    <span className="text-sm font-bold">{item.worker_name?.charAt(0)}</span>
                                                </div>
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-800">{item.worker_name}</div>
                                                <div className="text-xs text-slate-500">{item.worker_email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="max-w-xs">
                                        <div className="font-medium text-slate-700 truncate">{item.task_title}</div>
                                        <button className="btn btn-ghost btn-xs text-indigo-600 font-bold gap-1 pl-0 hover:bg-transparent" onClick={() => document.getElementById(`modal_${item._id}`).showModal()}>
                                            View Proof <Eye size={12} />
                                        </button>

                                        {/* Modal for viewing proof */}
                                        <dialog id={`modal_${item._id}`} className="modal">
                                            <div className="modal-box w-11/12 max-w-3xl">
                                                <h3 className="font-bold text-lg mb-4">Submission Proof</h3>
                                                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 whitespace-pre-wrap font-mono text-sm">
                                                    {item.submission_details}
                                                </div>
                                                <div className="modal-action">
                                                    <form method="dialog">
                                                        <button className="btn">Close</button>
                                                    </form>
                                                    <button className="btn btn-success text-white" onClick={() => handleApprove(item)}>Approve</button>
                                                    <button className="btn btn-error text-white" onClick={() => handleReject(item)}>Reject</button>
                                                </div>
                                            </div>
                                        </dialog>
                                    </td>
                                    <td>
                                        <div className="font-bold text-emerald-600 flex items-center gap-1">
                                            $ {item.payable_amount}
                                        </div>
                                    </td>
                                    <td>
                                        <div className={`badge ${item.status === 'pending' ? 'badge-warning' : item.status === 'approved' ? 'badge-success text-white' : 'badge-error text-white'} gap-1 font-medium capitalize py-3`}>
                                            {item.status === 'pending' && <Clock size={12} />}
                                            {item.status}
                                        </div>
                                    </td>
                                    <td>
                                        {item.status === 'pending' && (
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => handleApprove(item)}
                                                    className="btn btn-sm btn-circle btn-success text-white hover:scale-110 border-0 shadow-md shadow-green-500/20"
                                                    title="Approve"
                                                >
                                                    <Check size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleReject(item)}
                                                    className="btn btn-sm btn-circle btn-error text-white hover:scale-110 border-0 shadow-md shadow-red-500/20"
                                                    title="Reject"
                                                >
                                                    <X size={16} />
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BuyerSubmissions;
