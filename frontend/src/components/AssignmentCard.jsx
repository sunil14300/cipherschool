function AssignmentCard({ assignment, onSelect }) {
  return (
    <div
      className="assignment-card"
      onClick={() => onSelect(assignment._id)}
    >
      <h3>{assignment.title}</h3>
      <p>{assignment.description}</p>
      <span className={`difficulty ${assignment.difficulty}`}>
        {assignment.difficulty}
      </span>
    </div>
  );
}

export default AssignmentCard;