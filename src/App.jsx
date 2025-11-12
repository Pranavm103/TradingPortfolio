import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { User, Mail, TrendingUp, Phone } from 'lucide-react';
import vssImg from './assets/vss2.jpg';
import VideoSection from './components/VideoSection';

const profile = {
  name: 'Vivekanand Suvarnakar',
  title: 'Professional Portfolio Manager',
  location: 'Pune, India',
  tagline: 'Delivering consistent returns with disciplined risk management',
  bio: `Hi — I'm Vivek, a SEBI-registered portfolio manager with 6+ years of experience managing discretionary equity portfolios for HNI and retail clients. I focus on long-term growth, structured risk, and transparent reporting.`,
   

};

const performanceData = [
  { month: 'Jan', value: 100 },
  { month: 'Feb', value: 105 },
  { month: 'Mar', value: 110 },
  { month: 'Apr', value: 115 },
  { month: 'May', value: 112 },
  { month: 'Jun', value: 118 },
  { month: 'Jul', value: 125 },
  { month: 'Aug', value: 130 },
  { month: 'Sep', value: 128 },
  { month: 'Oct', value: 140 },
  { month: 'Nov', value: 150 },
  { month: 'Dec', value: 162 },
];

const services = [
  { title: 'Discretionary Portfolio Management', desc: 'Full account handling with custom risk profiles and monthly reporting.' },
  { title: 'Goal-based Investing', desc: 'Aligning portfolio construction with client goals like retirement or wealth creation.' },
  { title: 'Short-term Advisory', desc: 'Tactical advice for active clients who want trade-level recommendations.' },
  { title: 'Performance & Tax Reporting', desc: 'Quarterly P&L and tax-ready statements for your convenience.' },
];

const testimonials = [
  { name: 'Riya K.', text: 'Vivek transformed our portfolio — steady gains and clear communication.', role: 'Client' },
  { name: 'Sam D.', text: 'Transparent fees and excellent monthly reports. Highly recommended.', role: 'Client' },
];

function Hero() {
  return (
    <header className="bg-gradient-to-r from-sky-600 to-indigo-600 backdrop-blur-md border border-white/30 text-white py-14">
      
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
        <img
          src={vssImg}
          alt="avatar"
          className="w-40 h-40 rounded-full object-cover shadow-xl border-4 border-white ring-4 ring-white/20 hover:scale-105 transition-transform duration-300"
        />
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-bold">{profile.name}</h1>
          <p className="mt-2 text-md opacity-90">{profile.title} • {profile.location}</p>
          <p className="mt-4 max-w-xl">{profile.tagline}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 bg-white text-sky-700 px-4 py-2 rounded-lg shadow">Get Started</a>
            <a href="#performance" className="inline-flex items-center gap-2 border border-white px-4 py-2 rounded-lg">View Performance</a>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row items-center justify-center md:absolute md:top-4 md:right-8 space-y-2 md:space-y-0 md:space-x-6 text-sm mt-4 md:mt-0">
    
    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com/in/vivekanand-subhash-suvarnakar-21678a273/"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center space-x-1 hover:underline hover:text-blue-200"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M4.98 3.5c0 1.38-1.11 2.5-2.49 2.5S0 4.88 0 3.5 1.11 1 2.49 1 4.98 2.12 4.98 3.5zM.5 8.5h4.98V24H.5V8.5zm7.98 0H13v2.09c.7-1.33 2.48-2.71 5.1-2.71 5.45 0 6.45 3.58 6.45 8.23V24h-4.98v-7.71c0-1.84-.03-4.21-2.56-4.21-2.56 0-2.95 2-2.95 4.07V24H8.48V8.5z" />
      </svg>
      <span>LinkedIn</span>
    </a>

    {/* Phone */}
    <a
      href="tel:+91 7020707276"
      className="flex items-center space-x-1 hover:underline hover:text-blue-200"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V21a1 1 0 01-1 1C10.07 22 2 13.93 2 4a1 1 0 011-1h3.5c.55 0 1 .45 1 1 0 1.24.2 2.45.57 3.57.11.35.03.74-.24 1.02l-2.2 2.2z" />
      </svg>
      <span>+91 7020707276</span>
    </a>

    {/* Email */}
    <a
      href="mailto:vivekanandsuvarnakar@gmail.com"
      className="flex items-center space-x-1 hover:underline hover:text-blue-200"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M20 4H4a2 2 0 00-2 2v.01l10 6.32 10-6.32V6a2 2 0 00-2-2zm0 4.23l-8 5.05-8-5.05V18a2 2 0 002 2h12a2 2 0 002-2V8.23z" />
      </svg>
      <span>vivekanandsuvarnakar@gmail.com</span>
    </a>
  </div>
    </header>
  );
}

