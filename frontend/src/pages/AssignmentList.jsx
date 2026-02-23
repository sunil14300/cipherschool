import { useEffect, useState } from "react";
import { fetchAssignments } from "../services/api";
import AssignmentCard from "../components/AssignmentCard";
import { useNavigate } from "react-router-dom";

function AssignmentList() {
  const [assignments, setAssignments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAssignments()
      .then((res) => setAssignments(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleSelect = (id) => {
    navigate(`/assignment/${id}`);
  };

  return (
    <div className="assignment-list">
      <h1>SQL Assignments</h1>
      <div className="assignment-grid">
        {assignments.map((assignment) => (
          <AssignmentCard
            key={assignment._id}
            assignment={assignment}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
}

export default AssignmentList;