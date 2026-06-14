import Cards from "./Cards";

export default function Container({ data }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {data.map((item) => (
        <Cards key={item._id} data={item} />
      ))}
    </div>
  );
}
