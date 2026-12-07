const mongoose = require("mongoose");

const analyticsEventSchema = new mongoose.Schema(
  {
    eventType: {
      type: String,
      enum: ["page_view", "session_start", "custom"],
      default: "page_view",
    },
    path: { type: String, default: "/", trim: true },
    source: { type: String, default: "Direct", trim: true },
    referrer: { type: String, default: "", trim: true },
    visitorId: { type: String, default: "", trim: true, index: true },
    sessionId: { type: String, default: "", trim: true, index: true },
    ip: { type: String, default: "", trim: true },
    country: { type: String, default: "Unknown", trim: true },
    city: { type: String, default: "Unknown", trim: true },
    deviceType: {
      type: String,
      enum: ["Desktop", "Mobile", "Tablet", "Bot", "Unknown"],
      default: "Unknown",
    },
    browser: { type: String, default: "Unknown", trim: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

analyticsEventSchema.index({ createdAt: -1 });
analyticsEventSchema.index({ createdAt: -1, path: 1 });
analyticsEventSchema.index({ createdAt: -1, country: 1, city: 1 });

module.exports = mongoose.model("AnalyticsEvent", analyticsEventSchema);
