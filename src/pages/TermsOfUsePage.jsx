
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { 
  FileText, Shield, Lock, Copyright, AlertTriangle, 
  UserCheck, CreditCard, RefreshCw, XCircle, HelpCircle,
  Globe, Layout, ChevronRight, Gavel, FileCheck,
  Mail, Share2, ExternalLink, MapPin, AlertOctagon, 
  ShieldAlert, Umbrella, Scale, Clock, FileDiff, 
  Briefcase, MessageSquare, Landmark
} from 'lucide-react';
import WaveBackground from '@/components/WaveBackground';

const TermsOfUsePage = () => {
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
    { id: "acceptance", title: "1. Acceptance of the Terms of Use", icon: FileCheck },
    { id: "changes-terms", title: "2. Changes to the Terms of Use", icon: RefreshCw },
    { id: "accessing", title: "3. Accessing the Website and Account Security", icon: Lock },
    { id: "ip-rights", title: "4. Intellectual Property Rights", icon: Copyright },
    { id: "trademarks", title: "5. Trademarks", icon: Shield },
    { id: "prohibited", title: "6. Prohibited Uses", icon: XCircle },
    { id: "contributions", title: "7. User Contributions", icon: UserCheck },
    { id: "monitoring", title: "8. Monitoring and Enforcement; Termination", icon: Gavel },
    { id: "standards", title: "9. Content Standards", icon: FileText },
    { id: "copyright", title: "10. Copyright Infringement", icon: AlertTriangle },
    { id: "reliance", title: "11. Reliance on Information Posted", icon: HelpCircle },
    { id: "website-changes", title: "12. Changes to the Website", icon: Layout },
    { id: "user-info", title: "13. Information About You and Your Visits", icon: Globe },
    { id: "purchases", title: "14. Online Purchases and Other Terms", icon: CreditCard },
    { id: "subscription", title: "15. Subscription Agreement", icon: FileText },
    { id: "renewal", title: "16. Automatic Renewal", icon: RefreshCw },
    { id: "payment", title: "17. Payment Information", icon: CreditCard },
    { id: "cancellation", title: "18. Cancellation Policy", icon: XCircle },
    { id: "refund", title: "19. Refund Policy", icon: AlertTriangle },
    { id: "final-changes", title: "20. Changes to Terms", icon: RefreshCw },
    { id: "contact-info", title: "21. Contact Information", icon: Mail },
    { id: "linking", title: "22. Linking and Social Media", icon: Share2 },
    { id: "links-from", title: "23. Links from the Website", icon: ExternalLink },
    { id: "geographic", title: "24. Geographic Restrictions", icon: MapPin },
    { id: "disclaimer", title: "25. Disclaimer of Warranties", icon: AlertOctagon },
    { id: "liability-limit", title: "26. Limitation on Liability", icon: ShieldAlert },
    { id: "indemnification", title: "27. Indemnification", icon: Umbrella },
    { id: "governing-law", title: "28. Governing Law and Jurisdiction", icon: Landmark },
    { id: "arbitration", title: "29. Arbitration", icon: Scale },
    { id: "time-limit", title: "30. Limitation on Time to File Claims", icon: Clock },
    { id: "waiver", title: "31. Waiver and Severability", icon: FileDiff },
    { id: "entire-agreement", title: "32. Entire Agreement", icon: Briefcase },
    { id: "comments", title: "33. Your Comments and Concerns", icon: MessageSquare },
  ];

  return (
    <>
      <Helmet>
        <title>Terms of Use | NexGen Technologies</title>
        <meta name="description" content="Read NexGen Technologies' Terms of Use regarding your access to and use of our website and services." />
      </Helmet>

      <div className="bg-slate-50 min-h-screen font-sans">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507238691740-187a5b1d37b8')] bg-cover bg-center opacity-10 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center justify-center p-3 bg-white/10 backdrop-blur-sm rounded-xl mb-6 border border-white/10">
                <FileText className="w-8 h-8 text-brand-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
                Terms of Use
              </h1>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Please read these Terms of Use carefully before you start to use the Website.
              </p>
              <p className="text-sm text-slate-400 mt-6">
                Last Updated: January 2026
              </p>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 right-0">
             <WaveBackground />
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Table of Contents - Sidebar */}
            <div className="lg:col-span-3">
              <div className="sticky top-24 bg-white rounded-xl shadow-lg border border-slate-100 p-6 max-h-[calc(100vh-120px)] overflow-y-auto custom-scrollbar">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Table of Contents</h3>
                <nav className="space-y-1">
                  {sections.map((section) => (
                    <Link
                      key={section.id}
                      to={section.id}
                      smooth={true}
                      offset={-100}
                      duration={500}
                      className="block text-xs text-slate-600 hover:text-brand-primary hover:bg-slate-50 px-3 py-2 rounded-lg cursor-pointer transition-colors flex items-center justify-between group"
                    >
                      <span className="truncate mr-2">{section.title}</span>
                      <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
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
              {/* 1. Acceptance of the Terms of Use */}
              <motion.section id="acceptance" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Acceptance of the Terms of Use</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    These terms of use are entered into by and between You and NexGen Technologies, LLC ("Company," "we," or "us"). The following terms and conditions, together with any documents they expressly incorporate by reference (collectively, "Terms of Use"), govern your access to and use of nexgenworkplace.com, including any content, functionality, and services offered on or through nexgenworkplace.com (the "Website"), whether as a guest or a registered user.
                  </p>
                  <p>
                    Please read the Terms of Use carefully before you start to use the Website. By using the Website or by clicking to accept or agree to the Terms of Use when this option is made available to you, you accept and agree to be bound and abide by these Terms of Use and our Privacy Policy, found at /privacy-policy, incorporated herein by reference. If you do not want to agree to these Terms of Use or the Privacy Policy, you must not access or use the Website.
                  </p>
                </div>
              </motion.section>

              {/* 2. Changes to the Terms of Use */}
              <motion.section id="changes-terms" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Changes to the Terms of Use</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    We may revise and update these Terms of Use from time to time in our sole discretion. All changes are effective immediately when we post them, and apply to all access to and use of the Website thereafter. However, any changes to the dispute resolution provisions set out in Governing Law and Jurisdiction will not apply to any disputes for which the parties have actual notice on or before the date the change is posted on the Website.
                  </p>
                </div>
              </motion.section>

              {/* 3. Accessing the Website and Account Security */}
              <motion.section id="accessing" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Accessing the Website and Account Security</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    We reserve the right to withdraw or amend this Website, and any service or material we provide on the Website, in our sole discretion without notice. We will not be liable if for any reason all or any part of the Website is unavailable at any time or for any period. From time to time, we may restrict access to some parts of the Website, or the entire Website, to users, including registered users.
                  </p>
                  <p>
                    You are responsible for both:
                  </p>
                  <ul className="list-disc pl-5">
                    <li>Making all arrangements necessary for you to have access to the Website.</li>
                    <li>Ensuring that all persons who access the Website through your internet connection are aware of these Terms of Use and comply with them.</li>
                  </ul>
                </div>
              </motion.section>

              {/* 4. Intellectual Property Rights */}
              <motion.section id="ip-rights" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Intellectual Property Rights</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    The Website and its entire contents, features, and functionality (including but not limited to all information, software, text, displays, images, video, and audio, and the design, selection, and arrangement thereof) are owned by the Company, its licensors, or other providers of such material and are protected by United States and international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
                  </p>
                </div>
              </motion.section>

              {/* 5. Trademarks */}
              <motion.section id="trademarks" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Trademarks</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    The Company name, the terms NexGen Technologies, NexGen Virtual Workplace, and all related names, logos, product and service names, designs, and slogans are trademarks of the Company or its affiliates or licensors. You must not use such marks without the prior written permission of the Company. All other names, logos, product and service names, designs, and slogans on this Website are the trademarks of their respective owners.
                  </p>
                </div>
              </motion.section>

              {/* 6. Prohibited Uses */}
              <motion.section id="prohibited" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Prohibited Uses</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>You may use the Website only for lawful purposes and in accordance with these Terms of Use. You agree not to use the Website:</p>
                  <ul className="list-disc pl-5">
                    <li>In any way that violates any applicable federal, state, local, or international law or regulation.</li>
                    <li>For the purpose of exploiting, harming, or attempting to exploit or harm minors in any way by exposing them to inappropriate content, asking for personally identifiable information, or otherwise.</li>
                    <li>To transmit, or procure the sending of, any advertising or promotional material, including any "junk mail," "chain letter," "spam," or any other similar solicitation.</li>
                    <li>To impersonate or attempt to impersonate the Company, a Company employee, another user, or any other person or entity.</li>
                  </ul>
                </div>
              </motion.section>

              {/* 7. User Contributions */}
              <motion.section id="contributions" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">7. User Contributions</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    The Website may contain message boards, chat rooms, personal web pages or profiles, forums, bulletin boards, and other interactive features (collectively, "Interactive Services") that allow users to post, submit, publish, display, or transmit to other users or other persons (hereinafter, "post") content or materials (collectively, "User Contributions") on or through the Website.
                  </p>
                  <p>
                    All User Contributions must comply with the Content Standards set out in these Terms of Use. Any User Contribution you post to the site will be considered non-confidential and non-proprietary.
                  </p>
                </div>
              </motion.section>

              {/* 8. Monitoring and Enforcement; Termination */}
              <motion.section id="monitoring" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Monitoring and Enforcement; Termination</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>We have the right to:</p>
                  <ul className="list-disc pl-5">
                    <li>Remove or refuse to post any User Contributions for any or no reason in our sole discretion.</li>
                    <li>Take any action with respect to any User Contribution that we deem necessary or appropriate in our sole discretion.</li>
                    <li>Disclose your identity or other information about you to any third party who claims that material posted by you violates their rights.</li>
                    <li>Take appropriate legal action, including without limitation, referral to law enforcement, for any illegal or unauthorized use of the Website.</li>
                    <li>Terminate or suspend your access to all or part of the Website for any or no reason, including without limitation, any violation of these Terms of Use.</li>
                  </ul>
                </div>
              </motion.section>

              {/* 9. Content Standards */}
              <motion.section id="standards" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Content Standards</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    These content standards apply to any and all User Contributions and use of Interactive Services. User Contributions must in their entirety comply with all applicable federal, state, local, and international laws and regulations. Without limiting the foregoing, User Contributions must not:
                  </p>
                  <ul className="list-disc pl-5">
                    <li>Contain any material that is defamatory, obscene, indecent, abusive, offensive, harassing, violent, hateful, inflammatory, or otherwise objectionable.</li>
                    <li>Promote sexually explicit or pornographic material, violence, or discrimination based on race, sex, religion, nationality, disability, sexual orientation, or age.</li>
                    <li>Infringe any patent, trademark, trade secret, copyright, or other intellectual property or other rights of any other person.</li>
                  </ul>
                </div>
              </motion.section>

              {/* 10. Copyright Infringement */}
              <motion.section id="copyright" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Copyright Infringement</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    If you believe that any User Contributions violate your copyright, please see our Copyright Policy for instructions on sending us a notice of copyright infringement. It is the policy of the Company to terminate the user accounts of repeat infringers.
                  </p>
                </div>
              </motion.section>

              {/* 11. Reliance on Information Posted */}
              <motion.section id="reliance" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Reliance on Information Posted</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    The information presented on or through the Website is made available solely for general information purposes. We do not warrant the accuracy, completeness, or usefulness of this information. Any reliance you place on such information is strictly at your own risk. We disclaim all liability and responsibility arising from any reliance placed on such materials by you or any other visitor to the Website, or by anyone who may be informed of any of its contents.
                  </p>
                </div>
              </motion.section>

              {/* 12. Changes to the Website */}
              <motion.section id="website-changes" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">12. Changes to the Website</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    We may update the content on this Website from time to time, but its content is not necessarily complete or up-to-date. Any of the material on the Website may be out of date at any given time, and we are under no obligation to update such material.
                  </p>
                </div>
              </motion.section>

              {/* 13. Information About You and Your Visits to the Website */}
              <motion.section id="user-info" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">13. Information About You and Your Visits to the Website</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    All information we collect on this Website is subject to our Privacy Policy. By using the Website, you consent to all actions taken by us with respect to your information in compliance with the Privacy Policy.
                  </p>
                </div>
              </motion.section>

              {/* 14. Online Purchases and Other Terms and Conditions */}
              <motion.section id="purchases" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">14. Online Purchases and Other Terms and Conditions</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    All purchases through our site or other transactions for the sale of goods, services, or information formed through the Website, or as a result of visits made by you, are governed by our Terms of Sale, which are hereby incorporated into these Terms of Use.
                  </p>
                  <p>
                    Additional terms and conditions may also apply to specific portions, services, or features of the Website. All such additional terms and conditions are hereby incorporated by this reference into these Terms of Use.
                  </p>
                </div>
              </motion.section>

              {/* 15. Subscription Agreement */}
              <motion.section id="subscription" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">15. Subscription Agreement</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    If you purchase a subscription to NexGen Virtual Workplace, the service is billed on a subscription basis ("Subscription(s)"). You will be billed in advance on a recurring and periodic basis ("Billing Cycle"). Billing cycles are set either on a monthly or annual basis, depending on the type of subscription plan you select when purchasing a Subscription.
                  </p>
                </div>
              </motion.section>

              {/* 16. Automatic Renewal */}
              <motion.section id="renewal" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">16. Automatic Renewal</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    At the end of each Billing Cycle, your Subscription will automatically renew under the exact same conditions unless you cancel it or NexGen Technologies cancels it. You may cancel your Subscription renewal either through your online account management page or by contacting NexGen Technologies customer support team.
                  </p>
                </div>
              </motion.section>

              {/* 17. Payment Information */}
              <motion.section id="payment" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">17. Payment Information</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    A valid payment method, including credit card, is required to process the payment for your Subscription. You shall provide NexGen Technologies with accurate and complete billing information including full name, address, state, zip code, telephone number, and a valid payment method information. By submitting such payment information, you automatically authorize NexGen Technologies to charge all Subscription fees incurred through your account to any such payment instruments.
                  </p>
                </div>
              </motion.section>

              {/* 18. Cancellation Policy */}
              <motion.section id="cancellation" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">18. Cancellation Policy</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    You may cancel your Subscription at any time. Cancellation will be effective at the end of the current Billing Cycle. You will continue to have access to the Service until the end of your Billing Cycle. To cancel, go to your account settings or contact us at <a href="mailto:support@nexgenworkplace.com" className="text-brand-primary">support@nexgenworkplace.com</a>.
                  </p>
                </div>
              </motion.section>

              {/* 19. Refund Policy */}
              <motion.section id="refund" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">19. Refund Policy</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    Certain refund requests for Subscriptions may be considered by NexGen Technologies on a case-by-case basis and granted at the sole discretion of NexGen Technologies. Generally, all fees paid are non-refundable.
                  </p>
                </div>
              </motion.section>

              {/* 20. Changes to Terms */}
              <motion.section id="final-changes" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">20. Changes to Terms</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    NexGen Technologies, LLC reserves the right, at its sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                  </p>
                </div>
              </motion.section>

              {/* 21. Contact Information */}
              <motion.section id="contact-info" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">21. Contact Information</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    For any questions regarding these terms or your subscription, please contact our customer support team at <a href="mailto:support@nexgenvirtualoffice.com" className="text-brand-primary">support@nexgenvirtualoffice.com</a>.
                  </p>
                  <p>
                    [Additional terms and conditions may also apply to specific portions, services or features of the Website. All such additional terms and conditions are hereby incorporated by this reference into these Terms of Use.]
                  </p>
                </div>
              </motion.section>

              {/* 22. Linking to the Website and Social Media Features */}
              <motion.section id="linking" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">22. Linking to the Website and Social Media Features</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    You may link to our homepage, provided you do so in a way that is fair and legal and does not damage our reputation or take advantage of it, but you must not establish a link in such a way as to suggest any form of association, approval or endorsement on our part.
                  </p>
                  <p>This Website may provide certain social media features that enable you to:</p>
                  <ul className="list-disc pl-5">
                    <li>Link from your own or certain third-party websites to certain content on this Website.</li>
                    <li>Send e-mails or other communications with certain content, or links to certain content, on this Website.</li>
                    <li>Cause limited portions of content on this Website to be displayed or appear to be displayed on your own or certain third-party websites.</li>
                  </ul>
                  <p>You may use these features solely as they are provided by us and solely with respect to the content they are displayed with. Subject to the foregoing, you must not:</p>
                  <ul className="list-disc pl-5">
                    <li>Establish a link from any website that is not owned by you.</li>
                    <li>Cause the Website or portions of it to be displayed, or appear to be displayed by, for example, framing, deep linking or in-line linking, on any other site.</li>
                    <li>Link to any part of the Website other than the homepage.</li>
                    <li>Otherwise take any action with respect to the materials on this Website that is inconsistent with any other provision of these Terms of Use.</li>
                  </ul>
                  <p>
                    The website from which you are linking, or on which you make certain content accessible, must comply in all respects with the Content Standards set out in these Terms of Use.
                  </p>
                  <p>
                    You agree to cooperate with us in causing any unauthorized framing or linking immediately to cease. We reserve the right to withdraw linking permission without notice.
                  </p>
                  <p>
                    We may disable all or any social media features and any links at any time without notice in our discretion.
                  </p>
                </div>
              </motion.section>

              {/* 23. Links from the Website */}
              <motion.section id="links-from" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">23. Links from the Website</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    If the Website contains links to other sites and resources provided by third parties, these links are provided for your convenience only. This includes links contained in advertisements, including banner advertisements and sponsored links. We have no control over the contents of those sites or resources, and accept no responsibility for them or for any loss or damage that may arise from your use of them. If you decide to access any of the third party websites linked to this Website, you do so entirely at your own risk and subject to the terms and conditions of use for such websites.
                  </p>
                </div>
              </motion.section>

              {/* 24. Geographic Restrictions */}
              <motion.section id="geographic" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">24. Geographic Restrictions</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    The owner of the Website is based in the State of Florida in the United States. We provide this Website for use only by persons located in the United States. We make no claims that the Website or any of its content is accessible or appropriate outside of the United States. Access to the Website may not be legal by certain persons or in certain countries. If you access the Website from outside the United States, you do so on your own initiative and are responsible for compliance with local laws.
                  </p>
                </div>
              </motion.section>

              {/* 25. Disclaimer of Warranties */}
              <motion.section id="disclaimer" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">25. Disclaimer of Warranties</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    You understand that we cannot and do not guarantee or warrant that files available for downloading from the internet or the Website will be free of viruses or other destructive code. You are responsible for implementing sufficient procedures and checkpoints to satisfy your particular requirements for anti-virus protection and accuracy of data input and output, and for maintaining a means external to our site for any reconstruction of any lost data. WE WILL NOT BE LIABLE FOR ANY LOSS OR DAMAGE CAUSED BY A DISTRIBUTED DENIAL-OF-SERVICE ATTACK, VIRUSES OR OTHER TECHNOLOGICALLY HARMFUL MATERIAL THAT MAY INFECT YOUR COMPUTER EQUIPMENT, COMPUTER PROGRAMS, DATA OR OTHER PROPRIETARY MATERIAL DUE TO YOUR USE OF THE WEBSITE OR ANY SERVICES OR ITEMS OBTAINED THROUGH THE WEBSITE OR TO YOUR DOWNLOADING OF ANY MATERIAL POSTED ON IT, OR ON ANY WEBSITE LINKED TO IT.
                  </p>
                  <p>
                    YOUR USE OF THE WEBSITE, ITS CONTENT AND ANY SERVICES OR ITEMS OBTAINED THROUGH THE WEBSITE IS AT YOUR OWN RISK. THE WEBSITE, ITS CONTENT AND ANY SERVICES OR ITEMS OBTAINED THROUGH THE WEBSITE ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS, WITHOUT ANY WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. NEITHER THE COMPANY NOR ANY PERSON ASSOCIATED WITH THE COMPANY MAKES ANY WARRANTY OR REPRESENTATION WITH RESPECT TO THE COMPLETENESS, SECURITY, RELIABILITY, QUALITY, ACCURACY OR AVAILABILITY OF THE WEBSITE. WITHOUT LIMITING THE FOREGOING, NEITHER THE COMPANY NOR ANYONE ASSOCIATED WITH THE COMPANY REPRESENTS OR WARRANTS THAT THE WEBSITE, ITS CONTENT OR ANY SERVICES OR ITEMS OBTAINED THROUGH THE WEBSITE WILL BE ACCURATE, RELIABLE, ERROR-FREE OR UNINTERRUPTED, THAT DEFECTS WILL BE CORRECTED, THAT OUR SITE OR THE SERVER THAT MAKES IT AVAILABLE ARE FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS OR THAT THE WEBSITE OR ANY SERVICES OR ITEMS OBTAINED THROUGH THE WEBSITE WILL OTHERWISE MEET YOUR NEEDS OR EXPECTATIONS.
                  </p>
                  <p>
                    THE COMPANY HEREBY DISCLAIMS ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, STATUTORY OR OTHERWISE, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, NON-INFRINGEMENT AND FITNESS FOR PARTICULAR PURPOSE.
                  </p>
                  <p>
                    THE FOREGOING DOES NOT AFFECT ANY WARRANTIES WHICH CANNOT BE EXCLUDED OR LIMITED UNDER APPLICABLE LAW.
                  </p>
                </div>
              </motion.section>

              {/* 26. Limitation on Liability */}
              <motion.section id="liability-limit" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">26. Limitation on Liability</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    TO THE FULLEST EXTENT PROVIDED BY LAW, IN NO EVENT WILL THE COMPANY, ITS AFFILIATES OR THEIR LICENSORS, SERVICE PROVIDERS, EMPLOYEES, AGENTS, OFFICERS OR DIRECTORS BE LIABLE FOR DAMAGES OF ANY KIND, UNDER ANY LEGAL THEORY, ARISING OUT OF OR IN CONNECTION WITH YOUR USE, OR INABILITY TO USE, THE WEBSITE, ANY WEBSITES LINKED TO IT, ANY CONTENT ON THE WEBSITE OR SUCH OTHER WEBSITES OR ANY SERVICES OR ITEMS OBTAINED THROUGH THE WEBSITE OR SUCH OTHER WEBSITES, INCLUDING ANY DIRECT, INDIRECT, SPECIAL, INCIDENTAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO, PERSONAL INJURY, PAIN AND SUFFERING, EMOTIONAL DISTRESS, LOSS OF REVENUE, LOSS OF PROFITS, LOSS OF BUSINESS OR ANTICIPATED SAVINGS, LOSS OF USE, LOSS OF GOODWILL, LOSS OF DATA, AND WHETHER CAUSED BY TORT (INCLUDING NEGLIGENCE), BREACH OF CONTRACT OR OTHERWISE, EVEN IF FORESEEABLE.
                  </p>
                  <p>
                    THE FOREGOING DOES NOT AFFECT ANY LIABILITY WHICH CANNOT BE EXCLUDED OR LIMITED UNDER APPLICABLE LAW.
                  </p>
                </div>
              </motion.section>

              {/* 27. Indemnification */}
              <motion.section id="indemnification" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">27. Indemnification</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    You agree to defend, indemnify and hold harmless the Company, its affiliates, licensors and service providers, and its and their respective officers, directors, employees, contractors, agents, licensors, suppliers, successors and assigns from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses or fees (including reasonable attorneys' fees) arising out of or relating to your violation of these Terms of Use or your use of the Website, including, but not limited to, your User Contributions, any use of the Website's content, services and products other than as expressly authorized in these Terms of Use, or your use of any information obtained from the Website.
                  </p>
                </div>
              </motion.section>

              {/* 28. Governing Law and Jurisdiction */}
              <motion.section id="governing-law" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">28. Governing Law and Jurisdiction</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    All matters relating to the Website and these Terms of Use, and any dispute or claim arising therefrom or related thereto (in each case, including non-contractual disputes or claims), shall be governed by and construed in accordance with the internal laws of the State of Florida without giving effect to any choice or conflict of law provision or rule (whether of the State of Florida or any other jurisdiction).
                  </p>
                  <p>
                    Any legal suit, action or proceeding arising out of, or related to, these Terms of Use or the Website shall be instituted exclusively in the federal courts of the United States or the courts of the State of Florida, in each case located in the City of Boca Raton and County of Palm Beach, although we retain the right to bring any suit, action or proceeding against you for breach of these Terms of Use in your country of residence or any other relevant country. You waive any and all objections to the exercise of jurisdiction over you by such courts and to venue in such courts.
                  </p>
                </div>
              </motion.section>

              {/* 29. Arbitration */}
              <motion.section id="arbitration" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">29. Arbitration</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    At Company's sole discretion, it may require You to submit any disputes arising from these Terms of Use or use of the Website, including disputes arising from or concerning their interpretation, violation, invalidity, non-performance, or termination, to final and binding arbitration under the Rules of Arbitration of the American Arbitration Association applying Florida law.
                  </p>
                </div>
              </motion.section>

              {/* 30. Limitation on Time to File Claims */}
              <motion.section id="time-limit" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">30. Limitation on Time to File Claims</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    ANY CAUSE OF ACTION OR CLAIM YOU MAY HAVE ARISING OUT OF OR RELATING TO THESE TERMS OF USE OR THE WEBSITE MUST BE COMMENCED WITHIN ONE (1) YEAR AFTER THE CAUSE OF ACTION ACCRUES; OTHERWISE, SUCH CAUSE OF ACTION OR CLAIM IS PERMANENTLY BARRED.
                  </p>
                </div>
              </motion.section>

              {/* 31. Waiver and Severability */}
              <motion.section id="waiver" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">31. Waiver and Severability</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    No waiver of by the Company of any term or condition set forth in these Terms of Use shall be deemed a further or continuing waiver of such term or condition or a waiver of any other term or condition, and any failure of the Company to assert a right or provision under these Terms of Use shall not constitute a waiver of such right or provision.
                  </p>
                  <p>
                    If any provision of these Terms of Use is held by a court or other tribunal of competent jurisdiction to be invalid, illegal or unenforceable for any reason, such provision shall be eliminated or limited to the minimum extent such that the remaining provisions of the Terms of Use will continue in full force and effect.
                  </p>
                </div>
              </motion.section>

              {/* 32. Entire Agreement */}
              <motion.section id="entire-agreement" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">32. Entire Agreement</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    The Terms of Use, our Privacy Policy, Terms of Sale, and other relevant documents or policies constitute the sole and entire agreement between you and NexGen Technologies, LLC with respect to the Website and supersede all prior and contemporaneous understandings, agreements, representations and warranties, both written and oral, with respect to the Website.
                  </p>
                </div>
              </motion.section>

              {/* 33. Your Comments and Concerns */}
              <motion.section id="comments" variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10 scroll-mt-24">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">33. Your Comments and Concerns</h2>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <p>
                    This website is operated by NexGen Technologies, LLC, 2234 N. Federal Highway #103, Boca Raton, Florida 33431.
                  </p>
                  <p>
                    All notices of copyright infringement claims should be sent to the copyright agent designated in our Copyright Policy in the manner and by the means set forth therein.
                  </p>
                  <p>
                    All other feedback, comments, requests for technical support and other communications relating to the Website should be directed to: <a href="mailto:joe.j@xcsat.com" className="text-brand-primary">joe.j@xcsat.com</a>.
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

export default TermsOfUsePage;
