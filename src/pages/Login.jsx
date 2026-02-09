import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../providers/AuthProvider";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { LogIn } from "lucide-react";

const Login = () => {
    const { signIn, googleSignIn } = useContext(AuthContext);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || "/";

    const onSubmit = (data) => {
        signIn(data.email, data.password)
            .then(result => {
                const user = result.user;
                toast.success('Login Successful');
                navigate(from, { replace: true });
            })
            .catch(error => {
                toast.error(error.message);
            })
    };

    const handleGoogleSignIn = () => {
        googleSignIn()
            .then(result => {
                toast.success('Google Login Successful');
                navigate(from, { replace: true });
            })
            .catch(error => {
                toast.error(error.message);
            })
    }

    return (
        <div className="min-h-screen bg-slate-50 flex justify-center items-center p-4 pt-24">
            <div className="card w-full max-w-4xl shadow-2xl bg-white overflow-hidden rounded-3xl flex flex-col md:flex-row">

                {/* Left Side - Image/Info */}
                <div className="w-full md:w-1/2 bg-indigo-600 p-12 text-white flex flex-col justify-center relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-4xl font-bold mb-6">Welcome Back!</h2>
                        <p className="text-indigo-100 text-lg mb-8">Access your dashboard to manage tasks, check earnings, and connect with the community.</p>
                        <div className="flex items-center gap-2 text-sm font-medium bg-indigo-700/50 w-fit px-4 py-2 rounded-full">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                            System Operational
                        </div>
                    </div>
                    {/* Decorative Circles */}
                    <div className="absolute -top-20 -left-20 w-64 h-64 bg-indigo-500 rounded-full opacity-50"></div>
                    <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-indigo-700 rounded-full opacity-50"></div>
                </div>

                {/* Right Side - Form */}
                <div className="w-full md:w-1/2 p-8 md:p-12">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-slate-800">Login to Account</h1>
                        <p className="text-slate-500">Enter your credentials below</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium text-slate-700">Email Address</span>
                            </label>
                            <input type="email" {...register("email", { required: true })} placeholder="name@example.com" className="input-premium" />
                            {errors.email && <span className="text-red-500 text-xs mt-1">Email is required</span>}
                        </div>
                        <div className="form-control">
                            <label className="label flex justify-between">
                                <span className="label-text font-medium text-slate-700">Password</span>
                                <a href="#" className="text-xs text-indigo-600 hover:underline">Forgot password?</a>
                            </label>
                            <input type="password" {...register("password", { required: true })} placeholder="••••••••" className="input-premium" />
                            {errors.password && <span className="text-red-500 text-xs mt-1">Password is required</span>}
                        </div>
                        <div className="form-control mt-4">
                            <button className="btn-primary w-full h-14 text-lg">
                                Login Access
                            </button>
                        </div>
                    </form>

                    <div className="divider my-8 text-xs text-slate-400 font-medium">OR CONTINUE WITH</div>

                    <button onClick={handleGoogleSignIn} className="btn btn-outline w-full border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700 normal-case font-medium rounded-xl flex items-center gap-3 transition-all">
                        <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
                        Sign in with Google
                    </button>

                    <p className="text-center mt-8 text-sm text-slate-600">
                        Don't have an account? <Link to="/register" className="text-indigo-600 font-bold hover:underline">Create Free Account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
