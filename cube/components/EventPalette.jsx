export default function EventPalette() {
  return (
    <div className="event-form bg-white border border-secondary rounded text-dark mt-1 ms-1 p-1">
      <div className="w-100">
        <h5>New Event</h5>
        <form>
          <div className="form-group">
            <label htmlFor="recipient-name" className="col-form-label m-0 p-0">
              Name:
            </label>
            <input
              type="text"
              className="form-control m-0 p-0"
              id="recipient-name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="message-text" className="col-form-label m-0 p-0">
              Message:
            </label>
            <textarea
              className="form-control m-0 p-0"
              id="message-text"
            ></textarea>
          </div>
          <div>
            <p className="p-0 m-0">Priority of task:</p>

            <div className="d-flex gap-1">
              <input
                type="radio"
                id="normal"
                name="priority"
                value="normal"
                defaultChecked
              />
              <label htmlFor="noraml" className="col-form-label">
                Normal
              </label>

              <input type="radio" id="high" name="priority" value="high" />
              <label htmlFor="high" className="col-form-label">
                High
              </label>
            </div>
          </div>
        </form>
        <button type="button" className="btn btn-secondary">
          Add
        </button>
      </div>
    </div>
  );
}
