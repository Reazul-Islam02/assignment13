import { useState, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../providers/AuthProvider";
import { Wallet, DollarSign, Clock, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";

const Withdrawals = () => {
    const { user } = useContext(AuthContext);
    const [axiosSecure] = useAxiosSecure();
    const [withdrawCoin, setWithdrawCoin] = useState("");

    // Fetch user data again to ensure coin balance is fresh
    const { data: userData, refetch: refetchUser } = useQuery({
        queryKey: ['user', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/users/${user.email}`);
            return res.data;
        }
    });

    const maxWithdraw = userData?.coins ? Math.floor(userData.coins / 20) : 0;
    const withdrawAmount = withdrawCoin ? (parseInt(withdrawCoin) / 20).toFixed(2) : 0;

    const handleWithdraw = async (e) => {
        e.preventDefault();
        const coins = parseInt(withdrawCoin);

        if (coins > userData.coins) {
            return toast.error("Insufficient coins!");
        }
        if (coins < 200) {
            return toast.error("Minimum withdrawal is 200 coins.");
        }

        const withdrawalData = {
            worker_email: user.email,
            worker_name: user.displayName,
            withdrawal_coin: coins,
            withdrawal_amount: parseFloat(withdrawAmount),
            payment_system: e.target.payment_system.value,
            account_number: e.target.account_number.value,
            withdraw_date: new Date(),
            status: "pending"
        };

        try {
            const res = await axiosSecure.post('/withdrawals', withdrawalData);
            if (res.data.insertedId) {
                toast.success("Withdrawal request submitted!");
                refetchUser(); // Update balance UI
                setWithdrawCoin("");
                e.target.reset();
            }
        } catch (error) {
            console.error(error);
            toast.error("Withdrawal failed.");
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">My Wallet</h1>
                    <p className="text-slate-500">Manage your earnings and request withdrawals</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="stat bg-gradient-to-br from-indigo-600 to-violet-700 text-white rounded-3xl shadow-lg relative overflow-hidden">
                    <div className="stat-figure text-indigo-400 opacity-30">
                        <Wallet size={80} />
                    </div>
                    <div className="stat-title text-indigo-100 font-medium">Available Coins</div>
                    <div className="stat-value text-4xl">{userData?.coins || 0}</div>
                    <div className="stat-desc text-indigo-200">= ${(userData?.coins / 20).toFixed(2)} USD</div>
                </div>

                <div className="stat bg-white rounded-3xl shadow-sm border border-slate-100">
                    <div className="stat-figure text-emerald-500">
                        <DollarSign size={40} />
                    </div>
                    <div className="stat-title text-slate-500 font-medium">Total Withdrawn</div>
                    <div className="stat-value text-slate-800">$0.00</div> {/* Need DB aggregation ideally */}
                    <div className="stat-desc text-emerald-500 font-bold">Paid Out</div>
                </div>
            </div>

            {/* Withdrawal Form */}
            <div className="card bg-base-100 shadow-xl border border-base-200">
                <div className="card-body">
                    <h2 className="card-title text-xl mb-4 border-b border-base-200 pb-2">Request Withdrawal</h2>

                    <form onSubmit={handleWithdraw}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium text-slate-600">Coin To Withdraw</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        name="withdrawal_coin"
                                        placeholder="Min 200"
                                        className="input input-bordered w-full pr-16"
                                        value={withdrawCoin}
                                        onChange={(e) => setWithdrawCoin(e.target.value)}
                                        min="200"
                                        max={userData?.coins}
                                        required
                                    />
                                    <div className="absolute right-3 top-3 text-xs font-bold text-slate-400">COINS</div>
                                </div>
                                <label className="label">
                                    <span className="label-text-alt text-slate-400">1 Coin = $0.05 (20 Coins = $1)</span>
                                </label>
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium text-slate-600">Receive Amount</span>
                                </label>
                                <div className="relative">
                                    <input type="text" value={`$ ${withdrawAmount}`} readOnly className="input input-bordered w-full bg-slate-50 font-bold text-emerald-600" />
                                </div>
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium text-slate-600">Select Payment System</span>
                                </label>
                                <select name="payment_system" className="select select-bordered w-full" required>
                                    <option disabled selected>Select method</option>
                                    <option value="Stripe">Stripe</option>
                                    <option value="Bkash">Bkash</option>
                                    <option value="Nagad">Nagad</option>
                                    <option value="Rocket">Rocket</option>
                                </select>
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium text-slate-600">Account Number</span>
                                </label>
                                <input type="text" name="account_number" placeholder="Enter account details" className="input input-bordered w-full" required />
                            </div>
                        </div>

                        {parseInt(withdrawCoin) > userData?.coins && (
                            <div className="alert alert-error mt-4 text-white text-sm py-2">
                                <AlertCircle size={16} /> Insufficient coin balance
                            </div>
                        )}

                        <div className="form-control mt-6">
                            <button className="btn btn-primary w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white border-0 shadow-lg text-lg" disabled={!withdrawCoin || parseInt(withdrawCoin) < 200 || parseInt(withdrawCoin) > userData?.coins}>
                                <Wallet size={20} /> Withdraw Now
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Withdrawals;
