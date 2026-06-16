export default function Event(props) {
  return (
    <div className="clearfix border-bottom mt-1">
      <div className="d-flex gap-1">
        <button type="button" className="btn m-0 btn-secondary p-1 py-0" onClick={()=> {props.complete(props.id)}}>&#10004;</button>
      <div
        style={{ fontWeight: props.priority === "high" ? "bold" : "normal" }}
      >
        {props.name}
      </div>
      </div>
      <div className="float-end" style={{ fontSize: "12px" }}>
        {props.date}
      </div>
    </div>
  );
}
