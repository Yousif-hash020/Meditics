import React from 'react'
import { CalendarDays, Calendar } from "lucide-react";
import { FaHeart } from "react-icons/fa";

const blogPosts = [
    {
        id: 1,
        title: (<>
            The Medical Minute Quick Tips <br /> for Better Living
        </>),
        date: "11 March 2025",
        type: "Event",
        image:
            "https://meditics.temptics.com/assets/img/blog-2.jpg", // replace with your image
    },
    {
        id: 2,
        title: (<>
            Healthy Habits for Busy <br /> Professionals
        </>),
        date: "11 March 2025",
        type: "Event",
        image:
            "https://meditics.temptics.com/assets/img/blog-1.jpg", // replace with your image
    },
    {
        id: 3,
        title: (<>
            Ask the Doctor Real Answers, <br /> Real Care
        </>),
        date: "11 March 2025",
        type: "Event",
        image:
            "https://meditics.temptics.com/assets/img/blog-3.jpg", // replace with your image
    },
];
function Homeblogs() {
    return (
        <section className="py-12 px-6 md:px-12 bg-[#F9FCFD]">
            {/* Section Header */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-1 border border-blue-500 rounded-full text-blue-600 font-semibold text-sm">
                    <FaHeart className="text-blue-500" />
                    Doctor's Blog
                </div>
                <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">
                    Your Health, My Words
                </h2>
            </div>

            {/* Blog Cards */}
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {blogPosts.map((post) => (
                    <div
                        key={post.id}
                        className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
                    >
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-[205px] object-cover"
                        />

                        <div className="p-6 flex flex-col justify-between">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                {post.title}
                            </h3>

                            <div className="flex items-center text-sm text-gray-500 mb-4 gap-4">
                                <div className="flex items-center gap-2">
                                    <CalendarDays className="w-4 h-4" />
                                    <span>{post.date}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>{post.type}</span>
                                </div>
                            </div>

                            <button className="mt-auto w-full bg-gray-900 text-white text-sm font-medium py-2 px-4 rounded-xl hover:bg-blue-500 transition">
                                READ MORE →
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Homeblogs