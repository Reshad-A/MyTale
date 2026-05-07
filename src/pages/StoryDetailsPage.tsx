import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { WizardStepper } from '../components/WizardStepper';
import { products } from '../data/products';
import { useWizardStore } from '../store/useWizardStore';
import type { Locale } from '../types/content';
import type { StoryDetails } from '../types/wizard';

type StoryDetailsPageProps = {
  locale: Locale;
};

export function StoryDetailsPage({ locale }: StoryDetailsPageProps) {
  const { productSlug } = useParams();
  const navigate = useNavigate();
  const product = products.find((entry) => entry.slug === productSlug);
  const storyDetails = useWizardStore((state) => state.storyDetails);
  const setSelectedProductSlug = useWizardStore((state) => state.setSelectedProductSlug);
  const setStoryDetails = useWizardStore((state) => state.setStoryDetails);

  const { register, handleSubmit } = useForm<StoryDetails>({
    defaultValues: {
      ...storyDetails,
      language: storyDetails.language || locale,
    },
  });

  if (!product || !productSlug) {
    return <Navigate replace to={`/${locale}/books`} />;
  }

  const copy = product.translations[locale];

  const onSubmit = (values: StoryDetails) => {
    setSelectedProductSlug(productSlug);
    setStoryDetails(values);
    navigate(`/${locale}/create/${productSlug}/photos`);
  };

  return (
    <>
      <Helmet>
        <title>{copy.title} | Story Details | MyTale</title>
      </Helmet>
      <section className="wizard-shell">
        <WizardStepper currentStep={1} />
        <div className="wizard-layout">
          <form className="wizard-card" onSubmit={handleSubmit(onSubmit)}>
            <span className="eyebrow">Step 1 of 4</span>
            <h1>Start the story before asking for signup</h1>
            <p>Keep the form light. The goal is to help families begin the preview with minimal friction.</p>
            <div className="wizard-form-grid">
              <label>
                Child first name
                <input placeholder="Ali" required {...register('childName')} />
              </label>
              <label>
                Current age
                <select required {...register('age')}>
                  <option value="">Select age</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                </select>
              </label>
              <label>
                Gender or character style
                <select {...register('gender')}>
                  <option value="neutral">Neutral</option>
                  <option value="male">Boy</option>
                  <option value="female">Girl</option>
                </select>
              </label>
              <label>
                Birth month
                <select required {...register('birthMonth')}>
                  <option value="">Select month</option>
                  <option value="January">January</option>
                  <option value="February">February</option>
                  <option value="March">March</option>
                  <option value="April">April</option>
                  <option value="May">May</option>
                  <option value="June">June</option>
                  <option value="July">July</option>
                  <option value="August">August</option>
                  <option value="September">September</option>
                  <option value="October">October</option>
                  <option value="November">November</option>
                  <option value="December">December</option>
                </select>
              </label>
              <label>
                Your relationship to the child
                <select required {...register('relationship')}>
                  <option value="">Select relationship</option>
                  <option value="Parent/Guardian">Parent/Guardian</option>
                  <option value="Grandparent">Grandparent</option>
                  <option value="Aunt/Uncle">Aunt/Uncle</option>
                  <option value="Family Friend">Family Friend</option>
                </select>
              </label>
              <label>
                Giver name
                <input placeholder="Sara" required {...register('giverName')} />
              </label>
              <label>
                Story language
                <select required {...register('language')}>
                  <option value="en">English</option>
                  <option value="fr">Francais</option>
                  <option value="ar">العربية</option>
                  <option value="fa">فارسی</option>
                </select>
              </label>
              <label className="wizard-form-grid__full">
                Dedication message
                <textarea placeholder="For the brightest little dreamer in our family." rows={4} {...register('dedication')} />
              </label>
            </div>
            <div className="wizard-actions">
              <Link className="button button--secondary" to={`/${locale}/books/${product.slug}`}>
                Back to book
              </Link>
              <button className="button button--primary" type="submit">
                Next: Upload Photos
              </button>
            </div>
          </form>
          <aside className="wizard-card wizard-card--aside">
            <img alt={copy.title} className="wizard-cover" src={product.cover} />
            <h2>{copy.title}</h2>
            <p>{copy.description}</p>
            <ul className="bullet-list">
              <li>No account required before preview.</li>
              <li>Mobile-first form layout.</li>
              <li>Arabic and Farsi stay RTL-ready later in the flow.</li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
