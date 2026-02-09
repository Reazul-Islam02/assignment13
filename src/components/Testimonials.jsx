import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Star } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';

const Testimonials = () => {
    const reviews = [
        { id: 1, name: "Alice Brown", role: "Buyer", text: "I posted a data entry task and it was completed within 2 hours. The quality of work was exceptional!", rating: 5, image: "https://i.pravatar.cc/150?u=1" },
        { id: 2, name: "Mark Wilson", role: "Worker", text: "I've earned over $500 in my first month just by doing simple tasks in my free time. Highly recommended!", rating: 5, image: "https://i.pravatar.cc/150?u=2" },
        { id: 3, name: "Clara Jones", role: "Buyer", text: "Great platform for micro-tasks. The workers are reliable and the dashboard is very easy to use.", rating: 4, image: "https://i.pravatar.cc/150?u=3" },
        { id: 4, name: "David Smith", role: "Worker", text: "Fast withdrawals and legitimate tasks. Best micro-tasking site I've found so far.", rating: 5, image: "https://i.pravatar.cc/150?u=4" },
    ];

    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-800">What Our <span className="gradient-text">Users Say</span></h2>
                    <p className="text-slate-500 max-w-2xl mx-auto">Don't just take our word for it. Hear from the thousands of satisfied buyers and workers on our platform.</p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <Swiper
                        spaceBetween={30}
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 4000 }}
                        modules={[Pagination, Autoplay]}
                        className="pb-12"
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                        }}
                    >
                        {reviews.map((review) => (
                            <SwiperSlide key={review.id} className="pb-10">
                                <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow h-full border border-slate-100/50">
                                    <div className="flex items-center gap-4 mb-6">
                                        <img src={review.image} alt={review.name} className="w-14 h-14 rounded-full object-cover" />
                                        <div>
                                            <h4 className="font-bold text-lg text-slate-800">{review.name}</h4>
                                            <span className="text-sm text-indigo-500 font-medium bg-indigo-50 px-2 py-0.5 rounded">{review.role}</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-1 mb-4 text-yellow-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={18} fill={i < review.rating ? "currentColor" : "none"} strokeWidth={i < review.rating ? 0 : 2} className={i >= review.rating ? "text-slate-300" : ""} />
                                        ))}
                                    </div>
                                    <p className="text-slate-600 italic leading-relaxed">"{review.text}"</p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
