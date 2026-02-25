import React from 'react';
import Footer from '../../components/Footer';

const HelpCenter = () => {
  const [expandedId, setExpandedId] = React.useState(null);

  const helpCategories = [
    {
      id: 1,
      title: 'Getting Started',
      icon: '🚀',
      items: [
        { question: 'How do I create an account?', answer: 'Click on the Register button on the top right, fill in your details, and verify your email.' },
        { question: 'How do I reset my password?', answer: 'Go to Login page, click "Forgot Password", enter your email, and follow the instructions sent to your email.' },
        { question: 'Can I change my account details?', answer: 'Yes, go to your Profile page to update your name, email, and other information.' },
      ]
    },
    {
      id: 2,
      title: 'Shopping & Orders',
      icon: '🛍️',
      items: [
        { question: 'How do I place an order?', answer: 'Add products to your cart, proceed to checkout, enter shipping details, and complete payment.' },
        { question: 'Can I track my order?', answer: 'Yes, go to Orders page in your profile to track all your orders in real-time.' },
        { question: 'How do I cancel an order?', answer: 'Orders can be cancelled within 1 hour of placement. Refunds are processed within 5-7 business days.' },
        { question: 'What payment methods do you accept?', answer: 'We accept Credit Cards, Debit Cards, UPI, and Digital Wallets.' },
      ]
    },
    {
      id: 3,
      title: 'Returns & Refunds',
      icon: '↩️',
      items: [
        { question: 'What is your return policy?', answer: 'We offer 30-day returns on unused products in original packaging. Some categories may have exceptions.' },
        { question: 'How do I initiate a return?', answer: 'Go to your order details and click "Return Item". Fill in the reason and follow the steps.' },
        { question: 'When will I get my refund?', answer: 'After we receive and process your return, refunds are credited within 5-7 business days.' },
      ]
    },
    {
      id: 4,
      title: 'Shipping & Delivery',
      icon: '📦',
      items: [
        { question: 'Do you offer free shipping?', answer: 'Yes, free shipping on orders above ₹500. Standard delivery takes 3-5 business days.' },
        { question: 'Can I change my delivery address?', answer: 'Yes, but only if the order hasn\'t been dispatched yet. Contact support immediately if needed.' },
        { question: 'Do you ship internationally?', answer: 'Currently, we offer shipping within India only. International shipping is coming soon!' },
      ]
    },
    {
      id: 5,
      title: 'Products & Prices',
      icon: '💰',
      items: [
        { question: 'Why did the price change?', answer: 'Prices may fluctuate based on demand and availability. You\'ll always see the current price at checkout.' },
        { question: 'Are the products authentic?', answer: 'Yes, all products sold on our platform are genuine and verified by our team.' },
        { question: 'Do you have size or color availability?', answer: 'Check the product details page for available sizes, colors, and stock information.' },
      ]
    },
    {
      id: 6,
      title: 'Account & Security',
      icon: '🔒',
      items: [
        { question: 'Is my data safe?', answer: 'Yes, we use industry-standard encryption and security measures to protect your data.' },
        { question: 'How do I delete my account?', answer: 'Go to Settings in your Profile and click "Delete Account". This action is permanent.' },
        { question: 'What should I do if my account is hacked?', answer: 'Change your password immediately and contact our support team with details.' },
      ]
    },
  ];

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Help Center</h1>
          <p className="text-gray-600 text-lg">Find answers to common questions and get support</p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <input
            type="text"
            placeholder="Search help topics..."
            className="w-full border-2 border-blue-500 rounded-lg px-6 py-3 focus:outline-none focus:border-blue-600"
          />
        </div>

        {/* Help Categories */}
        <div className="space-y-6">
          {helpCategories.map((category) => (
            <div key={category.id} className="bg-white rounded-lg shadow overflow-hidden">
              <button
                onClick={() => toggleExpand(category.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{category.icon}</span>
                  <h2 className="text-xl font-semibold text-gray-800">{category.title}</h2>
                </div>
                <span className="text-2xl text-gray-600">
                  {expandedId === category.id ? '−' : '+'}
                </span>
              </button>

              {expandedId === category.id && (
                <div className="px-6 py-4 border-t border-gray-200 space-y-4">
                  {category.items.map((item, index) => (
                    <div key={index} className="pb-4 border-b border-gray-100 last:border-b-0">
                      <h3 className="font-semibold text-gray-800 mb-2">{item.question}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg shadow p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Still need help?</h2>
          <p className="mb-6 text-blue-100">
            Our support team is here to help you 24/7. Reach out to us anytime!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Contact Support
            </a>
            <a href="mailto:v.sejal6219@gmail.com" className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
              Email Us
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HelpCenter;
