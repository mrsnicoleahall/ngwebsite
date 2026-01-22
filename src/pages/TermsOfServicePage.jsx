
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { 
  Scale, Shield, FileText, User, Key, XCircle, Link as LinkIcon, AlertTriangle, RefreshCw, Gavel, ChevronRight 
} from 'lucide-react';

const TermsOfServicePage = () => {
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

  const sections = [
    { id: "who-may-use", title: "1. Who May Use the Service", icon: User },
    { id: "privacy", title: "2. Privacy", icon: Shield },
    { id: "content", title: "3. Content on the Service", icon: FileText },
    { id: "account", title: "4. Your Account", icon: Key },
    { id: "license", title: "5. Your License to Use the Service", icon: Scale },
    { id: "termination", title: "6. Termination", icon: XCircle },
    { id: "links", title: "7. Links to Other Web Sites", icon: LinkIcon },
    { id: "liability", title: "8. Limitation of Liability", icon: AlertTriangle },
    { id: "changes", title: "9. Changes", icon: RefreshCw },
    { id: "governing-law", title: "10. Governing Law", icon: Gavel },
  ];

  return (
    <>
      <Helmet>
        <title>Terms and Conditions | NexGen Technologies</title>
        <meta name="description" content="Review the Terms and Conditions for using NexGen Technologies' services, including user responsibilities, liability limitations, and account policies." />
      </Helmet>

      <div className="bg-slate-50 min-h-screen font-sans">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85')] bg-cover bg-center opacity-10 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center justify-center p-3 bg-white/10 backdrop-blur-sm rounded-xl mb-6 border border-white/10">
                <Scale className="w-8 h-8 text-brand-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
                Terms and Conditions
              </h1>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Please read these Terms carefully before using our Service. By accessing or using the Service, you agree to be bound by these Terms.
              </p>
              <p className="text-sm text-slate-400 mt-6">
                Last Updated: January 2026
              </p>
            </motion.div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Table of Contents - Sidebar */}
            <div className="lg:col-span-3">
              <div className="sticky top-24 bg-white rounded-xl shadow-lg border border-slate-100 p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Table of Contents</h3>
                <nav className="space-y-2">
                  {sections.map((section) => (
                    <Link
                      key={section.id}
                      to={section.id}
                      smooth={true}
                      offset={-100}
                      duration={500}
                      className="block text-sm text-slate-600 hover:text-brand-primary hover:bg-slate-50 px-3 py-2 rounded-lg cursor-pointer transition-colors flex items-center justify-between group"
                    >
                      <span>{section.title.split('. ')[1]}</span>
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <motion.div 
              className="lg:col-span-9 space-y-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 prose prose-slate max-w-none">
                <p className="lead">
                  These Terms of Service ("Terms") govern your access to and use of NexGen Technologies' services, including our various websites, APIs, email notifications, applications, buttons, and widgets (the "Services" or "NexGen").
                </p>
              </div>

              {/* Section 1: Who May Use the Service */}
              <motion.section id="who-may-use" variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 lg:p-10 scroll-mt-24">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 m-0">1. Who May Use the Service</h2>
                </div>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    You may use the Services only if you agree to form a binding contract with NexGen Technologies and are not a person barred from receiving services under the laws of the applicable jurisdiction. In any case, you must be at least 13 years old, or in the case of certain services, 16 years old, to use the Services. If you are accepting these Terms and using the Services on behalf of a company, organization, government, or other legal entity, you represent and warrant that you are authorized to do so.
                  </p>
                </div>
              </motion.section>

              {/* Section 2: Privacy */}
              <motion.section id="privacy" variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 lg:p-10 scroll-mt-24">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-emerald-50 rounded-lg">
                    <Shield className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 m-0">2. Privacy</h2>
                </div>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    Our Privacy Policy describes how we handle the information you provide to us when you use our Services. You understand that through your use of the Services you consent to the collection and use (as set forth in the Privacy Policy) of this information, including the transfer of this information to the United States and/or other countries for storage, processing and use by NexGen Technologies and its affiliates.
                  </p>
                </div>
              </motion.section>

              {/* Section 3: Content on the Service */}
              <motion.section id="content" variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 lg:p-10 scroll-mt-24">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-indigo-50 rounded-lg">
                    <FileText className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 m-0">3. Content on the Service</h2>
                </div>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    You are responsible for your use of the Services and for any Content you provide, including compliance with applicable laws, rules, and regulations. You should only provide Content that you are comfortable sharing with others.
                  </p>
                  <p>
                    Any use or reliance on any Content or materials posted via the Services or obtained by you through the Services is at your own risk. We do not endorse, support, represent or guarantee the completeness, truthfulness, accuracy, or reliability of any Content or communications posted via the Services or endorse any opinions expressed via the Services.
                  </p>
                </div>
              </motion.section>

              {/* Section 4: Your Account */}
              <motion.section id="account" variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 lg:p-10 scroll-mt-24">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-violet-50 rounded-lg">
                    <Key className="w-6 h-6 text-violet-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 m-0">4. Your Account</h2>
                </div>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    You may need to create an account to use some of our Services. You are responsible for safeguarding your account, so use a strong password and limit its use to this account. We cannot and will not be liable for any loss or damage arising from your failure to comply with the above.
                  </p>
                  <p>
                    You can control most communications from the Services. We may need to provide you with certain communications, such as service announcements and administrative messages. These communications are considered part of the Services and your account, and you may not be able to opt-out from receiving them.
                  </p>
                </div>
              </motion.section>

              {/* Section 5: Your License to Use the Service */}
              <motion.section id="license" variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 lg:p-10 scroll-mt-24">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-amber-50 rounded-lg">
                    <Scale className="w-6 h-6 text-amber-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 m-0">5. Your License to Use the Service</h2>
                </div>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    NexGen Technologies gives you a personal, worldwide, royalty-free, non-assignable and non-exclusive license to use the software provided to you as part of the Services. This license has the sole purpose of enabling you to use and enjoy the benefit of the Services as provided by NexGen Technologies, in the manner permitted by these Terms.
                  </p>
                  <p>
                    The Services are protected by copyright, trademark, and other laws of both the United States and foreign countries. Nothing in the Terms gives you a right to use the NexGen Technologies name or any of the NexGen Technologies trademarks, logos, domain names, and other distinctive brand features.
                  </p>
                </div>
              </motion.section>

              {/* Section 6: Termination */}
              <motion.section id="termination" variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 lg:p-10 scroll-mt-24">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-red-50 rounded-lg">
                    <XCircle className="w-6 h-6 text-red-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 m-0">6. Termination</h2>
                </div>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    We may suspend or terminate your account or cease providing you with all or part of the Services at any time for any or no reason, including, but not limited to, if we reasonably believe: (i) you have violated these Terms, (ii) you create risk or possible legal exposure for us; (iii) our provision of the Services to you is no longer commercially viable. We will make reasonable efforts to notify you by the email address associated with your account or the next time you attempt to access your account, depending on the circumstances.
                  </p>
                </div>
              </motion.section>

              {/* Section 7: Links to Other Web Sites */}
              <motion.section id="links" variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 lg:p-10 scroll-mt-24">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-sky-50 rounded-lg">
                    <LinkIcon className="w-6 h-6 text-sky-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 m-0">7. Links to Other Web Sites</h2>
                </div>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    Our Service may contain links to third-party web sites or services that are not owned or controlled by NexGen Technologies.
                  </p>
                  <p>
                    NexGen Technologies has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party web sites or services. You further acknowledge and agree that NexGen Technologies shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with use of or reliance on any such content, goods or services available on or through any such web sites or services.
                  </p>
                </div>
              </motion.section>

              {/* Section 8: Limitation of Liability */}
              <motion.section id="liability" variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 lg:p-10 scroll-mt-24">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <AlertTriangle className="w-6 h-6 text-orange-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 m-0">8. Limitation of Liability</h2>
                </div>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p className="uppercase font-semibold">
                    TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, NEXGEN TECHNOLOGIES SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOOD-WILL, OR OTHER INTANGIBLE LOSSES.
                  </p>
                  <p>
                    RESULTING FROM (i) YOUR ACCESS TO OR USE OF OR INABILITY TO ACCESS OR USE THE SERVICES; (ii) ANY CONDUCT OR CONTENT OF ANY THIRD PARTY ON THE SERVICES, INCLUDING WITHOUT LIMITATION, ANY DEFAMATORY, OFFENSIVE OR ILLEGAL CONDUCT OF OTHER USERS OR THIRD PARTIES; (iii) ANY CONTENT OBTAINED FROM THE SERVICES; OR (iv) UNAUTHORIZED ACCESS, USE OR ALTERATION OF YOUR TRANSMISSIONS OR CONTENT.
                  </p>
                </div>
              </motion.section>

              {/* Section 9: Changes */}
              <motion.section id="changes" variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 lg:p-10 scroll-mt-24">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-pink-50 rounded-lg">
                    <RefreshCw className="w-6 h-6 text-pink-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 m-0">9. Changes</h2>
                </div>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    We may revise these Terms from time to time. The changes will not be retroactive, and the most current version of the Terms, which will always be at <span className="font-mono text-sm bg-slate-100 px-1 py-0.5 rounded">nexgenworkplace.com/terms-of-service</span>, will govern our relationship with you. We will try to notify you of material revisions, for example via a service notification or an email to the email associated with your account. By continuing to access or use the Services after those revisions become effective, you agree to be bound by the revised Terms.
                  </p>
                </div>
              </motion.section>

              {/* Section 10: Governing Law */}
              <motion.section id="governing-law" variants={itemVariants} className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 lg:p-10 scroll-mt-24">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Gavel className="w-6 h-6 text-slate-700" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 m-0">10. Governing Law</h2>
                </div>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    These Terms shall be governed and construed in accordance with the laws of the State of Florida, United States, without regard to its conflict of law provisions.
                  </p>
                  <p>
                    Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights. If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining provisions of these Terms will remain in effect. These Terms constitute the entire agreement between us regarding our Service, and supersede and replace any prior agreements we might have between us regarding the Service.
                  </p>
                </div>
              </motion.section>

            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsOfServicePage;
