import Card from "../Card";
import { useEffect, useState } from "react";
import { getTestData } from "../../actions/test.actions";

const DetailSection = ({ layout = "horizontal" }) => {
  const [testData, setTestData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  const fetchTestData = async () => {
    try {
      setLoading(true);
      const response = await getTestData();
      const resolvedData = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
          ? response.data
          : [];
      setTestData(resolvedData);
    } catch (error) {
      console.error(error);
      setTestData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestData();
  }, [query]);

  const gridColsClass = layout === "vertical" ? "grid-cols-1" : "grid-cols-4";
  const widthClass = layout === "vertical" ? "w-1/3" : "w-full";

  return (
    <div className={`border border-red-500 p-10 rounded-lg ${widthClass}`}>
      <h2 className="text-2xl font-semibold text-red-500 mb-2">Detail</h2>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Type for debounced value..."
        className="mt-3 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
      />

      {loading ? (
        <div>กำลังโหลด</div>
      ) : (
        <div className={`grid ${gridColsClass} gap-4`}>
          {testData.map((item) => (
            <Card
              key={item.id}
              name={item.name}
              imageUrl={item.imageUrl}
              age={item.age}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default DetailSection;
