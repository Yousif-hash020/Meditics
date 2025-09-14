import React, { useState } from "react";
import { FaArrowUpRightFromSquare, FaAngleDown, FaArrowRight } from "react-icons/fa6";

const faqs = [
    {
        id: 1,
        question: "Do I need a diagnosis to book a session?",
        answer:
            "No, you don’t need a diagnosis. Our services are open to anyone who wants to improve their mental, physical, or emotional well-being.",
    },
    {
        id: 2,
        question: "Why Join Us as a Volunteer?",
        answer:
            "Aonsectetur adipiscing elit Aenean scelerisque augue vitae consequat Juisque eget congue velit in cursus leo sodales the turpis euismod quis sapien euismod quis sapien the. E-learning is suitable for students, professionals, and anyone interested.",
    },
    {
        id: 3,
        question: "Be Part of a Community",
        answer:
            "Joining us means becoming part of a community that values wellness, growth, and support for one another.",
    },
];

function ServiceExtraDetails() {
    const [activeId, setActiveId] = useState(2); // default open 2nd item

    const toggleFaq = (id) => {
        setActiveId(activeId === id ? null : id);
    };

    // Reusable icon style
    const BlueCircleIcon = () => (
        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white flex-shrink-0">
            <FaArrowRight size={10} />
        </span>
    );

    return (
        <div className="max-w-6xl mx-auto py-8 px-8">
            {/* Top Section */}
            <div className="flex flex-col justify-between items-center">
                {/* Left Content */}
                <div className="flex flex-col">
                    <h2 className="text-2xl font-bold mb-3">What We Offer:</h2>
                    <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-3">
                            <BlueCircleIcon /> One-on-one virtual sessions with certified counselors
                        </li>
                        <li className="flex items-start gap-3">
                            <BlueCircleIcon /> Stress and anxiety management techniques
                        </li>
                        <li className="flex items-start gap-3">
                            <BlueCircleIcon /> Sleep improvement & energy-boosting strategies
                        </li>
                        <li className="flex items-start gap-3">
                            <BlueCircleIcon /> Personalized nutrition and wellness plans
                        </li>
                        <li className="flex items-start gap-3">
                            <BlueCircleIcon /> Habit-building for a healthier, more balanced life
                        </li>
                        <li className="flex items-start gap-3">
                            <BlueCircleIcon /> Confidential, judgment-free care
                        </li>
                    </ul>

                    <h2 className="text-2xl font-bold mt-10 mb-3">Key Features:</h2>

                    <ul className="space-y-4 text-gray-700">
                        <li className="flex items-start gap-3">
                            <BlueCircleIcon />
                            <p>
                                <span className="font-bold">Stress Reduction Coaching:</span> Learn to manage
                                pressure, burnout, and daily anxiety with proven techniques.
                            </p>
                        </li>
                        <li className="flex items-start gap-3">
                            <BlueCircleIcon />
                            <p>
                                <span className="font-bold">Personalized Nutrition & Wellness Plans:</span> Build
                                healthier routines that support productivity and rest.
                            </p>
                        </li>
                        <li className="flex items-start gap-3">
                            <BlueCircleIcon />
                            <p>
                                <span className="font-bold">Lifestyle Planning:</span> Create sustainable habits
                                for nutrition, exercise, and sleep.
                            </p>
                        </li>
                        <li className="flex items-start gap-3">
                            <BlueCircleIcon />
                            <p>
                                <span className="font-bold">One-on-One Counseling:</span> Talk to licensed
                                professionals in a private, secure online setting.
                            </p>
                        </li>
                        <li className="flex items-start gap-3">
                            <BlueCircleIcon />
                            <p>
                                <span className="font-bold">Mental Wellness Support:</span> Gain tools to improve
                                focus, mood, and overall life satisfaction.
                            </p>
                        </li>
                    </ul>

                </div>

                {/* Right Image */}
                <div className="flex absolute right-133 ">
                    <img
                        src="https://meditics.temptics.com/assets/img/service-details-inner.jpg"
                        alt="Counseling session"
                        className="rounded-2xl w-[70%] h-[70%] shadow-lg"
                    />
                </div>
            </div>

            {/* FAQ Section */}
            <div className="mt-16">
                <h2 className="text-2xl font-bold mb-3">Why It Matters:</h2>
                <p className="text-gray-600 mb-8">
                    Improving your lifestyle isn't just about avoiding illness — it's about
                    living better, feeling stronger, and thinking clearer every day.
                </p>

                <div className="space-y-4">
                    {faqs.map((faq) => (
                        <div
                            key={faq.id}
                            className="bg-gray-100 rounded-md shadow-sm overflow-hidden"
                        >
                            <button
                                onClick={() => toggleFaq(faq.id)}
                                className="w-full flex justify-between items-center px-5 py-4 text-left text-lg font-semibold"
                            >
                                {faq.question}
                                {activeId === faq.id ? (
                                    <FaArrowUpRightFromSquare className="text-blue-600" />
                                ) : (
                                    <FaAngleDown className="text-gray-600" />
                                )}
                            </button>

                            {activeId === faq.id && (
                                <div className="px-5 pb-4 text-gray-600 border-t border-gray-200">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ServiceExtraDetails;
