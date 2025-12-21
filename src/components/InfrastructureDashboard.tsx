import { useEffect, useState } from "react";

export default function InfrastructureDashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/infrastructure/overview`)
      .then(res => res.json())
      .then(setData)
      .catch(console.error);
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <div>
      <h1>Enterprise Cloud Infrastructure</h1>
      <p>Total Instances: {data.totalInstances}</p>
      <p>Active Load Balancers: {data.activeLoadBalancers}</p>
      <p>Lambda Invocations: {data.lambdaInvocations}</p>
      <p>Monthly Cost: ${data.monthlyCost}</p>
      <p>Average Response Time: {data.avgResponseTime}ms</p>
      <p>Uptime: {data.uptime}%</p>
    </div>
  );
}
