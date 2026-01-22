
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { 
  Cookie, Shield, Settings, Info, Bell, Mail, 
} from 'lucide-react';
import WaveBackground from '@/components/WaveBackground';

const CookiePolicyPage = () => {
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

  const cookieRows = [
    {
      type: "Required Cookie",
      category: "Core",
      purpose: "Cookies that are strictly necessary to provide you with the services available through our websites and to use some of its features, such as access to secure areas."
    },
    {
      type: "Required Cookie",
      category: "Performance",
      purpose: "Cookies that enable us to gauge and improve the performance of our website. For example, they allow us to count visits and traffic sources so we can see how visitors move around the site."
    },
    {
      type: "Functional Cookie",
      category: "Preferences and Settings",
      purpose: "Cookies that are used to collect information about your choices and preferences, allowing us to remember your language or other local settings and customize the site accordingly."
    },
    {
      type: "Functional Cookie",
      category: "Sign-in and Authentication",
      purpose: "Cookies that allow you to sign in and stay signed in to your account."
    },
    {
      type: "Functional Cookie",
      category: "Analytics",
      purpose: "Cookies that help us understand how our website is being used and how effective our marketing campaigns are, or to help us customize our websites for you."
    },
    {
      type: "Advertising Cookie",
      category: "Interest-Based Advertising",
      purpose: "Cookies used to make advertising messages more relevant to you. They perform functions like preventing the same ad from continuously reappearing, ensuring that ads are properly displayed for advertisers, and in some cases selecting advertisements that are based on your interests."
    },
    {
      type: "Social media companies",
      category: "Social Media Cookies",
      purpose: "Cookies used to enable you to share pages and content that you find interesting on our websites through third-party social networking and other websites. These cookies may also be used for advertising purposes too."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Cookie Policy | NexGen Technologies</title>
        <meta name="description" content="Learn about how NexGen Technologies uses cookies and similar technologies to improve your experience on our website." />
      </Helmet>

      <div className="bg-slate-50 min-h-screen font-sans">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516321497487-e288fb19713f')] bg-cover bg-center opacity-10 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center justify-center p-3 bg-white/10 backdrop-blur-sm rounded-xl mb-6 border border-white/10">
                <Cookie className="w-8 h-8 text-brand-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
                Cookie Policy
              </h1>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Transparency about how we use cookies and similar technologies.
              </p>
              <p className="text-sm text-slate-400 mt-6">
                Last Updated: January 2026
              </p>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 lg:h-32 pointer-events-none">
             <WaveBackground fill="#f8fafc" opacity={1} className="absolute inset-0 w-full h-full" />
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div 
            className="max-w-4xl mx-auto space-y-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Section 1: Introduction */}
            <motion.section variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <Info className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">1. Introduction</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600">
                <p>
                  At NexGen Technologies ("NexGen", "we", "us", or "our"), we believe in being clear and open about how we collect and use data related to you. This Cookie Policy applies to any NexGen product or service that links to this policy or incorporates it by reference. We use cookies and similar technologies to collect and use data as part of our Services as defined in our Privacy Policy.
                </p>
                <p>
                  By continuing to visit or use our Site, you are agreeing to the use of cookies and similar technologies for the purposes we describe in this policy.
                </p>
              </div>
            </motion.section>

            {/* Section 2: What are Cookies & Table */}
            <motion.section variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-purple-50 rounded-lg">
                  <Cookie className="w-6 h-6 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">2. What are Cookies and Does NexGen Use Them?</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600 mb-8">
                <p>
                  Cookies are small text files that are placed on your hard drive by a web server. Cookies contain information that can later be read by a web server in the domain that issued the cookie to you. Some of the cookies will only be used if you use certain features or select certain preferences, and some cookies will always be used.
                </p>
                <p>
                  We use cookies and other technologies to ensure everyone who uses our website has the best possible experience. Cookies also help us keep your account safe.
                </p>
              </div>

              {/* Cookie Table */}
              <div className="overflow-hidden border border-slate-200 rounded-xl bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                      <tr>
                        <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/4">Cookie Type</th>
                        <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/4">Category</th>
                        <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/2">Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                      {cookieRows.map((row, index) => (
                        <tr key={index} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 text-sm font-medium text-slate-900 align-top">{row.type}</td>
                          <td className="px-6 py-4 text-sm text-slate-600 align-top">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 border border-slate-200">
                              {row.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600 leading-relaxed align-top">{row.purpose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.section>

            {/* Section 3: How to Control Cookies */}
            <motion.section variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-green-50 rounded-lg">
                  <Settings className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">3. How to Control Cookies</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600">
                <p>
                  Most web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer. If you choose to decline cookies, you may not be able to sign in or use other interactive features of our sites and services that depend on cookies.
                </p>
                <h4 className="text-lg font-semibold text-slate-800 mt-6 mb-2">Browser Controls</h4>
                <p>
                  You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality and areas of our website may be restricted. As the means by which you can refuse cookies through your web browser controls vary from browser-to-browser, you should visit your browser's help menu for more information.
                </p>
                <h4 className="text-lg font-semibold text-slate-800 mt-6 mb-2">Disabling Interest-Based Advertising</h4>
                <p>
                  Most advertising networks offer you a way to opt out of Interest-Based Advertising. If you would like to find out more information, please visit <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">http://www.aboutads.info/choices/</a> or <a href="http://www.youronlinechoices.com" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">http://www.youronlinechoices.com</a>.
                </p>
              </div>
            </motion.section>

            {/* Section 4: Contact Us */}
            <motion.section variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-orange-50 rounded-lg">
                  <Mail className="w-6 h-6 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">4. Contact Us</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600">
                <p>
                  If you have any questions about our use of cookies or other technologies, please email us at <a href="mailto:joe.j@xcsat.com" className="text-brand-primary hover:underline">joe.j@xcsat.com</a> or by post at:
                </p>
                <address className="not-italic mt-4 p-4 bg-slate-50 border border-slate-200 rounded-lg">
                  <strong>NexGen Technologies, LLC</strong><br />
                  2234 N. Federal Highway #103<br />
                  Boca Raton, Florida 33431
                </address>
              </div>
            </motion.section>

            {/* Section 5: Revisions */}
            <motion.section variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-red-50 rounded-lg">
                  <Bell className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">5. Revisions to Our Cookie Policy</h2>
              </div>
              <div className="prose prose-slate max-w-none text-slate-600">
                <p>
                  We may modify this Cookie Policy from time to time. When we do, we will provide notice to you by publishing the most current version and revising the date at the top of this page. If we make any material change to this policy, we will provide additional notice to you, such as by sending you an email or displaying a prominent notice on our website.
                </p>
              </div>
            </motion.section>

          </motion.div>
        </div>
      </div>
    </>
  );
};

export default CookiePolicyPage;
