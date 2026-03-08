function Courses() {
  return (
    <div className="page">
      <h1>Courses Offered</h1>

      <div className="course-container">

        <div className="course-card">
          <h3>Computer Science</h3>
          <p>Artificial Intelligence, Data Science and Software Development.</p>
        </div>

        <div className="course-card">
          <h3>Mechanical Engineering</h3>
          <p>Design, Manufacturing and Industrial Engineering.</p>
        </div>

        <div className="course-card">
          <h3>Civil Engineering</h3>
          <p>Construction, Structural and Environmental Engineering.</p>
        </div>

        <div className="course-card">
          <h3>Electrical Engineering</h3>
          <p>Power Systems, Electronics and Control Systems.</p>
        </div>

      </div>
    </div>
  );
}

export default Courses;