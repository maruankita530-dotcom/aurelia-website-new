import React, { useState } from 'react';
import { Check, Trash2, ArrowRight } from 'lucide-react';
import { HANDBAGS, formatPrice } from '../data/catalog';
import { EnquiryItem, PageRoute, SubmittedEnquiry } from '../types';
import { ProductMedia } from './ProductMedia';
import { InternalLink } from './InternalLink';

interface ContactViewProps {
  enquiryItems: EnquiryItem[];
  submittedEnquiries: SubmittedEnquiry[];
  onNavigate: (route: PageRoute, options?: { category?: string; articleId?: string }) => void;
  onRemoveItem: (bagId: string, colorway: string) => void;
  onBrowseShop: () => void;
  onSubmitEnquiry: (enquiry: SubmittedEnquiry) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  enquiryItems,
  submittedEnquiries,
  onNavigate,
  onRemoveItem,
  onSubmitEnquiry,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [appointmentType, setAppointmentType] = useState('Private Catalogue Enquiry');
  const [preferredSalon, setPreferredSalon] = useState('Virtual Video Salon');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [latestConfirmation, setLatestConfirmation] = useState<SubmittedEnquiry | null>(null);

  const enrichedItems = enquiryItems
    .map((item) => {
      const bag = HANDBAGS.find((b) => b.id === item.bagId);
      return bag ? { ...item, bag } : null;
    })
    .filter((entry): entry is EnquiryItem & { bag: NonNullable<(typeof HANDBAGS)[number]> } => Boolean(entry));

