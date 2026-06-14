export default function Event(props) {
  return (
    <div style={{ fontWeight : props.priority === "high" ? "bold" : "normal"}}
    >
    </div>
  );
}