function Services() {
  return (
    <section id="services" className="py-12 container mx-auto px-6">
      <h2 className="text-2xl font-semibold mb-6">Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((s, i) => (
          <div key={i} className="p-6 border rounded-lg shadow-sm hover:shadow-lg hover:shadow-sky-500/20 hover:scale-105 transition-all duration-300 cursor-pointer bg-white hover:bg-gradient-to-br hover:from-white hover:to-sky-50">
            <h3 className="font-semibold text-lg">{s.title}</h3>
            <p className="mt-2 text-sm text-gray-700">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Performance() {
  return (
    <section id="performance" className="py-12 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-4">Portfolio Performance</h2>
        <p className="mb-6 text-gray-600">Month-by-month portfolio value (index-normalized). Past performance is not a guarantee of future results.</p>

        <div style={{ width: '100%', height: 320 }} className="bg-white rounded-lg p-4 shadow">
          <ResponsiveContainer>
            <LineChart data={performanceData} margin={{ top: 8, right: 24, left: 0, bottom: 6 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 bg-white rounded-lg shadow">AUM Managed<br/><strong>₹ 2.1 Cr</strong></div>
          <div className="p-4 bg-white rounded-lg shadow">Avg. Annual Return<br/><strong>16%</strong></div>
          <div className="p-4 bg-white rounded-lg shadow">Clients<br/><strong>18</strong></div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-12 container mx-auto px-6">
      <h2 className="text-2xl font-semibold mb-6">Testimonials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="p-6 border rounded-lg shadow-sm hover:shadow-lg hover:shadow-sky-500/20 hover:scale-105 transition-all duration-300 cursor-pointer bg-white hover:bg-gradient-to-br hover:from-white hover:to-sky-50"
          >
            <p className="text-gray-800">“{t.text}”</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                <User size={16} />
              </div>
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-gray-500">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

 

function Contact() {
  return (
    <section id="contact" className="py-12 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-2xl font-semibold">Get in touch</h2>
          <p className="mt-2 text-gray-600">Interested in account handling? Share basic details and we'll schedule a free consultation call.</p>

          <ul className="mt-6 space-y-3">
            <li className="flex items-center gap-3"><Phone size={16} /> <span className="text-sm">+91 7020707276</span></li>
            <li className="flex items-center gap-3"><Mail size={16} /> <span className="text-sm">vivekanandsuvarnakar@gmail.com</span></li>
          </ul>

          <div className="mt-6">
            <a href={`mailto:vivekanandsuvarnakar@gmail.com?subject=Client%20Inquiry&body=Hi%20${encodeURIComponent(profile.name)}%2C%0A%0AI%20want%20to%20discuss%20account%20handling%20services.`} className="inline-flex items-center gap-2 bg-sky-600 text-white px-4 py-2 rounded-lg shadow">Email to Enquire</a>
          </div>
        </div>

        <form name="contact" method="POST" data-netlify="true" className="p-6 bg-white rounded-lg shadow" onSubmit={(e) => { e.preventDefault(); window.location.href = `mailto:vivekanandsuvarnakar@gmail.com?subject=New%20Lead&body=Name:%20${encodeURIComponent(e.target.name.value)}%0AEmail:%20${encodeURIComponent(e.target.email.value)}%0APhone:%20${encodeURIComponent(e.target.phone.value)}%0AMessage:%20${encodeURIComponent(e.target.message.value)}`; }}>
          <input type="hidden" name="form-name" value="contact" />
          <div className="grid grid-cols-1 gap-3">
            <label className="text-sm">Name</label>
            <input name="name" required className="border px-3 py-2 rounded" />

            <label className="text-sm mt-2">Email</label>
            <input name="email" type="email" required className="border px-3 py-2 rounded" />

            <label className="text-sm mt-2">Phone</label>
            <input name="phone" required className="border px-3 py-2 rounded" />

            <label className="text-sm mt-2">Message</label>
            <textarea name="message" rows={4} className="border px-3 py-2 rounded" defaultValue={"I'd like to know about account handling and fees."} />

            <div className="mt-4">
              <button type="submit" className="bg-sky-600 text-white px-4 py-2 rounded">Send Enquiry</button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

function Pricing() {
  const pricingPlans = [
    {
      title: "Starter",
      desc: "For investors starting with ₹2 Lakh+ AUM",
      price: "0.5% per annum (min ₹5,000)",
    },
    {
      title: "Growth",
      desc: "Recommended for diversified portfolios",
      price: "1% per annum (min ₹15,000)",
    },
    {
      title: "Custom",
      desc: "For HNI / tailored service",
      price: "Custom fee — contact for quote",
    },
  ];

  return (
    <section id="pricing" className="py-12 container mx-auto px-6">
      <h2 className="text-2xl font-semibold mb-6">Pricing</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pricingPlans.map((plan, i) => (
          <div
            key={i}
            className="p-6 border rounded-lg shadow-sm hover:shadow-lg hover:shadow-sky-500/20 hover:scale-105 transition-all duration-300 cursor-pointer bg-white hover:bg-gradient-to-br hover:from-white hover:to-sky-50"
          >
            <h3 className="font-semibold text-lg">{plan.title}</h3>
            <p className="mt-2 text-sm text-gray-700">{plan.desc}</p>
            <div className="mt-4 font-bold">{plan.price}</div>
          </div>
        ))}
      </div>
    </section>
  );
}


export default function TradingPortfolioSite() {
  return (
    <div className="min-h-screen font-sans text-gray-800">
      <Hero />
      <main>
        <Services />
        <Performance />
        <VideoSection />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>

      <footer className="py-6 bg-slate-800 text-white mt-8">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-semibold">{profile.name}</div>
            <div className="text-sm text-gray-300">{profile.title} • {profile.location}</div>
          </div>
          <div className="text-sm text-gray-300">© {new Date().getFullYear()} {profile.name}. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