  const estimatedTotal = enrichedItems.reduce(
    (sum, item) => sum + item.bag.price * item.quantity,
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const refNumber = `AUR-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const record: SubmittedEnquiry = {
      reference: refNumber,
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      appointmentType,
      preferredSalon,
      preferredDate,
      notes: notes.trim(),
      items: enrichedItems.map((i) => ({
        bagName: i.bag.name,
        colorway: i.colorway,
        quantity: i.quantity,
        price: i.bag.price,
      })),
      estimatedTotal,
    };

    onSubmitEnquiry(record);
    setLatestConfirmation(record);
    setName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
    setNotes('');
  };

  return (
    <section id="enquiry" className="py-14 lg:py-20 px-page-margin">
      <div className="max-w-6xl mx-auto">
        <div className="pb-10 border-b border-outline-variant max-w-3xl">
          <p className="font-body text-label-sm uppercase tracking-[0.16em] text-primary mb-2">
            Concierge &amp; Appointments
          </p>
          <h1 className="font-headline text-[38px] md:text-[52px] font-medium leading-[1.08] text-on-surface text-balance">
            Contact &amp; Private Handbag Enquiry
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant mt-3 leading-relaxed">
            Reserve a silhouette, request complimentary Tuscan leather swatches, or arrange a private viewing in Paris, London, or online.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Form or Confirmation */}
          <div className="lg:col-span-7">
            {latestConfirmation ? (
              <div className="p-8 bg-surface-container-low border border-outline-variant rounded-sm space-y-5">
                <div className="inline-flex items-center gap-2 text-primary font-body text-label-sm uppercase tracking-[0.14em]">
                  <Check className="w-4 h-4" strokeWidth={2} />
                  <span>Enquiry Received</span>
                </div>
                <h2 className="font-headline text-[32px] font-medium text-on-surface leading-snug">
                  Thank you, {latestConfirmation.name}.
                </h2>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  Our Paris concierge has logged your request under reference{' '}
                  <span className="font-medium text-on-surface tabular-nums">
                    {latestConfirmation.reference}
                  </span>{' '}
                  and will reply to <span className="text-on-surface">{latestConfirmation.email}</span> within one business day.
                </p>

                <dl className="divide-y divide-outline-variant/60 border-y border-outline-variant/60 text-body-sm">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-on-surface-variant">Enquiry Type</dt>
                    <dd className="text-on-surface">{latestConfirmation.appointmentType}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-on-surface-variant">Preferred Salon</dt>
                    <dd className="text-on-surface">{latestConfirmation.preferredSalon}</dd>
                  </div>
                  {latestConfirmation.preferredDate && (
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-on-surface-variant">Requested Date</dt>
                      <dd className="text-on-surface tabular-nums">{latestConfirmation.preferredDate}</dd>
                    </div>
                  )}
                  {latestConfirmation.items.length > 0 && (
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-on-surface-variant">Pieces Included</dt>
                      <dd className="text-on-surface text-right">
                        {latestConfirmation.items.map((it) => `${it.quantity}× ${it.bagName} (${it.colorway})`).join(', ')}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setLatestConfirmation(null)}
                    className="px-5 py-2.5 bg-primary text-on-primary font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:bg-chocolate-brown transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                  <InternalLink
                    route="shop"
                    onNavigate={onNavigate}
                    className="px-5 py-2.5 border border-outline-variant text-on-surface font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:border-primary hover:text-primary transition-colors"
                  >
                    Return to Catalogue
                  </InternalLink>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {error && (
                  <p role="alert" className="p-3 bg-surface-container border border-error/40 text-error font-body text-body-sm rounded-sm">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="enq-name" className="block font-body text-label-sm uppercase tracking-[0.12em] text-on-surface-variant mb-2">
                      Full Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Claire Moreau"
                      required
                      className="w-full bg-surface border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline/70 focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-email" className="block font-body text-label-sm uppercase tracking-[0.12em] text-on-surface-variant mb-2">
                      Email Address *
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="claire@example.com"
                      required
                      className="w-full bg-surface border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline/70 focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="enq-phone" className="block font-body text-label-sm uppercase tracking-[0.12em] text-on-surface-variant mb-2">
                      Telephone (Optional)
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+33 1 42 68 00 00"
                      className="w-full bg-surface border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline/70 focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-date" className="block font-body text-label-sm uppercase tracking-[0.12em] text-on-surface-variant mb-2">
                      Preferred Date (Optional)
                    </label>
                    <input
                      id="enq-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-surface border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="enq-type" className="block font-body text-label-sm uppercase tracking-[0.12em] text-on-surface-variant mb-2">
                      Enquiry Format
                    </label>
                    <select
                      id="enq-type"
                      value={appointmentType}
                      onChange={(e) => setAppointmentType(e.target.value)}
                      className="w-full bg-surface border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary cursor-pointer"
                    >
                      <option>Private Catalogue Enquiry</option>
                      <option>In-Salon Fitting Appointment</option>
                      <option>Complimentary Leather Swatches</option>
                      <option>Bespoke Strap or Monogram Request</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="enq-salon" className="block font-body text-label-sm uppercase tracking-[0.12em] text-on-surface-variant mb-2">
                      Salon Location
                    </label>
                    <select
                      id="enq-salon"
                      value={preferredSalon}
                      onChange={(e) => setPreferredSalon(e.target.value)}
                      className="w-full bg-surface border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary cursor-pointer"
                    >
                      <option>Virtual Video Salon</option>
                      <option>Paris — 14 Rue de Saintonge</option>
                      <option>London — 22 Mount Row, Mayfair</option>
                      <option>Florence — Via dei Fossi 19</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="enq-notes" className="block font-body text-label-sm uppercase tracking-[0.12em] text-on-surface-variant mb-2">
                    Message &amp; Sizing Notes
                  </label>
                  <textarea
                    id="enq-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred leather tones, strap drop adjustments, or gifting details..."
                    className="w-full bg-surface border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline/70 focus:outline-none focus:border-primary resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-on-primary font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:bg-chocolate-brown transition-colors cursor-pointer"
                >
                  <span>Send Private Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Right: Selected Enquiry List Summary + Recent Requests */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="p-6 bg-surface-container-low border border-outline-variant rounded-sm">
              <h2 className="font-body text-label-md uppercase tracking-[0.14em] text-primary mb-4">
                Your Selected Pieces ({enrichedItems.reduce((s, i) => s + i.quantity, 0)})
              </h2>

              {enrichedItems.length === 0 ? (
                <div className="py-4 space-y-3">
                  <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                    No luxury handbags selected yet. You may still submit a general enquiry, or review our{' '}
                    <InternalLink route="journal" onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:text-on-surface">
                      styling and care journal
                    </InternalLink>{' '}
                    before adding pieces.
                  </p>
                  <InternalLink
                    route="shop"
                    onNavigate={onNavigate}
                    className="inline-block font-body text-label-sm uppercase tracking-[0.12em] text-primary border-b border-primary pb-0.5"
                  >
                    Browse Boutique Catalogue
                  </InternalLink>
                </div>
              ) : (
                <>
                  <ul className="divide-y divide-outline-variant/60">
                    {enrichedItems.map((item) => (
                      <li key={`${item.bagId}-${item.colorway}`} className="py-3.5 flex gap-3.5 items-center">
                        <div className="w-16 h-20 shrink-0 overflow-hidden rounded-sm border border-outline-variant bg-surface">
                          <ProductMedia bag={item.bag} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-headline text-[18px] text-on-surface truncate leading-snug">
                            {item.bag.name}
                          </p>
                          <p className="font-body text-[12px] text-on-surface-variant">
                            {item.colorway} · Qty {item.quantity}
                          </p>
                          <p className="font-body text-[13px] text-on-surface tabular-nums mt-0.5">
                            {formatPrice(item.bag.price * item.quantity)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.bagId, item.colorway)}
                          aria-label={`Remove ${item.bag.name}`}
                          className="p-1.5 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-4 border-t border-outline-variant flex items-baseline justify-between">
                    <span className="font-body text-label-sm uppercase tracking-[0.12em] text-on-surface-variant">
                      Estimated Total
                    </span>
                    <span className="font-body text-[18px] font-medium text-on-surface tabular-nums">
                      {formatPrice(estimatedTotal)}
                    </span>
                  </div>
                </>
              )}
            </div>

            {submittedEnquiries.length > 0 && (
              <div className="pt-2 space-y-3">
                <h3 className="font-body text-label-sm uppercase tracking-[0.14em] text-on-surface-variant">
                  Recent Saved Requests
                </h3>
                <ul className="divide-y divide-outline-variant/60 border-y border-outline-variant/60">
                  {submittedEnquiries.slice(0, 3).map((rec) => (
                    <li key={rec.reference} className="py-3 text-body-sm">
                      <div className="flex justify-between gap-2">
                        <span className="font-medium text-on-surface tabular-nums">{rec.reference}</span>
                        <span className="text-on-surface-variant">{rec.createdAt}</span>
                      </div>
                      <p className="text-on-surface-variant text-[12px] mt-0.5">
                        {rec.appointmentType} · {rec.preferredSalon}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {/* Helpful Concierge & Appointment Notes */}
        <div className="mt-16 pt-10 border-t border-outline-variant grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h2 className="font-headline text-[24px] font-medium text-on-surface leading-snug">
              What to Expect After Enquiring
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
              Submit your preferred silhouettes, colourways, or questions using the form above. Our concierge reviews sizing, strap-drop comfort, and current small-batch availability and replies clearly with recommended next steps for private appointments or video consultations.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-headline text-[24px] font-medium text-on-surface leading-snug">
              Leather Swatches &amp; Care Advice
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
              Unsure between vegetable-tanned bridle leather, box calfskin, or soft sage Italian suede? Request material comparisons and care instructions before reserving a piece, or explore our{' '}
              <InternalLink route="journal" onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:text-on-surface">
                handbag styling and care guides
              </InternalLink>{' '}
              for storage and patina advice.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-headline text-[24px] font-medium text-on-surface leading-snug">
              Exploring the Archive First
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
              If you are still comparing everyday shoulder bags, structured top-handles, linen totes, or silk evening clutches, browse our{' '}
              <InternalLink route="shop" onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:text-on-surface">
                seven signature silhouettes
              </InternalLink>
              , view curated palettes in{' '}
              <InternalLink route="collections" onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:text-on-surface">
                Collections
              </InternalLink>
              , or visit our{' '}
              <InternalLink route="about" onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:text-on-surface">
                Atelier About page
              </InternalLink>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
