import { FAQ_LIST, IMG } from '../data';
import { useChat } from '../chat/ChatProvider';
import Page from '../components/Page';
import PageHeader from '../components/PageHeader';
import Faqs from '../components/Faqs';
import CTA from '../components/CTA';
import { Icon } from '../components/ui';

export default function FaqPage() {
  const chat = useChat();
  return (
    <Page title="FAQs">
      <PageHeader
        eyebrow="FAQs"
        title={
          <>
            Questions, <em>answered</em>
          </>
        }
        text="Appointments, walk-ins, insurance, dental emergencies and more."
        image={IMG.doctor}
      />
      <section className="m-section">
        <div className="m-wrap m-narrow">
          <Faqs items={FAQ_LIST} />
          <div className="m-ask" data-anim="up">
            <div>
              <strong>Still have a question?</strong>
              <span>Ask us — we’re happy to help.</span>
            </div>
            <button className="m-btn m-btn--red" onClick={() => chat.open()}>
              Ask a question <Icon name="chat" size={17} />
            </button>
          </div>
        </div>
      </section>
      <CTA title="Ready when you are." em="Book your visit." />
    </Page>
  );
}
