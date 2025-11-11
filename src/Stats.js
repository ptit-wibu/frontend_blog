/*
function Stats() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Stats View</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adip.</p>
    </div>
  );
}
*/
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
function Stats() {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch("https://z6lpy4-8080.csb.app/api/stat");
        if (!res.ok) throw new Error("Failed to fetch post!");
        const data = await res.json();
        setCount(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCount();
  }, []);
  if (error) return <p style={{ color: red }}>Error: {error}</p>;
  if (loading) return <p>Loading Statistic.......</p>;

  return (
    <div style={{ padding: 20 }}>
      <h3>Blog Statistic</h3>
      <p>Total Blog is: {count}</p>
    </div>
  );
}
export default Stats;
