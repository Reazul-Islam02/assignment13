import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

const Hero = () => {
    return (
        <div className="relative group h-[600px] md:h-[800px] w-full overflow-hidden">
            <Swiper
                spaceBetween={0}
                centeredSlides={true}
                effect={'fade'}
                autoplay={{
                    delay: 6000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                    dynamicBullets: true,
                    renderBullet: function (index, className) {
                        return '<span class="' + className + ' !bg-white !w-3 !h-3 !opacity-70 hover:!opacity-100 transition-opacity"></span>';
                    },
                }}
                navigation={false}
                modules={[Autoplay, Pagination, Navigation, EffectFade]}
                className="mySwiper h-full w-full"
            >
                {/* Slide 1 */}
                <SwiperSlide>
                    <div className="relative w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2671&auto=format&fit=crop')` }}>
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/70 to-transparent flex items-center">
                            <div className="container mx-auto px-6 md:px-12">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="max-w-2xl text-white space-y-6"
                                >
                                    <div className="inline-block px-3 py-1 bg-indigo-500/20 border border-indigo-400/30 rounded-full text-indigo-300 text-sm font-semibold tracking-wide uppercase mb-2 backdrop-blur-sm">
                                        #1 Platform for Micro-Tasks
                                    </div>
                                    <h1 className="text-5xl md:text-7xl font-bold leading-tight font-heading">
                                        Turn Free Time Into <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Real Cash</span>
                                    </h1>
                                    <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light max-w-xl">
                                        Join a global community of workers completing simple tasks. Secure payments, instant rewards, and flexible hours that suit your lifestyle.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                        <button className="btn-primary h-14 !rounded-2xl text-lg group">
                                            Start Earning Now
                                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                        <button className="px-8 h-14 rounded-2xl text-lg font-semibold border-2 border-white/30 text-white hover:bg-white hover:text-slate-900 transition-all backdrop-blur-sm">
                                            Watch Demo
                                        </button>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Slide 2 */}
                <SwiperSlide>
                    <div className="relative w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2670&auto=format&fit=crop')` }}>
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/70 to-transparent flex items-center">
                            <div className="container mx-auto px-6 md:px-12">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="max-w-2xl text-white space-y-6"
                                >
                                    <div className="inline-block px-3 py-1 bg-purple-500/20 border border-purple-400/30 rounded-full text-purple-300 text-sm font-semibold tracking-wide uppercase mb-2 backdrop-blur-sm">
                                        For Businesses & Buyers
                                    </div>
                                    <h1 className="text-5xl md:text-7xl font-bold leading-tight font-heading">
                                        Post Tasks & Get <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Results Fast</span>
                                    </h1>
                                    <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light max-w-xl">
                                        Need data entry, surveys, or testing done? Post a micro-task and get it completed by thousands of verified workers instantly.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                        <button className="px-8 h-14 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-2xl shadow-xl shadow-purple-500/30 transition-all flex items-center justify-center gap-2 group">
                                            Post a Task
                                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Slide 3 */}
                <SwiperSlide>
                    <div className="relative w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2670&auto=format&fit=crop')` }}>
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/70 to-transparent flex items-center">
                            <div className="container mx-auto px-6 md:px-12">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="max-w-2xl text-white space-y-6"
                                >
                                    <div className="inline-block px-3 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-300 text-sm font-semibold tracking-wide uppercase mb-2 backdrop-blur-sm">
                                        Secure & Reliable
                                    </div>
                                    <h1 className="text-5xl md:text-7xl font-bold leading-tight font-heading">
                                        Secure Payments & <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">Instant Access</span>
                                    </h1>
                                    <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light max-w-xl">
                                        Our platform ensures your hard work is rewarded instantly. No hidden fees, just transparent & secure transactions.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                        <button className="px-8 h-14 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/30 transition-all flex items-center justify-center gap-2 group">
                                            Join Community
                                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
};

export default Hero;
