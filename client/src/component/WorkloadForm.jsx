import React, { useState } from 'react';

function WorkloadForm() {

  const [formData, setFormData] = useState({
    workloadName: '',
    model: '',
    inputTokens: '',
    outputTokens: '',
    requests: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.workloadName.trim()) {
      alert('Please enter workload name');
      return;
    }

    if (!formData.model) {
      alert('Please select AI model');
      return;
    }

    if (Number(formData.inputTokens) <= 0) {
      alert('Input tokens must be greater than 0');
      return;
    }

    if (Number(formData.outputTokens) <= 0) {
      alert('Output tokens must be greater than 0');
      return;
    }

    if (Number(formData.requests) <= 0) {
      alert('Requests must be greater than 0');
      return;
    }

    console.log('Workload Details:', formData);

    alert('Workload submitted successfully!');

    setFormData({
      workloadName: '',
      model: '',
      inputTokens: '',
      outputTokens: '',
      requests: ''
    });
  };

  return (
    <section className="container py-5" id="optimizer">

      <div className="row justify-content-center">
        <div className="col-md-8">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              AI Workload Analyzer
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">Workload Name</label>
                <input
                  type="text"
                  name="workloadName"
                  className="form-control"
                  placeholder="Enter workload name"
                  value={formData.workloadName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">AI Model</label>
                <select
                  name="model"
                  className="form-select"
                  value={formData.model}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Model</option>
                  <option value="GPT-4">GPT-4</option>
                  <option value="GPT-3.5">GPT-3.5</option>
                  <option value="Claude">Claude</option>
                  <option value="Gemini">Gemini</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Input Tokens</label>
                <input
                  type="number"
                  name="inputTokens"
                  className="form-control"
                  min="1"
                  value={formData.inputTokens}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Output Tokens</label>
                <input
                  type="number"
                  name="outputTokens"
                  className="form-control"
                  min="1"
                  value={formData.outputTokens}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Number of Requests</label>
                <input
                  type="number"
                  name="requests"
                  className="form-control"
                  min="1"
                  value={formData.requests}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Analyze Workload
              </button>

            </form>

          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkloadForm;