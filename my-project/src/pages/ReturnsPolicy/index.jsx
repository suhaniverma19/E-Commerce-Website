import React from 'react';
import Footer from '../../components/Footer';

const ReturnsPolicy = () => {
  const [expandedSection, setExpandedSection] = React.useState(null);

  const sections = [
    {
      id: 1,
      title: 'Return Eligibility',
      content: 'Products can be returned within 30 days of purchase if they are unused, unopened, and in original packaging. The items must be in saleable condition with all original accessories and documentation included. Items purchased on final sale or from clearance sections are not eligible for returns. Digital products and personalized items cannot be returned.',
    },
    {
      id: 2,
      title: 'How to Initiate a Return',
      content: 'To initiate a return, log into your account and go to "My Orders". Select the order containing the item you wish to return and click "Return Item". You\'ll receive a return authorization number and a prepaid shipping label. Print the label, pack the item securely, and drop it off at any shipping carrier location. Keep your tracking number for reference.',
    },
    {
      id: 3,
      title: 'Return Shipping',
      content: 'We provide prepaid return shipping labels for eligible returns. Simply print the label from your account and attach it to your package. If you prefer to use your own shipping method, you\'re responsible for the cost. We recommend using a tracked shipping method and purchasing insurance for expensive items. Once we receive your return, we\'ll send you a confirmation email.',
    },
    {
      id: 4,
      title: 'Inspection and Processing',
      content: 'When we receive your returned item, we inspect it to ensure it meets our return requirements. This inspection typically takes 5-7 business days. We check for damage, missing parts, and original packaging. If the item does not meet our standards, we may deny the return. You\'ll be notified via email of the inspection results.',
    },
    {
      id: 5,
      title: 'Refund Processing',
      content: 'Once your return is approved, we process the refund to your original payment method. Refunds typically appear within 5-10 business days, depending on your financial institution. If you paid by credit or debit card, the refund will show as a credit on your statement. Original shipping costs are non-refundable.',
    },
    {
      id: 6,
      title: 'Damaged or Defective Products',
      content: 'If you receive a damaged or defective product, contact us within 48 hours with photos of the damage. We may offer a replacement, refund, or store credit at our discretion. For defective items, we do not require a return; you may keep the original item with a replacement sent to you. Document the damage with clear photographs from multiple angles.',
    },
    {
      id: 7,
      title: 'Wrong Item Received',
      content: 'If you received the wrong item, contact us immediately. We will send you the correct item at no charge via prepaid shipping. You can keep the incorrect item while we send the replacement, or return it using our prepaid label. Please report wrong items within 48 hours of delivery for expedited resolution.',
    },
    {
      id: 8,
      title: 'Return Conditions',
      content: 'To qualify for a full refund, items must be: unused and in original condition, in original packaging with all accessories, have all tags attached (for clothing), not show signs of use, and not be damaged due to customer misuse. Items that show any wear, discoloration, or usage will be subject to a restocking fee of 15-30%.',
    },
    {
      id: 9,
      title: 'Restocking Fee',
      content: 'A 15-30% restocking fee may apply to items that have been opened, used, or show signs of wear. Items returned in original, sealed packaging are exempt from restocking fees. Clearance and final sale items are subject to a 50% restocking fee. Defective items and wrong orders are not subject to restocking fees.',
    },
    {
      id: 10,
      title: 'Exchange Requests',
      content: 'If you want to exchange an item for a different size, color, or style, please initiate a return for your original item and place a new order for the desired item. Alternatively, you can contact customer service to arrange a direct exchange, which may save you time and money on shipping.',
    },
    {
      id: 11,
      title: 'Non-Returnable Items',
      content: 'The following items cannot be returned: digital products and software, personalized or custom-made items, items purchased on final sale, opened cosmetics and personal care items, undergarments and swimwear, items with damaged or removed serial numbers, items purchased with discount codes over 50%, and items outside the 30-day return window.',
    },
    {
      id: 12,
      title: 'Return Status Tracking',
      content: 'You can track your return status by logging into your account and checking the "My Returns" section. You\'ll see real-time updates on when your return is received, inspected, and processed. You\'ll also receive email notifications at each stage of the return process.',
    },
    {
      id: 13,
      title: 'Bulk Returns',
      content: 'For returns of 5 or more items from a single order, please contact our customer service team at returns@ecommerce.com. We can arrange a bulk return pickup at your location to save time and shipping costs. Bulk returns may take longer to process due to our inspection procedures.',
    },
    {
      id: 14,
      title: 'International Returns',
      content: 'International shipment returns are handled on a case-by-case basis. Return shipping costs from international locations are typically the responsibility of the customer. Please contact our support team for specific instructions on returning items from outside India. Customs and import duties are not refunded.',
    },
    {
      id: 15,
      title: 'Contact Us',
      content: 'For questions about returns or to initiate a return, contact our customer service team: Email: returns@ecommerce.com | Phone: 1-800-123-4567 | Support Hours: Mon-Fri 9 AM - 6 PM | Return Address: 456 Returns Center, New Delhi, India 110002',
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Returns & Refund Policy</h1>
          <p className="text-gray-600">Hassle-Free Returns Within 30 Days</p>
          <p className="text-gray-600 mt-4">
            We stand behind our products. If you're not completely satisfied with your purchase, we make it easy to return items and receive a refund.
          </p>
        </div>

        {/* Quick Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <p className="text-3xl font-bold text-green-600 mb-2">30 Days</p>
            <p className="text-gray-600">Return window from purchase</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-3xl font-bold text-blue-600 mb-2">Free</p>
            <p className="text-gray-600">Return shipping with label</p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <p className="text-3xl font-bold text-purple-600 mb-2">5-7 Days</p>
            <p className="text-gray-600">Refund processing time</p>
          </div>
        </div>

        {/* Return Process Steps */}
        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Easy 4-Step Return Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Initiate Return</h3>
              <p className="text-sm text-gray-600">Go to My Orders and request return</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Ship Item</h3>
              <p className="text-sm text-gray-600">Use prepaid label to return</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">We Inspect</h3>
              <p className="text-sm text-gray-600">Item checked for condition</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Get Refund</h3>
              <p className="text-sm text-gray-600">Refund to original payment</p>
            </div>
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

        {/* FAQ Section */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">❓ Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <p className="font-semibold text-gray-800">What if the item is partially used?</p>
              <p className="text-gray-600 text-sm">Partially used items are subject to a 15-30% restocking fee. Unopened items in original packaging are fully refundable.</p>
            </div>
            <div>
              <p className="font-semibold text-gray-800">Can I return an item without a receipt?</p>
              <p className="text-gray-600 text-sm">Yes, if you have your order ID. Log into your account to find your order and initiate the return process.</p>
            </div>
            <div>
              <p className="font-semibold text-gray-800">How long does refund take?</p>
              <p className="text-gray-600 text-sm">Refunds usually appear within 5-10 business days after we approve your return. ATM/Debit card refunds may take longer.</p>
            </div>
          </div>
        </div>

        {/* Support Section */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Need Help with Your Return?</h2>
          <p className="text-gray-600 mb-4">
            Our customer service team is ready to assist you with any return or refund questions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="font-semibold text-gray-800 mb-2">📧 Email Support</p>
              <p className="text-gray-600 text-sm">returns@ecommerce.com</p>
              <p className="text-gray-500 text-xs mt-1">Response within 24 hours</p>
            </div>
            <div>
              <p className="font-semibold text-gray-800 mb-2">📞 Phone Support</p>
              <p className="text-gray-600 text-sm">1-800-123-4567</p>
              <p className="text-gray-500 text-xs mt-1">Mon-Fri 9 AM - 6 PM</p>
            </div>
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
            <a href="/privacy" className="text-blue-600 hover:text-blue-800 font-semibold">
              Privacy Policy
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

export default ReturnsPolicy;
