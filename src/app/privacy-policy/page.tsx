import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Mulberry Hills Vijayapura | Landmark Nest",
  description: "Read the Privacy Policy for Mulberry Hills, a DTCP approved, RERA registered plotted community by Landmark Nest in Vijayapura, North Bangalore.",
  openGraph: {
    title: "Privacy Policy | Mulberry Hills Vijayapura",
    description: "Privacy Policy and personal data protection principles for Mulberry Hills plotted development by Landmark Nest Pvt. Ltd.",
    type: "website",
  },
};

const SECTIONS = [
  { id: "section-1", number: "01", title: "1. Introduction" },
  { id: "section-2", number: "02", title: "2. Scope of This Policy" },
  { id: "section-3", number: "03", title: "3. Personal Data We Collect" },
  { id: "section-4", number: "04", title: "4. How We Use Your Personal Data" },
  { id: "section-5", number: "05", title: "5. Cookies & Tracking Technologies" },
  { id: "section-6", number: "06", title: "6. Disclosure of Personal Data" },
  { id: "section-7", number: "07", title: "7. Data Retention" },
  { id: "section-8", number: "08", title: "8. Data Security" },
  { id: "section-9", number: "09", title: "9. Your Rights" },
  { id: "section-10", number: "10", title: "10. Marketing & Opt Out" },
  { id: "section-11", number: "11", title: "11. Children's Privacy" },
  { id: "section-12", number: "12", title: "12. Changes to This Policy" },
  { id: "section-13", number: "13", title: "13. Grievance Officer & Contact" },
  { id: "section-14", number: "14", title: "14. Governing Law & Jurisdiction" },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="page-wrapper policy-page-wrapper">
      <Navbar />

      {/* Hero Header */}
      <section className="section policy-hero-dark">
        <div className="container">
          <a href="/" className="blog-back-link">
            ← Back to Home
          </a>
          <div className="policy-hero-header">
            <span className="policy-eyebrow">Legal &amp; Compliance</span>
            <h1 className="policy-hero-title">Privacy Policy</h1>
            <p className="policy-hero-subtitle">
              Mulberry Hills, Vijayapura, North Bangalore
            </p>
            <div className="policy-meta-bar">
              <div className="policy-meta-item">
                <span>Effective Date:</span>
                <strong>August 2026</strong>
              </div>
              <div className="policy-meta-dot" />
              <div className="policy-meta-item">
                <span>Last Updated:</span>
                <strong>August 2026</strong>
              </div>
              <div className="policy-meta-dot" />
              <div className="policy-meta-item">
                <span>Developer:</span>
                <strong>Landmark Nest Pvt. Ltd.</strong>
              </div>
              <div className="policy-meta-dot" />
              <div className="policy-meta-item">
                <span>Status:</span>
                <strong>DTCP Approved · RERA Registered</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="section policy-main-section">
        <div className="container">
          <div className="policy-layout-grid">
            
            {/* Left Content Column */}
            <div className="policy-content-col">

              {/* Section 1: Introduction */}
              <article id="section-1" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">01</span>
                  <h2 className="policy-section-heading">1. Introduction</h2>
                </div>
                <p className="policy-paragraph">
                  This Privacy Policy explains how <strong>Landmark Nest Pvt. Ltd.</strong> (referred to as &quot;Landmark Nest&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;) collects, uses, stores, discloses and protects your personal data when you visit <a href="https://mulberryhills.landmark-prop.com" target="_blank" rel="noopener noreferrer" style={{ color: "#d5ab28", textDecoration: "underline" }}>mulberryhills.landmark-prop.com</a> and its blog (together, the &quot;Website&quot;), submit an enquiry or site visit request, respond to our advertisements, or otherwise interact with us.
                </p>
                <p className="policy-paragraph">
                  Mulberry Hills is a DTCP approved, RERA registered gated community plotted development by Landmark Nest, located near Vijayapura Town, North Bangalore, with 83 plots planned across 5.5 acres in Phase 1.
                </p>
                <p className="policy-paragraph">
                  By using the Website or submitting your details to us, you confirm that you have read and understood this Privacy Policy and consent to the processing of your personal data as described here. If you do not agree, please do not use the Website or submit your information.
                </p>
              </article>

              {/* Section 2: Scope of This Policy */}
              <article id="section-2" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">02</span>
                  <h2 className="policy-section-heading">2. Scope of This Policy</h2>
                </div>
                <p className="policy-paragraph">This Policy applies to:</p>
                <ul className="policy-list">
                  <li className="policy-list-item">
                    The Website <strong>mulberryhills.landmark-prop.com</strong>, its blog and any related subdomains operated by us.
                  </li>
                  <li className="policy-list-item">
                    The enquiry form, &quot;Plan Your Visit&quot; form, callback requests and site visit bookings submitted through the Website.
                  </li>
                  <li className="policy-list-item">
                    Calls made to the sales numbers published on the Website and emails sent to our published email address.
                  </li>
                  <li className="policy-list-item">
                    Lead forms submitted through third party advertising platforms including Meta (Facebook and Instagram) and Google.
                  </li>
                  <li className="policy-list-item">
                    Communications with our sales team by phone, WhatsApp, SMS or email.
                  </li>
                  <li className="policy-list-item">
                    Visits to the Mulberry Hills project site or our marketing office, where visitor details are recorded.
                  </li>
                </ul>
                <div className="policy-callout">
                  <div className="policy-callout-title">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                    Third-Party Exclusion
                  </div>
                  <p>
                    This Policy does not apply to third party websites reached through links on our Website, including the Landmark Nest corporate website. Those operate under their own privacy policies.
                  </p>
                </div>
              </article>

              {/* Section 3: Personal Data We Collect */}
              <article id="section-3" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">03</span>
                  <h2 className="policy-section-heading">3. Personal Data We Collect</h2>
                </div>
                
                <div className="policy-subcards-grid">
                  <div className="policy-subcard">
                    <div className="policy-subcard-title">
                      <span className="policy-subcard-badge">3.1</span>
                      <span>Information You Provide Directly</span>
                    </div>
                    <ul className="policy-list">
                      <li className="policy-list-item">Full name</li>
                      <li className="policy-list-item">Mobile number and alternate contact number</li>
                      <li className="policy-list-item">Email address</li>
                      <li className="policy-list-item">The message or enquiry text you submit through the contact form</li>
                      <li className="policy-list-item">City or locality of residence</li>
                      <li className="policy-list-item">Plot size preference, budget range and purchase timeline</li>
                      <li className="policy-list-item">Preferred site visit date and time</li>
                      <li className="policy-list-item">Information shared when you request bank loan facilitation, such as employment type and loan requirement</li>
                    </ul>
                  </div>

                  <div className="policy-subcard">
                    <div className="policy-subcard-title">
                      <span className="policy-subcard-badge">3.2</span>
                      <span>Information Collected Automatically</span>
                    </div>
                    <ul className="policy-list">
                      <li className="policy-list-item">IP address and approximate location derived from it</li>
                      <li className="policy-list-item">Browser type, operating system and device type</li>
                      <li className="policy-list-item">Pages viewed, time spent on pages, scroll behaviour and referring URL</li>
                      <li className="policy-list-item">Cookie identifiers and similar tracking identifiers</li>
                    </ul>
                  </div>

                  <div className="policy-subcard">
                    <div className="policy-subcard-title">
                      <span className="policy-subcard-badge">3.3</span>
                      <span>Information From Third Parties</span>
                    </div>
                    <ul className="policy-list">
                      <li className="policy-list-item">Lead details received from advertising platforms such as Meta and Google when you submit an instant lead form.</li>
                      <li className="policy-list-item">Referral details shared by existing customers, channel partners or authorised property consultants.</li>
                    </ul>
                  </div>
                </div>

                <div className="policy-callout">
                  <div className="policy-callout-title">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                    Sensitive Data &amp; Documentation Note
                  </div>
                  <p>
                    We do not collect financial account details, government identification numbers, biometric data or health data through the Website. Documents required for plot booking, registration or loan processing, such as identity proof, address proof and income documents, are collected separately at the booking stage under a distinct consent and agreement process.
                  </p>
                </div>
              </article>

              {/* Section 4: How We Use Your Personal Data */}
              <article id="section-4" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">04</span>
                  <h2 className="policy-section-heading">4. How We Use Your Personal Data</h2>
                </div>
                <p className="policy-paragraph">We process your personal data for the following specific purposes:</p>
                <ul className="policy-list">
                  <li className="policy-list-item">To respond to your enquiry and share the layout plan, plot availability, pricing and approval documents.</li>
                  <li className="policy-list-item">To contact you by phone, WhatsApp, SMS or email regarding your enquiry.</li>
                  <li className="policy-list-item">To schedule and coordinate site visits to Mulberry Hills.</li>
                  <li className="policy-list-item">To process plot selection, booking, allotment and registration documentation.</li>
                  <li className="policy-list-item">To facilitate introductions to banks and financial institutions where you request bank loan assistance.</li>
                  <li className="policy-list-item">To send project updates, development progress and offers, where you have consented to receive them.</li>
                  <li className="policy-list-item">To measure and improve the performance of our advertising campaigns.</li>
                  <li className="policy-list-item">To improve the Website, its content and user experience.</li>
                  <li className="policy-list-item">To comply with applicable law, including obligations under the Real Estate (Regulation and Development) Act, 2016, and applicable tax legislation.</li>
                  <li className="policy-list-item">To establish, exercise or defend legal claims.</li>
                </ul>
                <p className="policy-paragraph" style={{ marginTop: "16px", fontStyle: "italic" }}>
                  We rely on your consent for marketing communications and on the necessity of performing a contract or complying with a legal obligation for the remaining purposes.
                </p>
              </article>

              {/* Section 5: Cookies & Tracking Technologies */}
              <article id="section-5" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">05</span>
                  <h2 className="policy-section-heading">5. Cookies and Tracking Technologies</h2>
                </div>
                <p className="policy-paragraph">
                  The Website uses cookies and similar technologies to operate correctly, remember your preferences, analyse traffic and measure advertising performance. These may include:
                </p>
                <ul className="policy-list">
                  <li className="policy-list-item">
                    <strong>Essential cookies:</strong> Required for the Website and its enquiry forms to function securely and properly.
                  </li>
                  <li className="policy-list-item">
                    <strong>Analytics cookies:</strong> Such as those used by Google Analytics, which help us understand how visitors interact with the Website.
                  </li>
                  <li className="policy-list-item">
                    <strong>Advertising and remarketing cookies:</strong> Such as the Meta Pixel and Google Ads tags, which allow us to show relevant advertisements to you on other platforms.
                  </li>
                </ul>
                <p className="policy-paragraph">
                  You can control or delete cookies through your browser settings. Disabling certain cookies may affect the functionality of the Website. You may also manage advertising preferences through the settings offered by Meta and Google.
                </p>
              </article>

              {/* Section 6: Disclosure of Personal Data */}
              <article id="section-6" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">06</span>
                  <h2 className="policy-section-heading">6. Disclosure of Personal Data</h2>
                </div>
                <p className="policy-paragraph">
                  <strong>We do not sell your personal data.</strong> We may share it strictly with:
                </p>
                <ul className="policy-list">
                  <li className="policy-list-item">Our internal sales, marketing and customer relationship teams.</li>
                  <li className="policy-list-item">Authorised channel partners and property consultants engaged to assist with enquiries and site visits, subject to strict confidentiality obligations.</li>
                  <li className="policy-list-item">Service providers who host our Website, manage our CRM, send communications, or provide analytics and advertising services.</li>
                  <li className="policy-list-item">Banks and financial institutions, only where you specifically request bank loan facilitation for your plot purchase.</li>
                  <li className="policy-list-item">Legal counsel, title verification professionals, registration agents, auditors and accountants where reasonably required.</li>
                  <li className="policy-list-item">Government authorities and regulators, including the Real Estate Regulatory Authority (RERA) and the Directorate of Town and Country Planning (DTCP), where disclosure is required by law or by a valid legal process.</li>
                  <li className="policy-list-item">A successor entity in the event of a merger, acquisition, restructuring or transfer of business assets.</li>
                </ul>
              </article>

              {/* Section 7: Data Retention */}
              <article id="section-7" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">07</span>
                  <h2 className="policy-section-heading">7. Data Retention</h2>
                </div>
                <p className="policy-paragraph">
                  We retain your personal data only for as long as necessary for the purposes described in this Policy:
                </p>
                <ul className="policy-list">
                  <li className="policy-list-item">Enquiry and lead data is retained for the duration of the sales cycle and for a reasonable period thereafter for follow up purposes.</li>
                  <li className="policy-list-item">Booking, allotment and registration records are retained for the period required under the Real Estate (Regulation and Development) Act, 2016, and applicable tax, corporate and property law.</li>
                  <li className="policy-list-item">Website analytics data is retained in line with the retention settings of the relevant analytics platform.</li>
                </ul>
                <p className="policy-paragraph">
                  Where retention is no longer necessary and no legal obligation requires us to keep the data, we securely delete or anonymise it.
                </p>
              </article>

              {/* Section 8: Data Security */}
              <article id="section-8" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">08</span>
                  <h2 className="policy-section-heading">8. Data Security</h2>
                </div>
                <p className="policy-paragraph">
                  We implement reasonable security practices and procedures to protect personal data against unauthorised access, disclosure, alteration and destruction. These include access controls, restricted internal access on a need-to-know basis, and use of reputable service providers.
                </p>
                <p className="policy-paragraph">
                  No method of transmission over the internet or method of electronic storage is completely secure. While we take reasonable steps to protect your data, we cannot guarantee absolute security.
                </p>
              </article>

              {/* Section 9: Your Rights */}
              <article id="section-9" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">09</span>
                  <h2 className="policy-section-heading">9. Your Rights</h2>
                </div>
                <p className="policy-paragraph">
                  Subject to applicable law, including the <strong>Digital Personal Data Protection Act, 2023</strong>, you may:
                </p>
                <ul className="policy-list">
                  <li className="policy-list-item">Request access to the personal data we hold about you.</li>
                  <li className="policy-list-item">Request correction of inaccurate, incomplete or outdated data.</li>
                  <li className="policy-list-item">Request erasure of your personal data where it is no longer required and no legal obligation requires its retention.</li>
                  <li className="policy-list-item">Withdraw consent for marketing communications at any time.</li>
                  <li className="policy-list-item">Nominate another individual to exercise your rights in the event of your death or incapacity.</li>
                  <li className="policy-list-item">Register a grievance with us regarding the processing of your personal data.</li>
                </ul>
                <p className="policy-paragraph">
                  To exercise any of these rights, contact us using the details in Section 13. We may need to verify your identity before acting on your request. We will respond within the timelines prescribed by applicable law.
                </p>
              </article>

              {/* Section 10: Marketing Communications and Opt Out */}
              <article id="section-10" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">10</span>
                  <h2 className="policy-section-heading">10. Marketing Communications and Opt Out</h2>
                </div>
                <p className="policy-paragraph">
                  If you have submitted your contact details, you may receive calls, WhatsApp messages, SMS or emails from us or our authorised representatives regarding Mulberry Hills and other Landmark Nest projects.
                </p>
                <p className="policy-paragraph">You may opt out at any time by:</p>
                <ul className="policy-list">
                  <li className="policy-list-item">Replying <strong>STOP</strong> to a WhatsApp or SMS message.</li>
                  <li className="policy-list-item">Using the unsubscribe link in any marketing email.</li>
                  <li className="policy-list-item">Writing to us at the email address given in Section 13.</li>
                </ul>
                <p className="policy-paragraph" style={{ marginTop: "14px", fontSize: "14.5px", color: "#616161" }}>
                  Even after you opt out of marketing, we may continue to contact you regarding an ongoing booking or transaction, or where required by law.
                </p>
              </article>

              {/* Section 11: Children */}
              <article id="section-11" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">11</span>
                  <h2 className="policy-section-heading">11. Children</h2>
                </div>
                <p className="policy-paragraph">
                  The Website is not directed at children. We do not knowingly collect personal data of any individual below the age of eighteen years. If we become aware that we have collected such data without verifiable consent from a parent or lawful guardian, we will delete it promptly.
                </p>
              </article>

              {/* Section 12: Changes to This Policy */}
              <article id="section-12" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">12</span>
                  <h2 className="policy-section-heading">12. Changes to This Policy</h2>
                </div>
                <p className="policy-paragraph">
                  We may update this Privacy Policy from time to time to reflect changes in our practices, technology or legal requirements. The revised version will be posted on this page with an updated effective date. Continued use of the Website after changes are posted constitutes acceptance of the revised Policy.
                </p>
              </article>

              {/* Section 13: Grievance Officer and Contact Details */}
              <article id="section-13" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">13</span>
                  <h2 className="policy-section-heading">13. Grievance Officer and Contact Details</h2>
                </div>
                <p className="policy-paragraph">
                  In accordance with the Information Technology Act, 2000, the rules made thereunder, and the Digital Personal Data Protection Act, 2023, the contact details of our Grievance Officer are set out below.
                </p>

                <div className="policy-grievance-box">
                  <div className="policy-grievance-header">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffd035" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    <h3 className="policy-grievance-title">Grievance Officer &amp; Nodal Authority</h3>
                  </div>
                  <div className="policy-grievance-grid">
                    <div className="policy-grievance-field">
                      <span className="policy-grievance-label">Designation</span>
                      <span className="policy-grievance-value">Grievance Officer</span>
                    </div>
                    <div className="policy-grievance-field">
                      <span className="policy-grievance-label">Entity</span>
                      <span className="policy-grievance-value">Landmark Nest Pvt. Ltd.</span>
                    </div>
                    <div className="policy-grievance-field">
                      <span className="policy-grievance-label">Project</span>
                      <span className="policy-grievance-value">Mulberry Hills, near Vijayapura Town, North Bangalore, Karnataka</span>
                    </div>
                    <div className="policy-grievance-field">
                      <span className="policy-grievance-label">Registered Address</span>
                      <span className="policy-grievance-value">#147, First Floor, S R K Nagar, MCECHS Layout, Bengaluru 560 077, Karnataka, India</span>
                    </div>
                    <div className="policy-grievance-field">
                      <span className="policy-grievance-label">Email</span>
                      <span className="policy-grievance-value">
                        <a href="mailto:privacy@landmarknest.com">privacy@landmarknest.com</a>
                      </span>
                    </div>
                    <div className="policy-grievance-field">
                      <span className="policy-grievance-label">Phone</span>
                      <span className="policy-grievance-value">
                        <a href="tel:+917090299399">+91 70902 99399</a>
                      </span>
                    </div>
                    <div className="policy-grievance-field">
                      <span className="policy-grievance-label">Working Hours</span>
                      <span className="policy-grievance-value">Monday to Saturday, 9:30 AM to 6:30 PM IST</span>
                    </div>
                  </div>
                </div>

                <p className="policy-paragraph" style={{ marginTop: "20px" }}>
                  We will acknowledge your complaint and endeavour to resolve it within the timelines prescribed under applicable law.
                </p>
              </article>

              {/* Section 14: Governing Law and Jurisdiction */}
              <article id="section-14" className="policy-section-card">
                <div className="policy-section-header">
                  <span className="policy-num-badge">14</span>
                  <h2 className="policy-section-heading">14. Governing Law and Jurisdiction</h2>
                </div>
                <p className="policy-paragraph">
                  This Privacy Policy is governed by and construed in accordance with the laws of India. Any dispute arising out of or in connection with this Policy shall be subject to the exclusive jurisdiction of the courts at Bengaluru, Karnataka.
                </p>
              </article>

            </div>

            {/* Right Sticky Sidebar */}
            <aside className="policy-sidebar-col">
              
              {/* Quick Navigation / Table of Contents */}
              <div className="policy-sidebar-card">
                <h3 className="policy-sidebar-title">Table of Contents</h3>
                <nav className="policy-toc-nav" aria-label="Privacy Policy Sections">
                  {SECTIONS.map((sec) => (
                    <a key={sec.id} href={`#${sec.id}`} className="policy-toc-link">
                      <span className="policy-toc-num">{sec.number}</span>
                      <span>{sec.title.replace(/^\d+\.\s*/, '')}</span>
                    </a>
                  ))}
                </nav>
              </div>

              {/* Direct Grievance Card */}
              <div className="policy-sidebar-card">
                <h3 className="policy-sidebar-title">Privacy Assistance</h3>
                <p style={{ fontSize: "13.5px", color: "#616161", lineHeight: "1.5", margin: "0 0 14px 0" }}>
                  Have questions about your data rights or need assistance with privacy settings?
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <a href="mailto:privacy@landmarknest.com" className="policy-support-link" style={{ margin: 0, color: "#2a2a28", fontWeight: 600 }}>
                    ✉ privacy@landmarknest.com
                  </a>
                  <a href="tel:+917090299399" className="policy-support-link" style={{ margin: 0, color: "#2a2a28", fontWeight: 600 }}>
                    ✆ +91 70902 99399
                  </a>
                </div>
              </div>

              {/* Visit Mulberry Hills CTA */}
              <div className="policy-cta-card">
                <h4 className="policy-cta-title">Explore Mulberry Hills</h4>
                <p className="policy-cta-desc">
                  DTCP approved &amp; RERA registered plotted community near Vijayapura Town, North Bangalore.
                </p>
                <a href="/#contact" className="policy-cta-btn">
                  Plan Your Site Visit
                </a>
              </div>

            </aside>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
