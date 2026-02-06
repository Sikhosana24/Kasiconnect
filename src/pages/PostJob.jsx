export default function PostJob() {
  return (
    <section className="section">
      <div className="container two-col">
        <div>
          <h2>Post a Job</h2>
          <p className="lead">
            Share the job, set your budget, and match with trusted help in your area.
          </p>
          <p className="note">
            Privacy notice: Your exact address is only shared after you accept a worker.
          </p>
        </div>
        <form className="form-card">
          <label>
            Job type
            <select>
              <option>Cleaning</option>
              <option>Plumbing</option>
              <option>Painting</option>
              <option>Gardening</option>
              <option>Electrical</option>
            </select>
          </label>
          <label>
            Description
            <textarea rows="4" placeholder="Describe the task clearly..."></textarea>
          </label>
          <label>
            Location
            <input type="text" placeholder="Township / suburb" />
          </label>
          <label>
            Budget
            <input type="text" placeholder="e.g. R250" />
          </label>
          <button type="button" className="btn primary full">
            Post Job
          </button>
        </form>
      </div>
    </section>
  );
}
