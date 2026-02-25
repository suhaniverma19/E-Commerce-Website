import React from 'react';
import Footer from '../../components/Footer';

const CookiePolicy = () => {
  const [expandedSection, setExpandedSection] = React.useState(null);

  const sections = [
    {
      id: 1,
      title: 'What Are Cookies?',
      content: 'Cookies are small text files that are stored on your device when you visit a website. They contain information about your browsing activity and preferences. Cookies can be session cookies (which expire when you close your browser) or persistent cookies (which remain on your device for a set period of time). They serve various purposes including storing your login information, remembering your preferences, and tracking your browsing behavior.',
    },
    {
      id: 2,
      title: 'Types of Cookies We Use',
      content: `Essential Cookies: These cookies are necessary for the website to function properly. They enable core functionality such as user login, shopping cart management, and payment processing. You cannot opt out of essential cookies as the website would not function without them.

Performance Cookies: These cookies help us understand how visitors interact with our website. They collect data about which pages are visited, how long visitors stay, and what products are viewed. This information helps us improve our website\'s performance and user experience.

Functional Cookies: These cookies remember your choices and preferences, such as your language preference, login information, and customization settings. They enhance your browsing experience by providing a more personalized interface.

Marketing Cookies: These cookies track your browsing behavior across different websites and are used to deliver targeted advertisements. They help us understand your interests so we can show you more relevant products and services.`,
    },
    {
      id: 3,
      title: 'How We Use Cookies',
      content: 'We use cookies for several purposes: to authenticate users and prevent fraud, to remember your preferences and settings, to analyze website traffic and performance, to deliver personalized content and recommendations, to enable social media features, and to track the effectiveness of marketing campaigns. None of these uses involve selling your data to third parties.',
    },
    {
      id: 4,
      title: 'Third-Party Cookies',
      content: 'Our website may contain cookies from third-party services such as Google Analytics, social media platforms, and advertising networks. These third parties use cookies to track your behavior and deliver personalized advertising. We have limited control over these cookies. For more information about how these services use cookies, please visit their privacy policies.',
    },
    {
      id: 5,
      title: 'Cookie Consent',
      content: 'When you first visit our website, we display a cookie consent banner. By accepting this banner or continuing to browse our website, you consent to the use of cookies as described in this policy. You can withdraw your consent at any time by adjusting your cookie preferences in your browser settings.',
    },
    {
      id: 6,
      title: 'Managing Your Cookie Preferences',
      content: 'Most web browsers allow you to control cookies through their settings. You can accept or reject cookies, or set your browser to alert you when cookies are being sent. You can also delete cookies that have already been stored on your device. However, blocking or deleting cookies may affect your ability to use certain features of our website. If you disable essential cookies, you may not be able to log in or make purchases.',
    },
    {
      id: 7,
      title: 'Specific Cookie Information',
      content: `Session ID Cookie: Stores your session information while you browse our website.
Login Cookie: Remembers your login credentials for your account.
Cart Cookie: Keeps track of items in your shopping cart.
Preference Cookie: Remembers your language, currency, and display preferences.
Analytics Cookie: Tracks pages visited, time on site, and bounce rate.
Advertising Cookie: Personalizes advertisements based on your browsing behavior.
Social Media Cookie: Enables social sharing and integration with social platforms.`,
    },
    {
      id: 8,
      title: 'Do Not Track (DNT)',
      content: 'Some browsers include a "Do Not Track" feature. Currently, there is no industry standard for recognizing DNT signals. Our website does not currently respond to DNT browser signals. However, you can use other tools to control cookies and online tracking, such as browser settings and opt-out features provided by third parties.',
    },
    {
      id: 9,
      title: 'Cookie Retention',
      content: 'We retain cookies for different periods depending on their purpose. Essential and functional cookies are retained for as long as you use our website and for a reasonable period afterward. Performance and marketing cookies are typically retained for up to 24 months. You can manually delete cookies at any time through your browser settings.',
    },
    {
      id: 10,
      title: 'International Users',
      content: 'If you are located in the European Union, you have additional rights under the GDPR regarding cookies. We comply with all applicable data protection regulations. You have the right to access, correct, or delete cookies. If you have any concerns about our cookie practices, please contact our privacy team.',
    },
    {
      id: 11,
      title: 'Changes to This Policy',
      content: 'We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or other factors. We will notify you of significant changes by posting the updated policy on our website. Your continued use of our website following the posting of revisions constitutes your acceptance of those changes.',
    },
    {
      id: 12,
      title: 'Contact Us',
      content: 'If you have any questions or concerns about our use of cookies, please contact us at privacy@ecommerce.com or 1-800-123-4567. We are happy to provide more information about our cookie practices and answer any questions you may have.',
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Cookie Policy</h1>
          <p className="text-gray-600">Last Updated: February 2026</p>
          <p className="text-gray-600 mt-4">
            This Cookie Policy explains how we use cookies and similar technologies on our website to enhance your experience and analyze website performance.
          </p>
        </div>

        {/* Quick Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2">🔐 Essential</h3>
            <p className="text-sm text-gray-600">Necessary for website function</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2">📊 Analytics</h3>
            <p className="text-sm text-gray-600">Analyze usage patterns</p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2">⚙️ Functional</h3>
            <p className="text-sm text-gray-600">Remember preferences</p>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2">📢 Marketing</h3>
            <p className="text-sm text-gray-600">Personalized ads</p>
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
                <div className="px-6 pb-4 border-t border-gray-200 text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {section.content}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Consent Management */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">🍪 Manage Your Cookie Preferences</h2>
          <p className="text-gray-600 mb-4">
            You can control which cookies are stored on your device by adjusting your preferences below. However, please note that disabling essential cookies may affect the functionality of our website.
          </p>
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-white p-4 rounded border border-gray-200">
              <div>
                <p className="font-semibold text-gray-800">Essential Cookies</p>
                <p className="text-sm text-gray-600">Required for website functionality</p>
              </div>
              <input type="checkbox" checked disabled className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between bg-white p-4 rounded border border-gray-200">
              <div>
                <p className="font-semibold text-gray-800">Functional Cookies</p>
                <p className="text-sm text-gray-600">Remember your preferences</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between bg-white p-4 rounded border border-gray-200">
              <div>
                <p className="font-semibold text-gray-800">Analytics Cookies</p>
                <p className="text-sm text-gray-600">Help us improve our website</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between bg-white p-4 rounded border border-gray-200">
              <div>
                <p className="font-semibold text-gray-800">Marketing Cookies</p>
                <p className="text-sm text-gray-600">Personalized advertisements</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
          </div>
          <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
            Save Preferences
          </button>
        </div>

        {/* Browser Settings Help */}
        <div className="mt-8 bg-gray-100 rounded-lg p-6">
          <h3 className="font-semibold text-gray-800 mb-4">🌐 How to Manage Cookies in Your Browser</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <p><strong>Chrome:</strong> Settings → Privacy and Security → Cookies and other site data</p>
            <p><strong>Firefox:</strong> Preferences → Privacy & Security → Cookies and Site Data</p>
            <p><strong>Safari:</strong> Preferences → Privacy → Cookies and website data</p>
            <p><strong>Edge:</strong> Settings → Privacy and Services → Clear browsing data</p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Questions About Cookies?</h2>
          <p className="text-gray-600 mb-4">
            If you have any questions about our cookie practices or this policy, please contact us:
          </p>
          <div className="space-y-2 text-gray-700">
            <p><strong>Email:</strong> privacy@ecommerce.com</p>
            <p><strong>Phone:</strong> 1-800-123-4567</p>
          </div>
        </div>

        {/* Related Links */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">Related Documents:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/privacy" className="text-blue-600 hover:text-blue-800 font-semibold">
              Privacy Policy
            </a>
            <span className="text-gray-400">|</span>
            <a href="/terms" className="text-blue-600 hover:text-blue-800 font-semibold">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CookiePolicy;
