import React from 'react';
import Footer from '../../components/Footer';

const TermsAndConditions = () => {
  const [expandedSection, setExpandedSection] = React.useState(null);

  const sections = [
    {
      id: 1,
      title: '1. Acceptance of Terms',
      content: 'By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service. We reserve the right to make changes to these terms at any time without notice.',
    },
    {
      id: 2,
      title: '2. Use License',
      content: 'Permission is granted to temporarily download one copy of the materials (information or software) from our website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not: modify or copy the materials; use the materials for any commercial purpose or for any public display; attempt to decompile or reverse engineer any software contained on the website; remove any copyright or other proprietary notations from the materials; or transfer the materials to another person or "mirror" the materials on any other server.',
    },
    {
      id: 3,
      title: '3. Disclaimer',
      content: 'The materials on our website are provided on an "as is" basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.',
    },
    {
      id: 4,
      title: '4. Limitations',
      content: 'In no event shall our company or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website, even if we or our authorized representative has been notified orally or in writing of the possibility of such damage.',
    },
    {
      id: 5,
      title: '5. Product Information and Pricing',
      content: 'We strive to provide accurate descriptions and pricing for all products on our website. However, we do not warrant that product descriptions, pricing, or other content of our website is accurate, complete, reliable, current, or error-free. If a product offered by our website is not as described, your sole remedy is to return it in unused condition. Prices are subject to change without notice, and we reserve the right to limit quantities.',
    },
    {
      id: 6,
      title: '6. Order Acceptance',
      content: 'We reserve the right to refuse or cancel any order. We also reserve the right to limit or prohibit orders that, in our sole judgment, appear to be placed by dealers, resellers, or distributors. All orders are subject to verification and acceptance. We may require additional information or documentation before fulfilling your order.',
    },
    {
      id: 7,
      title: '7. Payment and Billing',
      content: 'You represent that you have the legal right to use any credit card, debit card, or other payment method used to place an order. You authorize us to charge your payment method for the full amount of your order, including all taxes and shipping charges. If the credit card or payment method you provide is declined, your order will be cancelled. You are responsible for all taxes that may apply to your purchase.',
    },
    {
      id: 8,
      title: '8. Shipping and Delivery',
      content: 'We arrange shipping through third-party carriers. Delivery dates provided are estimates and are not guaranteed. We are not liable for delays in delivery caused by carriers or circumstances beyond our control. Risk of loss passes to you upon delivery to the carrier. You are responsible for inspecting products upon delivery and reporting any damage or discrepancies within 48 hours.',
    },
    {
      id: 9,
      title: '9. Returns and Refunds',
      content: 'We accept returns of unused, unopened products within 30 days of purchase. To initiate a return, please contact our customer service team. Refunds will be processed within 5-7 business days of receiving and inspecting the returned product. Shipping costs are non-refundable. Items that have been used, damaged, or are missing components may not be eligible for refund.',
    },
    {
      id: 10,
      title: '10. User Accounts',
      content: 'If you create an account on our website, you are responsible for maintaining the confidentiality of your password and account information. You agree not to share your password or account access with anyone else. You are liable for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.',
    },
    {
      id: 11,
      title: '11. Prohibited Activities',
      content: 'You agree not to use our website to: violate any applicable laws or regulations; infringe upon the intellectual property rights of others; transmit viruses, malware, or any code of destructive nature; engage in harassment, intimidation, or abusive behavior; impersonate any person or entity; or upload, post, or transmit any unlawful, harmful, threatening, abusive, defamatory, obscene, or otherwise objectionable material.',
    },
    {
      id: 12,
      title: '12. Intellectual Property',
      content: 'All content on our website, including text, graphics, logos, images, and software, is the property of our company or our content suppliers and is protected by international copyright laws. You may not reproduce, distribute, or transmit any content without our prior written permission.',
    },
    {
      id: 13,
      title: '13. Third-Party Links',
      content: 'Our website may contain links to third-party websites. We are not responsible for the content, accuracy, or practices of these external sites. Your use of third-party websites is at your own risk and subject to their terms and conditions.',
    },
    {
      id: 14,
      title: '14. Limitation of Liability',
      content: 'To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages, even if we have been advised of the possibility of such damages. Our total liability under these terms shall not exceed the amount you paid for your order.',
    },
    {
      id: 15,
      title: '15. Indemnification',
      content: 'You agree to indemnify, defend, and hold harmless our company, its officers, directors, employees, agents, and suppliers from any claim, demand, loss, liability, or damage arising out of or related to your use of our website, your violation of these terms, or your infringement of any intellectual property or other right of any person or entity.',
    },
    {
      id: 16,
      title: '16. Governing Law',
      content: 'These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts located in New Delhi. If any provision of these terms is found to be invalid or unenforceable, the remaining provisions shall continue in full force and effect.',
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Terms & Conditions</h1>
          <p className="text-gray-600">Last Updated: February 2026</p>
          <p className="text-gray-600 mt-4">
            Please read these terms and conditions carefully before using our website. These terms govern your use of our website and all products offered therein.
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-8 rounded">
          <p className="text-red-800 font-semibold mb-2">⚠️ Important Notice</p>
          <p className="text-red-700 text-sm">
            By accessing and using this website, you agree to comply with all the terms and conditions listed below. If you do not agree to these terms, please do not use our website.
          </p>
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
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Questions About Our Terms?</h2>
          <p className="text-gray-600 mb-4">
            If you have any questions or concerns regarding these terms and conditions, please don't hesitate to contact us:
          </p>
          <div className="space-y-2 text-gray-700">
            <p><strong>Email:</strong> legal@ecommerce.com</p>
            <p><strong>Phone:</strong> 1-800-123-4567</p>
            <p><strong>Address:</strong> 123 Business Street, New Delhi, India 110001</p>
          </div>
        </div>

        {/* Updates Notice */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-800 mb-2">📢 Updates to Terms</h3>
          <p className="text-gray-600 text-sm">
            We may update these terms and conditions at any time. We will notify you of any changes by posting the updated version on our website. Your continued use of the website following the posting of revised terms constitutes your acceptance of such terms.
          </p>
        </div>

        {/* Related Links */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">Related Documents:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/privacy" className="text-blue-600 hover:text-blue-800 font-semibold">
              Privacy Policy
            </a>
            <span className="text-gray-400">|</span>
            <a href="/cookies" className="text-blue-600 hover:text-blue-800 font-semibold">
              Cookie Policy
            </a>
            <span className="text-gray-400">|</span>
            <a href="/returns" className="text-blue-600 hover:text-blue-800 font-semibold">
              Returns Policy
            </a>
          </div>
        </div>

        {/* Acknowledgment */}
        <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
          <p className="text-green-800 text-sm">
            ✓ By using this website, you acknowledge that you have read and understood these terms and conditions and agree to be bound by them.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TermsAndConditions;
