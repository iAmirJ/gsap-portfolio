import { clientFaq } from "./clientFaq";
import { PROJECTS } from "./portfolioData";

export default function ClientQuestions() {
  return <section className="swe-section" aria-labelledby="client-questions">
    <div className="swe-container">
      <h2 id="client-questions" className="swe-section-title">Questions about working with Aamir</h2>
      <details className="client-question">
        <summary>Can Aamir build a tool that answers questions from my documents?</summary>
        <p>In Enterprise Book Analyzer, Aamir built a search workflow that retrieves passages from book chapters and cites them in the answer. For a similar project, share an example document and a question your users need answered.</p>
        <a href="/projects/book-rag">Explore the Enterprise Book Analyzer case study</a>
      </details>
      <details className="client-question">
        <summary>Has Aamir built software for sales teams?</summary>
        <p>His MGC Sales Assistant answers pricing questions from company documents, detects duplicate leads in the CRM, and uses a machine learning model to score new leads.</p>
        <a href="/projects/mgc-sales">See how the MGC Sales Assistant works</a>
      </details>
      {clientFaq.map(faq => <details className="client-question" key={faq.short}>
        <summary>{faq.question}</summary>
        <p>{faq.answer}</p>
        {faq.links.map(id => <a key={id} href={"/projects/" + id}>{PROJECTS.find(p => p.id === id)?.title}</a>)}
      </details>)}
    </div>
  </section>;
}
