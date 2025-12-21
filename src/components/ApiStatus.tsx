import { useEffect } from "react";

export default function ApiStatus() {
  useEffect(() => {
    fetch(import.meta.env.VITE_API_URL)
      .then(res => res.json())
      .then(data => console.log(data))
      .catch(console.error);
  }, []);

  return <div>Backend status check</div>;
}
