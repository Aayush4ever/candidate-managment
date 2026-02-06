import { useEffect, useState } from "react";
import {
  getCandidates,
  createCandidate,
  updateCandidate,
  deleteCandidate,
} from "./api/candidateApi";

import CandidateForm from "./components/CandidateForm";
import CandidateTable from "./components/CandidateTable";

export default function App() {
  const [candidates, setCandidates] = useState([]);
  const [editingCandidate, setEditingCandidate] = useState(null);

  const loadCandidates = async () => {
    const res = await getCandidates();
    setCandidates(res.data);
  };

  useEffect(() => {
    loadCandidates();
  }, []);

  const handleSubmit = async (data) => {
    const payload = {
      ...data,
      age: data.age ? Number(data.age) : null,
      experience: data.experience ? Number(data.experience) : null,
    };
  
    delete payload.id;
    delete payload.created_at;
    delete payload.updated_at;
  
    if (editingCandidate) {
      await updateCandidate(editingCandidate.id, payload);
      setEditingCandidate(null);
    } else {
      await createCandidate(payload);
    }
  
    loadCandidates();
  };
  
  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      await deleteCandidate(id);
      loadCandidates();
    }
  };

  return (
    <div className="container">
      <h1>Candidate Management System</h1>

      <CandidateForm
        onSubmit={handleSubmit}
        editingCandidate={editingCandidate}
      />

      <CandidateTable
        candidates={candidates}
        onEdit={setEditingCandidate}
        onDelete={handleDelete}
      />
    </div>
  );
}
