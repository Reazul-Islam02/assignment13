import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../providers/AuthProvider";
import axios from "axios";
import toast from "react-hot-toast";

const Register = () => {
    const { createUser, updateUserProfile } = useContext(AuthContext);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const onSubmit = (data) => {
        createUser(data.email, data.password)
            .then(result => {
                const loggedUser = result.user;
                updateUserProfile(data.name, data.photoURL)
                    .then(() => {
                        const userInfo = {
                            name: data.name,
                            email: data.email,
                            photoURL: data.photoURL,
                            role: data.role
                        }
                        axios.post(`${import.meta.env.VITE_API_URL}/users/${data.email}`, userInfo)
                            .then(res => {
                                if (res.data.insertedId || res.data.user || res.data.token) {
                                    reset();
                                    toast.success('Registration and profile created!');
                                    navigate('/');
                                }
                            })
                    })
                    .catch(error => console.log(error))
            })
            .catch(error => {
                toast.error(error.message)
            });
    };

    return (
        <div className="min-h-screen bg-slate-50 flex justify-center items-center p-4 py-10 pt-24">
            <div className="card w-full max-w-5xl shadow-2xl bg-white overflow-hidden rounded-3xl flex flex-col md:flex-row-reverse">

                {/* Right Side - Info */}
                <div className="w-full md:w-5/12 bg-slate-900 p-12 text-white flex flex-col justify-center relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Join the Future</h2>
                        <ul className="space-y-4 text-slate-300">
                            <li className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">✓</div>
                                <span>Start earning immediately</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">✓</div>
                                <span>Secure payments via Stripe</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">✓</div>
                                <span>Level up and earn badges</span>
                            </li>
                        </ul>
                    </div>
                    {/* Decorative Blobs */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl"></div>
                </div>

                {/* Left Side - Form */}
                <div className="w-full md:w-7/12 p-8 md:p-12">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-slate-800">Create Account</h1>
                        <p className="text-slate-500">Get started as a Worker or Buyer today</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium text-slate-700">Full Name</span>
                                </label>
                                <input type="text" {...register("name", { required: true })} placeholder="John Doe" className="input-premium" />
                                {errors.name && <span className="text-red-500 text-xs mt-1">Required</span>}
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium text-slate-700">Role</span>
                                </label>
                                <select {...register("role", { required: true })} className="input-premium appearance-none bg-[url('https://www.svgrepo.com/show/511306/arrow-down.svg')] bg-[length:16px_16px] bg-[right_1rem_center] bg-no-repeat">
                                    <option value="worker">Worker (I want to earn)</option>
                                    <option value="buyer">Buyer (I need tasks done)</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium text-slate-700">Email Address</span>
                            </label>
                            <input type="email" {...register("email", { required: true })} placeholder="name@example.com" className="input-premium" />
                            {errors.email && <span className="text-red-500 text-xs mt-1">Email is required</span>}
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium text-slate-700">Photo URL</span>
                            </label>
                            <input type="text" {...register("photoURL", { required: true })} placeholder="https://example.com/avatar.jpg" className="input-premium" />
                            {errors.photoURL && <span className="text-red-500 text-xs mt-1">Photo URL is required</span>}
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium text-slate-700">Password</span>
                            </label>
                            <input type="password" {...register("password", { required: true, minLength: 6 })} placeholder="Create a strong password" className="input-premium" />
                            {errors.password && <span className="text-red-500 text-xs mt-1">Min 6 characters required</span>}
                        </div>

                        <div className="form-control mt-6">
                            <button className="btn-primary w-full h-14 text-lg">
                                Create Account
                            </button>
                        </div>
                    </form>

                    <p className="text-center mt-6 text-sm text-slate-600">
                        Already have an account? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Login here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
