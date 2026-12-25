import { CheckCircle2, Send } from 'lucide-react';
import React, { useState } from 'react'

export default function Form({ productName = "" }) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        product: productName,
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Contact Form Submission:", formData);

        setSubmitted(true);

        setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
        });

        setTimeout(() => setSubmitted(false), 4000);
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                {/* NAME + EMAIL */}
                <div className="grid gap-5 sm:grid-cols-2">

                    <div>
                        <label
                            htmlFor="name"
                            className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-[#193D30]"
                        >
                            Your Name *
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            className="w-full border border-[#E9E0CD] bg-[#FAF9F5] px-4 py-3.5 text-xs text-[#193D30] outline-none transition placeholder:text-[#A6A397] focus:border-[#A4863B] focus:bg-white"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-[#193D30]"
                        >
                            Email Address *
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            className="w-full border border-[#E9E0CD] bg-[#FAF9F5] px-4 py-3.5 text-xs text-[#193D30] outline-none transition placeholder:text-[#A6A397] focus:border-[#A4863B] focus:bg-white"
                        />
                    </div>

                </div>

                {/* PHONE */}
                <div>
                    <label
                        htmlFor="phone"
                        className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-[#193D30]"
                    >
                        Phone Number *
                    </label>

                    <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 Enter your phone number"
                        className="w-full border border-[#E9E0CD] bg-[#FAF9F5] px-4 py-3.5 text-xs text-[#193D30] outline-none transition placeholder:text-[#A6A397] focus:border-[#A4863B] focus:bg-white"
                    />
                </div>

                {/* MESSAGE */}
                <div>
                    <label
                        htmlFor="message"
                        className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-[#193D30]"
                    >
                        Your Message *
                    </label>

                    <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your enquiry..."
                        className="w-full resize-none border border-[#E9E0CD] bg-[#FAF9F5] px-4 py-3.5 text-xs text-[#193D30] outline-none transition placeholder:text-[#A6A397] focus:border-[#A4863B] focus:bg-white"
                    />
                </div>

                {/* SUBMIT */}
                <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 bg-[#193D30] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#FAF0DF] transition duration-300 hover:bg-[#A4863B]"
                >
                    Send Your Message
                    <Send
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                </button>

                {/* SUCCESS MESSAGE */}
                {submitted && (
                    <div className="flex items-center gap-2 border border-[#193D30]/15 bg-[#E9E8D5] p-3 text-xs text-[#193D30]">
                        <CheckCircle2 size={17} />
                        Form submitted successfully!
                    </div>
                )}

            </form>
        </div>
    )
}
