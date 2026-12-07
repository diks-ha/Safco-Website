"use client";

import React, { useState, FormEvent } from "react";
import { FileText, Send, Mail } from "lucide-react";

interface LeadGenerationFormProps {
    productName: string;
}

export default function LeadGenerationForm({
    productName,
}: LeadGenerationFormProps) {

    const [form, setForm] = useState({
        country: "",
        quantity: "",
        email: "",
        deliveryDate: "",
        customization: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const message = `Hello, I would like to enquire about your product.

Product: ${productName}
Destination Country: ${form.country}
Estimated Order Quantity: ${form.quantity}
Business Email: ${form.email}
Required Delivery Date: ${form.deliveryDate}
Customisation Requirements: ${form.customization || "Not specified"}

Please share more details regarding pricing and availability.`;

        const phoneNumber = "919811986166";
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    };

    const inputStyle =
        "w-full h-10 px-3 rounded-lg border border-[#DCE9DF] bg-white text-[#355B46] text-sm outline-none transition-all focus:border-[#4B9567] focus:ring-2 focus:ring-[#4B9567]/10 placeholder:text-gray-400";

    const labelStyle =
        "block mb-1.5 text-[10px] font-bold tracking-wide uppercase text-[#718477]";

    return (
        <div className="w-full max-w-[1000px] rounded-xl border border-[#DCEDE1] bg-[#F1F9F3] p-4 sm:p-5 shadow-sm">

            {/* Header */}
            <div className="flex items-center gap-2 mb-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DDF0E3] text-[#34734D]">
                    <FileText size={16} />
                </div>

                <h2 className="text-lg font-bold text-[#244B38]">
                    Lead Generation Form
                </h2>
            </div>

            <p className="text-xs text-[#64776B] mb-5">
                Share your requirements with us. Our team will get in touch with you shortly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">

                {/* Product & Quantity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    <div>
                        <label className={labelStyle}>Product Required</label>
                        <input
                            type="text"
                            value={productName}
                            readOnly
                            className={`${inputStyle} bg-[#F8FCF9] cursor-not-allowed`}
                        />
                    </div>

                    <div>
                        <label className={labelStyle}>Quantity Required</label>
                        <select
                            name="quantity"
                            value={form.quantity}
                            onChange={handleChange}
                            required
                            className={inputStyle}
                        >
                            <option value="">Enter quantity</option>
                            <option value="Below 1,000">Below 1,000</option>
                            <option value="1,000 - 5,000">1,000 - 5,000</option>
                            <option value="5,000 - 20,000">5,000 - 20,000</option>
                            <option value="Above 20,000">Above 20,000</option>
                        </select>
                    </div>

                </div>

                {/* Delivery Date & Country */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    <div>
                        <label className={labelStyle}>Required Delivery Date</label>
                        <input
                            type="date"
                            name="deliveryDate"
                            value={form.deliveryDate}
                            onChange={handleChange}
                            min={new Date().toISOString().split("T")[0]}
                            required
                            className={inputStyle}
                        />
                    </div>

                    <div>
                        <label className={labelStyle}>Destination Country</label>
                        <select
                            name="country"
                            value={form.country}
                            onChange={handleChange}
                            required
                            className={inputStyle}
                        >
                            <option value="">Select country</option>
                            <option value="India">India</option>
                            <option value="United States">United States</option>
                            <option value="United Kingdom">United Kingdom</option>
                            <option value="United Arab Emirates">United Arab Emirates</option>
                            <option value="Australia">Australia</option>
                            <option value="Canada">Canada</option>
                            <option value="Germany">Germany</option>
                            <option value="Oman">Oman</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                </div>

                {/* Business Email */}
                <div>
                    <label className={labelStyle}>Business Email</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        required
                        className={inputStyle}
                    />
                </div>

                {/* Customization */}
                <div>
                    <label className={labelStyle}>Additional Requirements</label>
                    <textarea
                        name="customization"
                        value={form.customization}
                        onChange={handleChange}
                        rows={2}
                        placeholder="Tell us about your specific requirements..."
                        className={`${inputStyle} h-auto min-h-[55px] py-2 resize-y`}
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#267348] py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#1E603B] hover:shadow-md active:scale-[0.99]"
                >
                    <Send size={14} />
                    Submit Inquiry
                </button>

                {/* Divider */}
                <div className="flex items-center gap-2 justify-center text-xs text-[#718477]">
                    <span className="h-px flex-1 bg-[#DCE9DF]" />
                    or
                    <span className="h-px flex-1 bg-[#DCE9DF]" />
                </div>

                {/* Contact Email */}
                <a
                    href="mailto:info@example.com"
                    className="flex justify-center items-center gap-2 text-xs text-[#526B5B] hover:text-[#267348] transition-colors"
                >
                    <Mail size={13} />
                    Contact us for more details
                </a>

            </form>
        </div>
    );
}
