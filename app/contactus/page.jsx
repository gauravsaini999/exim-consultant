import ContactForm from '@/app/components/ContactForm';

export const metadata = {
    title: 'Contact Us',
    description:
        'Get in touch with our DGFT consultants for Advance Authorisation, DFIA, EPCG, RoDTEP, and EODC support.',
};

export default function ContactPage() {
    return (
        <main className="container py-5" style={{ maxWidth: '720px' }}>
            <ContactForm />
        </main>
    );
}