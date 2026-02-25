import React from 'react';
import Footer from '../../components/Footer';

const PrivacyPolicy = () => {
  const [expandedSection, setExpandedSection] = React.useState(null);

  const sections = [
    {
      id: 1,
      title: '1. Information We Collect',
      content: 'We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support. This includes your name, email address, phone number, shipping address, and payment information. We also automatically collect certain information about your device and how you interact with our website, including your IP address, browser type, and pages visited.',
    },
    {
      id: 2,
      title: '2. How We Use Your Information',
      content: 'We use the information we collect to provide, maintain, and improve our services, process your orders, send transactional and promotional messages, respond to your inquiries, prevent fraud, and comply with legal obligations. We may also use your information to personalize your experience and provide you with targeted advertising.',
    },
    {
      id: 3,
      title: '3. Information Sharing',
      content: 'We do not sell, trade, or rent your personal information to third parties. We may share your information with service providers who assist us in operating our website and conducting our business, such as payment processors and shipping companies. We may also disclose information when required by law or to protect our rights and safety.',
    },
    {
      id: 4,
      title: '4. Data Security',
      content: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is completely secure. While we strive to protect your information, we cannot guarantee absolute security.',
    },
    {
      id: 5,
      title: '5. Cookies and Tracking Technologies',
      content: 'We use cookies and similar tracking technologies to enhance your experience on our website. These may include session cookies (temporary) and persistent cookies (remain on your device). You can control cookies through your browser settings. Some features of our website may not function properly if cookies are disabled.',
    },
    {
      id: 6,
      title: '6. Your Privacy Rights',
      content: 'Depending on your location, you may have certain rights regarding your personal information, including the right to access, correct, or delete your data. You may also have the right to opt-out of marketing communications. To exercise any of these rights, please contact us at privacy@ecommerce.com. We will respond to your request within 30 days.',
    },
    {
      id: 7,
      title: '7. Third-Party Links',
      content: 'Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party websites before providing your personal information.',
    },
    {
      id: 8,
      title: '8. Children\'s Privacy',
      content: 'Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected information from a child under 13, we will take steps to delete such information and terminate the child\'s account.',
    },
    {
      id: 9,
      title: '9. International Data Transfers',
      content: 'Your information may be transferred to, stored in, and processed in countries other than your country of residence. These countries may have data protection laws that differ from your home country. By using our website, you consent to the transfer of your information to countries outside your country of residence.',
    },
    {
      id: 10,
      title: '10. Changes to This Policy',
      content: 'We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of any material changes by posting the updated policy on our website and updating the "Last Updated" date. Your continued use of our website following the posting of revisions constitutes your acceptance of those changes.',
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Privacy Policy</h1>
          <p className="text-gray-600">Last Updated: February 2026</p>
          <p className="text-gray-600 mt-4">
            We respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
          </p>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                className="text-left text-blue-600 hover:text-blue-800 text-sm"
              >
                → {section.title.split('.')[1].trim()}
              </button>
            ))}
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {sections.map((section) => (
            <div key={section.id} className="bg-white rounded-lg shadow overflow-hidden">
              <button
                onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition"
              >
                <h3 className="text-lg font-semibold text-gray-800">{section.title}</h3>
                <span className="text-2xl text-gray-400">
                  {expandedSection === section.id ? '−' : '+'}
                </span>
              </button>
              {expandedSection === section.id && (
                <div className="px-6 pb-4 border-t border-gray-200 text-gray-700 leading-relaxed">
                  {section.content}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Contact Us</h2>
          <p className="text-gray-600 mb-4">
            If you have any questions about this Privacy Policy or our privacy practices, please contact us:
          </p>
          <div className="space-y-2 text-gray-700">
            <p><strong>Email:</strong> privacy@ecommerce.com</p>
            <p><strong>Phone:</strong> 1-800-123-4567</p>
            <p><strong>Address:</strong> 123 Business Street, New Delhi, India 110001</p>
            <p className="text-sm text-gray-600 mt-4">
              We will respond to all privacy-related inquiries within 30 business days.
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-gray-800 mb-2">🔒 Your Data is Secure</h3>
            <p className="text-sm text-gray-600">
              We use industry-standard encryption and security measures to protect your information.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-gray-800 mb-2">📋 Your Rights Matter</h3>
            <p className="text-sm text-gray-600">
              You have the right to access, correct, or delete your personal information at any time.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-gray-800 mb-2">📢 Transparent Practices</h3>
            <p className="text-sm text-gray-600">
              We communicate clearly about how we collect and use your information.
            </p>
          </div>
        </div>

        {/* Related Links */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">Related Documents:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/terms" className="text-blue-600 hover:text-blue-800 font-semibold">
              Terms & Conditions
            </a>
            <span className="text-gray-400">|</span>
            <a href="/cookies" className="text-blue-600 hover:text-blue-800 font-semibold">
              Cookie Policy
            </a>
            <span className="text-gray-400">|</span>
            <a href="/contact" className="text-blue-600 hover:text-blue-800 font-semibold">
              Contact Us
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
