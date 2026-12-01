import { Link } from 'react-router-dom';
import Page from '../components/Page';
import { Icon } from '../components/ui';

export default function NotFound() {
  return (
    <Page title="Page not found">
      <section className="m-404">
        <div className="m-wrap">
          <p className="m-404__code" aria-hidden="true">
            4<span>0</span>4
          </p>
          <h1 className="m-title">
            This page took a <em>sick day.</em>
          </h1>
          <Link to="/" className="m-btn m-btn--red">
            Back to home <Icon name="arrow" size={18} />
          </Link>
        </div>
      </section>
    </Page>
  );
}
