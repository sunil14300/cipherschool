import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  fetchAssignmentById,
  executeQuery,
  getHint,
} from "../services/api";

import QuestionPanel from "../components/QuestionPanel";
import SampleDataViewer from "../components/SampleDataViewer";
import SQLEditor from "../components/SQLEditor";
import ResultTable from "../components/ResultTable";

function AssignmentAttempt() {
  const { id } = useParams();

  const [assignment, setAssignment] = useState(null);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [hint, setHint] = useState("");

  useEffect(() => {
    fetchAssignmentById(id)
      .then((res) => setAssignment(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleExecute = async () => {
    try {
      const res = await executeQuery({
        sql: query,
        assignmentId: id,
      });
      setResult(res.data);
    } catch (err) {
      setResult({ error: err.response?.data?.error });
    }
  };

  const handleHint = async () => {
    try {
      const res = await getHint({
        question: assignment.question,
        userQuery: query,
      });
      setHint(res.data.hint);
    } catch (err) {
      console.error(err);
    }
  };

  if (!assignment) return <p>Loading...</p>;

  return (
    <div className="assignment-attempt">
      <QuestionPanel question={assignment.question} />
      <SampleDataViewer tables={assignment.sampleTables} />

      <SQLEditor query={query} setQuery={setQuery} />

      <div className="buttons">
        <button onClick={handleExecute}>Execute Query</button>
        <button onClick={handleHint}>Get Hint</button>
      </div>

      {hint && <div className="hint-box">{hint}</div>}

      <ResultTable data={result} />
    </div>
  );
}

export default AssignmentAttempt;