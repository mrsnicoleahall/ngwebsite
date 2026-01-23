
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { 
  Shield, Lock, FileText, Globe, Users, Database, LayoutGrid, Eye,
  FileStack, Share2, MessageSquare, UserCheck, Send, Plane, Clock, Mail
} from 'lucide-react';

const PrivacyPolicyPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const tableData = [
    {
      type: "Paid Account Holder Data",
      details: "Name, email, phone, company, billing address, payment method, account preferences, usage data.",
      source: "Directly from you when you register or purchase services.",
      purpose: "Account management, billing, service delivery, and communication regarding your subscription.",
      legal: "Performance of Contract"
    },
    {
      type: "Operation Data",
      details: "IP address, device type, browser type, operating system, access times, pages visited, features used, meeting duration, participant count.",
      source: "Automatically collected via logs and telemetry when you use our services.",
      purpose: "Service optimization, troubleshooting, security monitoring, and product analytics.",
      legal: "Legitimate Interests"
    },
    {
      type: "Support and Feedback Data",
      details: "Support tickets, feedback forms, chat logs, survey responses.",
      source: "Directly from you when you contact support or participate in surveys.",
      purpose: " resolving technical issues, improving customer service, and product development.",
      legal: "Legitimate Interests / Performance of Contract"
    },
    {
      type: "Approximate Location",
      details: "Derived from IP address (Country, City, Region).",
      source: "Inferred from your connection information.",
      purpose: "Content localization, security compliance, and regional analytics.",
      legal: "Legitimate Interests"
    },
    {
      type: "Persistent Identifiers on Marketing Pages",
      details: "Cookies, tracking pixels, and similar technologies on marketing website pages.",
      source: "Automatically via browser interactions.",
      purpose: "Marketing attribution, conversion tracking, and website personalization.",
      legal: "Consent"
    },
    {
      type: "Persistent Identifiers on Product Pages",
      details: "Session cookies, authentication tokens, and local storage on product pages.",
      source: "Automatically generated during session.",
      purpose: "Maintaining user session, security authentication, and remembering preferences.",
      legal: "Performance of Contract"
    },
    {
      type: "Marketing Data",
      details: "Email addresses, marketing preferences, engagement metrics (open rates, click rates).",
      source: "From you (sign-ups) or interactions with our emails.",
      purpose: "Sending promotional communications, newsletters, and measuring campaign effectiveness.",
      legal: "Consent / Legitimate Interests"
    },
    {
      type: "NexGen Sponsored Event Attendee Info",
      details: "Name, email, company, event attendance records, networking data.",
      source: "Registration forms and event participation.",
      purpose: "Event management, networking facilitation, and post-event follow-up.",
      legal: "Legitimate Interests"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Privacy Policy | NexGen Technologies</title>
        <meta name="description" content="Read NexGen Technologies' Privacy Policy to understand how we collect, use, and protect your personal data, including information about our commitment to privacy and security." />
      </Helmet>

      <div className="bg-slate-50 min-h-screen font-sans">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b')] bg-cover bg-center opacity-10 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center justify-center p-3 bg-white/10 backdrop-blur-sm rounded-xl mb-6 border border-white/10">
                <Shield className="w-8 h-8 text-brand-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
                Privacy Policy
              </h1>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Your privacy is critically important to us. We believe in transparency and providing you with the tools to control your data.
              </p>
              <p className="text-sm text-slate-400 mt-6">
                Last Updated: January 2026
              </p>
            </motion.div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 pb-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Section 1: Introduction */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">1. Introduction</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p>
                  NexGen Technologies ("NexGen", "we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains who we are, how we collect, share, and use personal information about you, and how you can exercise your privacy rights.
                </p>
                <p className="mt-4">
                  We built NexGen Virtual Workplace to help people connect and collaborate, not to exploit their data. We are committed to processing your data securely, transparently, and only for the purposes for which it was collected. Whether you are a visitor to our website, a user of our virtual workplace platform, or an attendee at one of our events, safeguarding your information is a core part of our mission.
                </p>
              </div>
            </motion.div>

            {/* Section 2: What this Statement Covers */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-purple-50 rounded-lg">
                  <Eye className="w-6 h-6 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">2. What this Statement Covers</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p>
                  This Privacy Statement describes how we collect, use, and disclose information when you interact with our websites, products, and services. It applies to all users of NexGen services globally.
                </p>
                <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">Data Controller Practices</h3>
                <p>
                  When you use our services as an individual user (for example, signing up for a personal account), NexGen acts as the Data Controller for your personal information. When you use our services as part of an enterprise or educational subscription managed by an organization (e.g., your employer or school), that organization is the Data Controller, and NexGen acts as the Data Processor. In such cases, your data is subject to the organization's privacy policies and control.
                </p>
                <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">Account Holder Information</h3>
                <p>
                  We collect information necessary to provide you with your account, such as your name, email address, password, and payment information. We use this information to authenticate you, bill you for services, and communicate with you about your account status.
                </p>
              </div>
            </motion.div>

            {/* Section 3: NexGen and Children */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-green-50 rounded-lg">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">3. NexGen and Children</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p className="mb-6">
                  NexGen recognizes the importance of protecting the privacy and safety of children. Our services for schools and educational institutions are designed with strict privacy controls.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <h4 className="font-bold text-slate-900 mb-2">School Subscriber</h4>
                    <p className="text-sm">An educational institution or district that purchases NexGen services for use by its staff and students.</p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <h4 className="font-bold text-slate-900 mb-2">K-12 Account Administrator</h4>
                    <p className="text-sm">A designated individual within the School Subscriber organization authorized to manage accounts and permissions.</p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <h4 className="font-bold text-slate-900 mb-2">K-12 Account User</h4>
                    <p className="text-sm">Teachers, staff, or faculty members who use the platform to facilitate education.</p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <h4 className="font-bold text-slate-900 mb-2">Student User</h4>
                    <p className="text-sm">A student under the age of 18 (or under the age of majority in their jurisdiction) using the services under the supervision of a School Subscriber.</p>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">Children Under 16 & Student Users</h3>
                <p>
                  NexGen does not knowingly collect personal data from children under the age of 16 without proper authorization from a School Subscriber. For Student Users, we only collect personal data reasonably necessary to provide the educational service. We do not use Student User data for marketing or advertising purposes. If we learn that we have collected personal data from a child under 16 without appropriate consent, we will delete that information as quickly as possible.
                </p>
              </div>
            </motion.div>

            {/* Section 4: NexGen App Marketplace & Other Sites */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-orange-50 rounded-lg">
                  <Globe className="w-6 h-6 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">4. NexGen App Marketplace & Other Sites</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p>
                  Our services may include links to third-party websites, plug-ins, and applications, including those available in the NexGen App Marketplace. Clicking on those links or enabling those connections may allow third parties to collect or share data about you.
                </p>
                <p className="mt-4">
                  We do not control these third-party websites or applications and are not responsible for their privacy statements. When you leave our website or install a third-party application, we encourage you to read the privacy policy of every website or application you visit or use. The availability of an app in our Marketplace does not imply our endorsement of the third party's data handling practices.
                </p>
              </div>
            </motion.div>

            {/* Section 5: Personal Data Processing Table */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10 overflow-hidden">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-brand-primary/10 rounded-lg">
                  <Database className="w-6 h-6 text-brand-primary" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">5. Personal Data We Process & How We Use It</h2>
              </div>
              
              <div className="overflow-x-auto -mx-8 px-8 pb-4">
                <div className="min-w-[1000px] border border-slate-200 rounded-lg overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-900 text-white">
                        <th className="p-4 font-semibold text-sm uppercase tracking-wider w-[20%]">Types of Personal Data</th>
                        <th className="p-4 font-semibold text-sm uppercase tracking-wider w-[20%]">How We Get It</th>
                        <th className="p-4 font-semibold text-sm uppercase tracking-wider w-[40%]">What We Do With It</th>
                        <th className="p-4 font-semibold text-sm uppercase tracking-wider w-[20%]">Legal Basis</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {tableData.map((row, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                          <td className="p-4 align-top">
                            <span className="font-bold text-slate-900 block mb-1">{row.type}</span>
                            <span className="text-sm text-slate-500">{row.details}</span>
                          </td>
                          <td className="p-4 align-top text-slate-700 text-sm">{row.source}</td>
                          <td className="p-4 align-top text-slate-700 text-sm">{row.purpose}</td>
                          <td className="p-4 align-top text-slate-700 text-sm italic">{row.legal}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-6 text-sm text-slate-500">
                Note: "Legitimate Interests" means the interest of our business in conducting and managing our business to enable us to give you the best service/product and the best and most secure experience. We make sure we consider and balance any potential impact on you (both positive and negative) and your rights before we process your personal data for our legitimate interests.
              </p>
            </motion.div>

            {/* Section 6: Customer Content */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-indigo-50 rounded-lg">
                  <FileStack className="w-6 h-6 text-indigo-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">6. Customer Content</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p>
                  Customer Content consists of the information, files, chat logs, and transcripts that you or your users provide to NexGen through the use of the service.
                </p>
                <p className="mt-4">
                  We use Customer Content only in connection with providing our services to you, such as processing your files to display them in your virtual workplace or transmitting your chat messages. We do not monitor, sell, or use Customer Content for any other purposes, except as required by law or as necessary to ensure the security and integrity of our services.
                </p>
                <div className="mt-6 p-4 bg-amber-50 border-l-4 border-amber-500 text-amber-900 text-sm">
                  <strong>Important Disclaimer:</strong> While we implement robust security measures to protect your content, you are responsible for maintaining the security of your account credentials. Unauthorized access resulting from compromised user credentials is the responsibility of the account holder.
                </div>
              </div>
            </motion.div>

            {/* Section 7: NexGen's Product and Marketing Pages */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-pink-50 rounded-lg">
                  <LayoutGrid className="w-6 h-6 text-pink-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">7. NexGen's Product and Marketing Pages</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p>
                  We operate two distinct types of web pages, handled differently regarding privacy:
                </p>
                <ul className="list-none space-y-4 mt-4">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-2 h-2 mt-2.5 bg-pink-500 rounded-full mr-4"></span>
                    <div>
                      <strong className="text-slate-900 block">Product Pages</strong>
                      These pages require you to log in and are used to deliver our service. We use minimal cookies here, strictly necessary for authentication, security, and session management. We do not use third-party advertising trackers on our product pages.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-2 h-2 mt-2.5 bg-pink-500 rounded-full mr-4"></span>
                    <div>
                      <strong className="text-slate-900 block">Marketing Pages</strong>
                      These are public-facing pages (like our homepage and blog) designed to inform you about our services. Here, we may use interest-based advertising cookies and pixels to show you relevant ads on other sites. You can manage your cookie preferences or opt-out of these trackers via our Cookie Consent banner or your browser settings.
                    </div>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Section 8: How We Share Personal Data */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-cyan-50 rounded-lg">
                  <Share2 className="w-6 h-6 text-cyan-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">8. How We Share Personal Data</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p className="mb-6">We do not sell your personal data. We only share your data in the following circumstances:</p>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">With Consent</h3>
                    <p>We may share your information when we have your explicit consent to do so.</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">With NexGen Partners</h3>
                    <p>We may share information with trusted referral partners or sponsors of co-sponsored events if you have registered for such an event or expressed interest in partner offers.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">For Corporate Transactions</h3>
                    <p>If NexGen is involved in a merger, acquisition, bankruptcy, or sale of assets, your personal data may be transferred as part of that transaction. We will notify you of any such change in ownership or control.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">For Sub-processing</h3>
                    <p>We use third-party service providers (sub-processors) to help us provide our services, such as cloud storage providers (e.g., AWS), payment processors, and support ticket management systems. These providers are contractually obligated to protect your data and only use it for the purposes we specify.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">For Legal Reasons</h3>
                    <p>We may disclose your information to law enforcement, government agencies, or other third parties if we believe it is reasonably necessary to comply with a law, regulation, or legal request; to protect the safety of any person; to address fraud, security, or technical issues; or to protect NexGen's rights or property.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Section 9: SMS Privacy Policy */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-emerald-50 rounded-lg">
                  <MessageSquare className="w-6 h-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">9. SMS Privacy Policy</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p>
                  We value your privacy regarding mobile communication. No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. All other categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
                </p>
              </div>
            </motion.div>

            {/* Section 10: Data Subject Privacy Rights and Choices */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-violet-50 rounded-lg">
                  <UserCheck className="w-6 h-6 text-violet-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">10. Data Subject Privacy Rights and Choices</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-3">Right to Correct or Update Information</h3>
                    <p className="mb-6">
                      If you need to correct or update your personal information, please contact your Account Representative directly, or reach out to our support team.
                    </p>

                    <h3 className="text-lg font-bold text-slate-800 mb-3">Marketing Communications</h3>
                    <p>
                      You can unsubscribe from our marketing emails at any time by clicking the "unsubscribe" link at the bottom of the email. Alternatively, you can contact us at <a href="mailto:joe.j@xcsat.com" className="text-brand-primary hover:underline">joe.j@xcsat.com</a> to be removed from our lists.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-3">European Privacy Rights</h3>
                    <p className="mb-2 text-sm">If you are located in the EEA, UK, or Switzerland, you have the following rights:</p>
                    <ul className="list-disc pl-5 space-y-1 text-sm">
                      <li><strong>Right to Withdraw Consent:</strong> Where you have given consent for processing.</li>
                      <li><strong>Right to Access & Portability:</strong> Request a copy of your data in a machine-readable format.</li>
                      <li><strong>Right to Erasure:</strong> Request that we delete your personal data (Right to be Forgotten).</li>
                      <li><strong>Right to Object to Processing:</strong> Object to our processing of your personal data.</li>
                      <li><strong>Right to Rectification:</strong> Request correction of inaccurate personal data.</li>
                      <li><strong>Right to Restrict Processing:</strong> Request that we restrict the processing of your data.</li>
                      <li><strong>Right to Lodge a Complaint:</strong> You have the right to lodge a complaint with your local supervisory authority.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Section 11: How to Exercise Your Rights */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-sky-50 rounded-lg">
                  <Send className="w-6 h-6 text-sky-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">11. How to Exercise Your Rights</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p>
                  To exercise any of your privacy rights, please contact your Account Representative or email us at <a href="mailto:joe.j@xcsat.com" className="text-brand-primary hover:underline">joe.j@xcsat.com</a>. You may also write to us at:
                </p>
                <address className="not-italic mt-4 mb-6 p-4 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                  <strong>NexGen Technologies LLC</strong><br />
                  2234 N. Federal Highway #103<br />
                  Boca Raton, FL 33431
                </address>
                <p>
                  For your protection, we may need to verify your identity before fulfilling your request. Please note that there may be legal limitations on your ability to exercise these rights (for example, if we are required by law to retain your data).
                </p>
              </div>
            </motion.div>

            {/* Section 12: International Transfers */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-teal-50 rounded-lg">
                  <Plane className="w-6 h-6 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">12. International Transfers</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p>
                  NexGen operates globally, and your personal data may be transferred to, stored, and processed in countries other than your own, including the United States. These countries may have data protection laws that are different from the laws of your country.
                </p>
                <p className="mt-4">
                  When we transfer data from the European Economic Area (EEA), United Kingdom, or Switzerland, we rely on appropriate safeguards such as Standard Contractual Clauses or compliance with the Data Privacy Framework (Privacy Shield) where applicable. For inquiries regarding our Privacy Shield compliance, please contact us.
                </p>
              </div>
            </motion.div>

            {/* Section 13: Retention */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-rose-50 rounded-lg">
                  <Clock className="w-6 h-6 text-rose-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">13. Retention</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p>
                  We retain your personal data only as long as necessary to provide our services to you, comply with our legal obligations, resolve disputes, and enforce our agreements. The retention period is determined by:
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-4">
                  <li>The length of our ongoing relationship with you (e.g., as long as you have an account).</li>
                  <li>Whether there is a legal obligation to which we are subject (e.g., keeping records of transactions for tax purposes).</li>
                  <li>Our legal position (such as applicable statutes of limitations, litigation, or regulatory investigations).</li>
                </ul>
                <p className="mt-4">
                  Customers may request the deletion of their account at any time, subject to these retention requirements.
                </p>
              </div>
            </motion.div>

            {/* Section 14: Security */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <Lock className="w-6 h-6 text-gray-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">14. Security</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p>
                  NexGen takes the security of your data seriously. We implement reasonable and appropriate technical and organizational measures to protect your personal data from loss, misuse, and unauthorized access, disclosure, alteration, and destruction.
                </p>
                <p className="mt-4">
                  If you have questions about the security of your personal data, you can contact us at <a href="mailto:joe.j@xcsat.com" className="text-brand-primary hover:underline">joe.j@xcsat.com</a>.
                </p>
              </div>
            </motion.div>

            {/* Section 15: How to Contact Us */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <Mail className="w-6 h-6 text-brand-primary" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">15. How to Contact Us</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p>
                  If you have any questions or concerns about this Privacy Policy or our privacy practices, please contact our Data Privacy Officer:
                </p>
                <div className="mt-6 grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
                    <h3 className="font-bold text-slate-900 mb-2">Email</h3>
                    <a href="mailto:joe.j@xcsat.com" className="text-brand-primary hover:underline text-lg">joe.j@xcsat.com</a>
                  </div>
                  <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
                    <h3 className="font-bold text-slate-900 mb-2">Mailing Address</h3>
                    <address className="not-italic text-slate-600">
                      NexGen Technologies, LLC.<br />
                      Attention: Data Privacy Officer<br />
                      2234 N. Federal Highway #103<br />
                      Boca Raton, FL 33431
                    </address>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicyPage;
