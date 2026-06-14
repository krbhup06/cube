export default function TaskList(props) {
  return (
    <div
      style={{ fontSize: "14px" }}
      className="p-0 m-0 d-flex align-items-center justify-content-start gap-1 border-bottom border-dark "
    >
      <input
        className="mx-1"
        type="checkbox"
        onChange={() => props.complete(props.id)}
      />
      <hr />
      <p className="m-0 p-1">{props.title}</p>
    </div>
  );
}
