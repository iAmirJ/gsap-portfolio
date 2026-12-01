import { clientFaq } from "./clientFaq";
import { PROJECTS } from "./portfolioData";

export default function ClientQuestions() {
  return <section className="swe-section" aria-labelledby="client-questions">
    <div className="swe-container">
      <h2 id="client-questions" className="swe-section-title">Questions about working with Aamir</h2>
      {clientFaq.map(faq => <details className="client-question" key={faq.short}>
        <summary>{faq.question}</summary>
        <p>{faq.answer}</p>
        {faq.links.map(id => <a key={id} href={"/projects/" + id}>{PROJECTS.find(p => p.id === id)?.title}</a>)}
      </details>)}
    </div>
  </section>;
}
