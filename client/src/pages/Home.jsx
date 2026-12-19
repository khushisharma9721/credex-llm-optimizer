
import WorkloadForm from '../component/WorkloadForm';
import CostComparison from '../component/CostComparison';
function Home() {
  return (
    <>
    
      <section className="hero-section">
        <div className="container text-center">
          <span className="badge bg-primary mb-3">
            AI Cost Optimization Platform
          </span>

          <h1 className="display-3 fw-bold">
            Optimize Your <span>LLM Costs</span>
          </h1>

          <p className="lead mt-3">
            Compare AI model pricing, analyze token usage
            and reduce your API expenses with Credex.
          </p>

          <a href="#optimizer" className="btn btn-primary btn-lg mt-3">
            Get Started
          </a>
        </div>
      </section>

      <section className="container py-5" id="features">
        <div className="row text-center">
          <div className="col-md-4 mb-3">
            <div className="card p-4 shadow-sm">
              <h4>Cost Analysis</h4>
              <p>Analyze your AI API expenses.</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card p-4 shadow-sm">
              <h4>Model Comparison</h4>
              <p>Compare different AI models.</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card p-4 shadow-sm">
              <h4>Save Money</h4>
              <p>Find cost-effective AI models.</p>
            </div>
          </div>
        </div>
      </section>
      <WorkloadForm />
      <CostComparison />
    </>
  );
}

export default Home;