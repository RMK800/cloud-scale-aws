import mongoose from "mongoose";

const InfrastructureSchema = new mongoose.Schema({
  totalInstances: Number,
  activeLoadBalancers: Number,
  lambdaInvocations: Number,
  monthlyCost: Number,
  avgResponseTime: Number,
  uptime: Number,
  regions: Array,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Infrastructure", InfrastructureSchema);

