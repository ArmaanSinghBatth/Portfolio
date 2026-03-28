import React, { useState, useEffect } from 'react';
import { 
  Home, 
  User, 
  FileText, 
  Briefcase, 
  Server, 
  Mail, 
  Menu, 
  X, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Github, 
  ChevronDown,
  ExternalLink,
  MapPin, 
  Phone, 
  Smile, 
  Clipboard, 
  Headset, 
  Users, 
  Smartphone, 
  ChevronRight, 
  Code2, 
  Cpu, 
  Globe, 
  Database, 
  ShieldCheck, 
  Cloud,
  Lightbulb,
  Layout,
  Quote,
  Send,
  CheckCircle,
  AlertCircle,
  Link as LinkIcon,
  Calendar,
  GraduationCap,
  Sparkles,
  Award
} from 'lucide-react';

// --- UI Components ---

const Sidebar = ({ activeSection, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const navItems = [
    { id: 'Home', icon: <Home size={20} />, label: 'Home' },
    { id: 'About', icon: <User size={20} />, label: 'About' },
    { id: 'Resume', icon: <FileText size={20} />, label: 'Resume' },
    { id: 'Portfolio', icon: <Briefcase size={20} />, label: 'Portfolio' },
    { id: 'Services', icon: <Server size={20} />, label: 'Services' },
    { id: 'Testimonials', icon: <Users size={20} />, label: 'Testimonials' },
    { id: 'Contact', icon: <Mail size={20} />, label: 'Contact' },
  ];

  const handleNavClick = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden animate-in fade-in duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside className={`fixed top-0 left-0 h-screen bg-[#040b14] text-white z-50 transition-all duration-300 transform font-sans
        ${isMobileMenuOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0 lg:w-[15%]'}`}>
        
        <div className="flex flex-col h-full p-8 overflow-y-auto">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-6">My Portfolio</h1>
            <div className="w-32 h-32 mx-auto mb-4 rounded-full border-8 border-[#282f37] overflow-hidden bg-gray-800">
              <img 
                src="/images/profile.jpg" 
                alt="Armaan Singh" 
                className="w-full h-full object-cover"
                onError={(e) => e.target.src = 'https://via.placeholder.com/200'}
              />
            </div>
            <h2 className="text-xl font-bold uppercase tracking-wider text-white">Armaan Singh</h2>
            
            <div className="flex justify-center gap-3 mt-4">
              <SocialIcon href="#" icon={<Facebook size={16} />} />
              <SocialIcon href="#" icon={<Instagram size={16} />} />
              <SocialIcon href="https://www.linkedin.com/in/armaan-singh62/" icon={<Linkedin size={16} />} />
              <SocialIcon href="https://github.com/ArmaanSinghBatth" icon={<Github size={16} />} />
            </div>
          </div>

          <nav className="flex-grow">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-4 w-full px-4 py-3 rounded-lg transition-colors group
                      ${activeSection === item.id ? 'text-blue-400 bg-blue-500/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                  >
                    <span className={`${activeSection === item.id ? 'text-blue-400' : 'text-gray-500 group-hover:text-blue-400'}`}>
                      {item.icon}
                    </span>
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-xs text-gray-500 text-center mt-8">
            © 2025 Armaan Singh
          </div>
        </div>
      </aside>
    </>
  );
};

// THE COMPONENT LOGIC FOR LINKS
const SocialIcon = ({ icon, href = "#", className = "w-8 h-8" }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className={`${className} rounded-full bg-[#212431] flex items-center justify-center hover:bg-blue-500 transition-colors transform hover:scale-110`}
  >
    {icon}
  </a>
);

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-12 font-sans">
    <h2 className="text-4xl font-bold text-[#173b6c] relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-16 after:h-1.5 after:bg-blue-500">
      {title}
    </h2>
    {subtitle && <p className="mt-6 text-xl text-gray-600 leading-relaxed ">{subtitle}</p>}
  </div>
);

const ProgressBar = ({ label, percentage }) => (
  <div className="mb-8 group font-sans">
    <div className="flex justify-between mb-2">
      <span className="text-base font-bold uppercase text-[#050d18] tracking-wide">{label}</span>
      <span className="text-base font-bold text-[#050d18]">{percentage}%</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
      <div 
        className="bg-blue-600 h-full rounded-full transition-all duration-1000 ease-out group-hover:bg-blue-500" 
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  </div>
);

// --- Main Application ---

export default function App() {
  const [activeSection, setActiveSection] = useState('Home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const FORMSPREE_ID = "xdakdveg";

  const [formStatus, setFormStatus] = useState('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const words = ["a Cloud Architect ", "a Front-End Developer", "a Full-Stack Developer 💻"];
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const currentWord = words[wordIndex];
      const shouldDelete = isDeleting;
      
      setText(shouldDelete 
        ? currentWord.substring(0, text.length - 1) 
        : currentWord.substring(0, text.length + 1)
      );

      setTypingSpeed(shouldDelete ? 75 : 150);

      if (!shouldDelete && text === currentWord) {
        setIsDeleting(true);
        setTypingSpeed(2000);
      } else if (shouldDelete && text === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
        setTypingSpeed(500);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, typingSpeed]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('section').forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-white relative font-sans">
      <button 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="fixed top-4 right-4 z-[60] lg:hidden bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <Sidebar 
        activeSection={activeSection} 
        isMobileMenuOpen={isMobileMenuOpen} 
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <main className="lg:ml-[15%] w-full lg:w-[85%] transition-all duration-300">
        
        {/* Hero Section */}
        <section 
          id="Home" 
          className="relative h-screen flex flex-col justify-center items-center lg:items-start lg:px-20 text-white  bg-cover bg-center overflow-hidden"
          style={{ backgroundImage: "linear-gradient(rgba(5, 13, 24, 0.4), rgba(5, 13, 24, 0.4)), url('/images/hero-section1.jpg')" }}
        >
          <div className="z-10 text-center lg:text-left animate-in fade-in zoom-in-95 duration-1000 px-6">
            <h1 className="text-6xl lg:text-8xl font-bold mb-8 tracking-tight drop-shadow-lg">Armaan Singh</h1>
            <p className="text-2xl lg:text-4xl font-light tracking-wide mb-12 opacity-95 min-h-[1.5em]">
              I'm <span className="font-bold border-b-4 border-blue-400 text-blue-400">{text}</span>
              <span className="animate-pulse ml-1 text-blue-400 font-bold">|</span>
            </p>
            <button 
              onClick={() => document.getElementById('About').scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-4 bg-blue-600 hover:bg-blue-700 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-2xl flex items-center gap-2 group mx-auto lg:mx-0"
            >
              Get Started <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="absolute bottom-10 left-1/2 lg:left-20 transform -translate-x-1/2 lg:translate-x-0 animate-bounce">
            <ChevronDown size={40} className="opacity-60" />
          </div>
        </section>

        {/* About Section - AWS Certification Focus */}
        <section id="About" className="py-24 px-10 lg:px-24 bg-white overflow-hidden">
          <div className="container mx-auto">
            <SectionTitle 
              title="About Me " 
              subtitle="Hi, I'm Armaan Singh, a passionate and driven Computer Engineering student with a strong interest in Cloud Computing, Web Development, AI and real-world problem-solving through technology. Over the past few years, I’ve worked on several hands-on projects—from building smart systems  to developing full-stack web applications using modern frameworks like React and Node.js. I enjoy combining creativity with logic to build efficient, user-friendly solutions, and I’m always eager to learn new tools and collaborate on meaningful innovations." 
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mt-16">
              <div className="lg:col-span-4 animate-in fade-in slide-in-from-left-8 duration-1000">
                <div className="relative group">
                   <div className="absolute -inset-4 bg-blue-500/10 rounded-2xl blur-xl group-hover:bg-blue-500/20 transition-all duration-500"></div>
                   <img 
                    src="/images/about-img.jpg" 
                    alt="Armaan Singh" 
                    className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/5] hover:scale-[1.02] transition-transform duration-500 grayscale-[20%] hover:grayscale-0"
                    onError={(e) => e.target.src = 'https://via.placeholder.com/500x600'}
                  />
                </div>
              </div>
              
              <div className="lg:col-span-8 animate-in fade-in slide-in-from-right-8 duration-1000 delay-200 font-sans">
                <h3 className="text-3xl font-bold text-[#173b6c] mb-6 flex items-center gap-3">
                  <Award className="text-blue-500" /> AWS Solutions Architect & Full Stack Developer.
                </h3>
                <p className="italic text-xl text-gray-600 mb-10 leading-relaxed bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500 shadow-sm">
                  "Certified AWS Solutions Architect focused on hosting high-performance websites and architecting scalable cloud infrastructure using EC2, Load Balancers, S3, and Auto Scaling."
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 text-lg text-gray-700">
                  <AboutDetailItem icon={<Calendar />} label="Birthday" value="02 October " />
                  <AboutDetailItem icon={<Globe />} label="Website" value="www.armaansinghbatth.com" />
                  {/* <AboutDetailItem icon={<Phone />} label="Phone" value="+91 9XXXXXXXX9" /> */}
                  <AboutDetailItem icon={<MapPin />} label="City" value="Punjab, India" />
                  <AboutDetailItem icon={<User />} label="Age" value="21" />
                  <AboutDetailItem icon={<GraduationCap />} label="Degree" value="Bachelor's in Computer Science" />
                  <AboutDetailItem icon={<Mail />} label="Email" value="armaansingh62.as2003@gmail.com" />
                  <AboutDetailItem icon={<Briefcase />} label="Freelance" value="Available" color="text-green-600" />
                </div>

                <div className="mt-12 space-y-6 text-xl leading-relaxed text-gray-600">
                  <p>
                    I specialize in modernizing legacy workflows and building greenfield projects using React, Node.js, and specialized AI models. My technical foundation is built on modern frameworks and cloud architectures, ensuring that the applications I build are scalable and future-ready. 
                  </p>
                </div>

                {/* <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-16 font-sans">
                  <CounterBox icon={<Smile size={32} />} count="232" label="Happy Clients" />
                  <CounterBox icon={<Clipboard size={32} />} count="521" label="Projects" />
                  <CounterBox icon={<Headset size={32} />} count="1,453" label="Support Hours" />
                  <CounterBox icon={<Users size={32} />} count="32" label="Collaborators" />
                </div> */}
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-24 px-10 lg:px-24 bg-[#f5f8fd]">
          <div className="container mx-auto">
            <SectionTitle 
              title="Skills" 
              subtitle="I have a strong foundation in Cloud Architecture, Linux, web development (HTML, CSS, JavaScript, React, Node.js), AI/ML (YOLO, OCR, clustering, optical flow), and database management (MySQL, Supabase). I'm skilled at building smart systems, integrating APIs, and working on real-world tech projects with clean UI/UX and efficient backend logic."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-4">
              <div>
                <ProgressBar label="AWS Cloud" percentage={100} />
                <ProgressBar label="HTML / CSS" percentage={100} />
                <ProgressBar label="React JS" percentage={100} />
                <ProgressBar label="Node.js" percentage={100} />
              </div>
              <div>
                <ProgressBar label="Linux" percentage={100} />
                <ProgressBar label="MongoDB / SQL Database" percentage={95} />
                <ProgressBar label="Python / AI" percentage={92} />
                <ProgressBar label="UI/UX Design " percentage={99} />
              </div>
            </div>
          </div>
        </section>

        {/* Resume Section */}
        <section id="Resume" className="py-24 px-10 lg:px-24 bg-white">
          <div className="container mx-auto">
            <SectionTitle title="Resume " subtitle="A detailed summary of my academic background and professional journey in technology." />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 font-sans">
              <div>
                <h3 className="text-3xl font-bold text-[#173b6c] mb-10 border-b pb-4 uppercase tracking-widest flex items-center gap-3">
                  <Globe size={28} className="text-blue-500" /> Education
                </h3>
                <ResumeItem 
                  title="Bachelor of Technology in Computer Science"
                  period="2022 - 2026"
                  org="Amity University Punjab, Mohali"
                  desc="Currently pursuing B.Tech with a focus on Cloud Architecture and Artificial Intelligence. Actively contributing to research papers and projects in Computer Vision."
                />
                <ResumeItem 
                  title="Senior Secondary Education (XII)"
                  period="2020 - 2022"
                  org="Ryan International School, Sector 49, Chandigarh"
                  desc="Completed high school under the CBSE board with Non-Medical stream."
                />
                <ResumeItem 
                  title="Primary & Secondary Education"
                  period=" 2020"
                  org="Yadavindra Public School, Sector 51, S.A.S Nagar, Mohali"
                //   desc="Completed foundational schooling with excellence, cultivating early interests in mathematics and technology throughout my primary and middle school years."
                />
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#173b6c] mb-10 border-b pb-4 uppercase tracking-widest flex items-center gap-3">
                  <Briefcase size={28} className="text-blue-500" /> Professional Experience
                </h3>
                <ResumeItem 
                  title="Software Developer Intern"
                  period="June 2025 - Present"
                  org="RG Startup"
                  desc="Responsible for building and scaling full-stack web platforms using the MERN stack (MongoDB, Express, React, Node.js). Implementing complex UI features, optimizing API response times, and collaborating in Agile sprints."
                />
                <ResumeItem 
                  title="Cybersecurity Intern"
                  period="June 2024 - Aug 2024"
                  org="STPI Mohali"
                  desc="Conducted research on steganography-based data security methods. Designed and prototyped security tools, and worked on translating complex Kali Linux penetration testing processes into intuitive web-based dashboards."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="Portfolio" className="py-24 px-10 lg:px-24 bg-[#f5f8fd]">
          <div className="container mx-auto">
            <SectionTitle title="Portfolio " subtitle="A showcase of my recent technical projects across cybersecurity, AI, and web development." />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              <ProjectCard 
                title="Safe Data" 
                category="Cybersecurity" 
                img="/images/safe-data.png" 
                desc="An advanced image steganography tool for securely embedding sensitive data within digital images." 
              />
              <ProjectCard 
                title="Fin AI" 
                category="Cloud & AI" 
                img="/images/fin-ai.png" 
                desc="A comprehensive cloud-based AI finance assistant system providing intelligent insights." 
              />
              <ProjectCard 
                title="News Website" 
                category="Web Development" 
                img="/images/news-web.png" 
                desc="Responsive news platform designed for seamless content delivery and real-time updates." 
              />
              <ProjectCard 
                title="Vehicle Speed Detector" 
                category="Computer Vision" 
                img="images/speed-detector.png" 
                desc="AI system utilizing computer vision to detect and estimate vehicle speeds in real-time." 
              />
              <ProjectCard 
                title="Local OPD" 
                category="Healthcare Tech" 
                img="/images/opd.png" 
                desc="Clinic management system for streamlining department operations and patient booking." 
              />
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="Services" className="py-24 px-10 lg:px-24 bg-white">
          <div className="container mx-auto">
            <SectionTitle title="Services " subtitle="Leveraging modern technology to provide scalable, high-impact digital solutions." />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              <ServiceCard icon={<Cloud />} title="Cloud Architecture" desc="Designing resilient infrastructure on AWS and Azure." />
              <ServiceCard icon={<Code2 />} title="Full-Stack Web Dev" desc="High-performance applications using React and Node.js." />
              <ServiceCard icon={<Cpu />} title="AI & Intelligent Data" desc="Deploying intelligent models integrated with optimized databases." />
              <ServiceCard icon={<Smartphone />} title="App Design (UI/UX)" desc="Creating user-centric mobile interfaces in Figma." />
              <ServiceCard icon={<Lightbulb />} title="Technical Consulting" desc="Providing expert technical advice and rapid prototyping." />
              <ServiceCard icon={<Layout />} title="UI/UX Prototyping" desc="Transforming static designs into interactive high-fidelity prototypes." />
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="Testimonials" className="py-24 px-10 lg:px-24 bg-[#f5f8fd]">
          <div className="container mx-auto">
            <SectionTitle title="Testimonials " subtitle="Hear what mentors and colleagues have to say about our collaborative work." />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
              <TestimonialCard 
                quote="Armaan demonstrated exceptional technical depth during his internship. His ability to simplify complex Kali Linux workflows into accessible web interfaces was truly impressive."
                author="Nitin"
                role="Cyber Head, STPI Mohali"
                img="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100"
              />
              <TestimonialCard 
                quote="A proactive developer who picks up new stacks remarkably fast. His contributions to our MERN platform at RG Startup directly improved API performance."
                author="Lakshay Kumar"
                role="Lead Developer, RG Startup"
                img="/images/lakshay.png"
              />
              <TestimonialCard 
                quote="Working with Armaan on AI and cloud computing projects during college was smooth and productive. He brings clarity, technical depth, and practical implementation skills."
                author="Dr. Harvinder Singh"
                role="Associate Professor, Amity University"
                img="/images/harvinder.png"
              />
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="Contact" className="py-24 px-10 lg:px-24 bg-white border-t border-gray-100">
          <div className="container mx-auto">
            <SectionTitle title="Contact ✉️" subtitle="Let's build something great together." />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 shadow-2xl rounded-3xl overflow-hidden bg-white mt-12 border border-gray-100 font-sans">
              <div className="p-12">
                <h3 className="text-3xl font-bold mb-10 text-[#050d18]">Get In Touch</h3>
                <div className="space-y-10 font-bold">
                  <ContactInfo icon={<MapPin className="text-blue-600" size={28} />} title="Location" info="IT CITY MOHALI, PUNJAB, INDIA" />
                  <ContactInfo icon={<Phone className="text-blue-600" size={28} />} title="Call" info="+91 98XXXXXXX9" />
                  <ContactInfo icon={<Mail className="text-blue-600" size={28} />} title="Email" info="armaansingh62.as2003@gmail.com" />
                </div>
              </div>
              <div className="p-12 bg-gray-50 border-t lg:border-t-0 lg:border-l border-gray-100 relative min-h-[500px]">
                {formStatus === 'success' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12 bg-white z-20 animate-in fade-in zoom-in duration-500 rounded-r-3xl">
                    <CheckCircle size={100} className="text-green-500 mb-8" />
                    <h3 className="text-3xl font-bold text-[#050d18] mb-4">Message Sent!</h3>
                    <p className="text-xl text-gray-600">Thank you, Armaan will get back to you shortly.</p>
                  </div>
                )}

                {formStatus === 'error' && (
                  <div className="absolute top-6 left-6 right-6 bg-red-50 text-red-600 p-6 rounded-2xl flex items-center gap-4 z-30 animate-in slide-in-from-top duration-300">
                    <AlertCircle size={24} />
                    <p className="text-base font-semibold">Failed to send message. Please try again.</p>
                    <button onClick={() => setFormStatus('idle')} className="ml-auto text-sm underline font-bold">Dismiss</button>
                  </div>
                )}

                <form className={`space-y-6 transition-all duration-300 ${formStatus === 'sending' ? 'opacity-50 blur-sm' : 'opacity-100'}`} onSubmit={handleFormSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-bold">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Your Name</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe" 
                        className="p-4 border border-gray-200 rounded-xl w-full outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all text-lg" 
                      />
                    </div>
                    <div className="space-y-2 font-bold">
                      <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Your Email</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com" 
                        className="p-4 border border-gray-200 rounded-xl w-full outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all text-lg" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2 font-bold">
                    <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Subject</label>
                    <input 
                      type="text" 
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Project Inquiry" 
                      className="p-4 border border-gray-200 rounded-xl w-full outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all text-lg" 
                    />
                  </div>
                  <div className="space-y-2 font-bold">
                    <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Message</label>
                    <textarea 
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your project..." 
                      rows="5" 
                      className="p-4 border border-gray-200 rounded-xl w-full outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all text-lg"
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="bg-blue-600 text-white px-10 py-5 rounded-2xl hover:bg-blue-700 transition-all w-full font-bold text-xl flex items-center justify-center gap-3 transform active:scale-95 disabled:bg-gray-400 shadow-xl shadow-blue-500/20 font-sans uppercase tracking-widest"
                  >
                    {formStatus === 'sending' ? 'Sending...' : (
                      <>
                        <Send size={24} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <footer className="py-16 bg-[#040b14] text-white text-center font-sans">
          <div className="container mx-auto px-6">
            <h3 className="text-3xl font-bold mb-6 uppercase tracking-[0.2em]">Armaan Singh</h3>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">Building the next generation of digital solutions with code, innovation, and creative design.</p>
                        <div className="flex justify-center gap-3 mt-4">
              <SocialIcon href="#" icon={<Facebook size={16} />} />
              <SocialIcon href="#" icon={<Instagram size={16} />} />
              <SocialIcon href="https://www.linkedin.com/in/armaan-singh62/" icon={<Linkedin size={16} />} />
              <SocialIcon href="https://github.com/ArmaanSinghBatth" icon={<Github size={16} />} />
            </div>
            <p className="text-sm text-gray-500 font-medium font-sans">© Copyright 2025. All Rights Reserved.</p>
          </div>
        </footer>

      </main>
    </div>
  );
}

// --- Helper Components ---

const AboutDetailItem = ({ icon, label, value, color = "text-gray-700" }) => (
  <div className="flex items-center gap-4 group font-sans">
    <div className="text-blue-500 group-hover:scale-110 transition-transform duration-300 bg-white p-2 rounded-lg shadow-sm border border-gray-100">
      {React.cloneElement(icon, { size: 22 })}
    </div>
    <div className="flex items-center gap-2">
      <span className="font-bold text-[#050d18] uppercase text-sm tracking-widest w-24 inline-block">{label}:</span>
      <span className={`${color} font-medium`}>{value}</span>
    </div>
  </div>
);

const ResumeItem = ({ title, period, org, desc }) => (
  <div className="relative pl-10 border-l-4 border-blue-500 pb-12 last:pb-0 group font-sans">
    <div className="absolute top-0 left-[-12px] w-5 h-5 rounded-full bg-white border-4 border-blue-500 group-hover:bg-blue-500 transition-colors shadow-sm"></div>
    <h4 className="text-2xl font-bold text-[#050d18] uppercase tracking-tight group-hover:text-blue-600 transition-colors">{title}</h4>
    <span className="inline-block bg-blue-50 text-blue-700 px-6 py-2 my-4 font-bold text-sm rounded-lg shadow-sm border border-blue-100">{period}</span>
    <p className="italic text-lg mb-3 text-gray-800 font-bold">{org}</p>
    <p className="text-gray-600 text-lg leading-relaxed">{desc}</p>
  </div>
);

const ProjectCard = ({ title, category, img, desc }) => (
  <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100 font-sans">
    <div className="relative h-64 overflow-hidden">
      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute inset-0 bg-[#040b14]/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 font-bold">
        <a href="#" className="p-4 bg-blue-600 rounded-full text-white hover:bg-blue-500 transition-colors shadow-xl"><ExternalLink size={24} /></a>
      </div>
    </div>
    <div className="p-10 font-sans">
      <span className="text-xs font-bold text-blue-600 uppercase tracking-[0.2em]">{category}</span>
      <h4 className="text-2xl font-bold mt-2 mb-4 text-[#050d18]">{title}</h4>
      <p className="text-gray-500 text-lg leading-relaxed">{desc}</p>
    </div>
  </div>
);

const ServiceCard = ({ icon, title, desc }) => (
  <div className="p-10 text-center bg-white rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all group h-full border border-gray-100 flex flex-col items-center font-sans">
    <div className="w-20 h-20 mb-8 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-blue-500/20 group-hover:shadow-lg">
      {React.cloneElement(icon, { size: 40 })}
    </div>
    <h4 className="text-2xl font-bold mb-6 text-[#050d18] uppercase tracking-tight font-sans">{title}</h4>
    <p className="text-gray-500 text-lg leading-relaxed">{desc}</p>
  </div>
);

const TestimonialCard = ({ quote, author, role, img }) => (
  <div className="p-10 bg-white rounded-3xl shadow-md border border-gray-100 relative group hover:shadow-xl transition-all flex flex-col h-full font-sans">
    <Quote className="absolute top-8 right-8 text-blue-100 group-hover:text-blue-200 transition-colors" size={60} />
    <p className="text-gray-600 italic mb-10 relative z-10 leading-relaxed text-lg flex-grow">"{quote}"</p>
    <div className="flex items-center gap-5">
      <img src={img} alt={author} className="w-16 h-16 rounded-full object-cover border-4 border-gray-50 shadow-md" />
      <div>
        <h4 className="font-bold text-xl text-[#050d18]">{author}</h4>
        <p className="text-sm text-blue-600 font-bold uppercase tracking-widest">{role}</p>
      </div>
    </div>
  </div>
);

const ContactInfo = ({ icon, title, info }) => (
  <div className="flex items-start gap-6 group font-sans">
    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-xl text-gray-800 uppercase tracking-tighter mb-1 font-sans">{title}</h4>
      <p className="text-gray-600 text-lg break-all font-bold">{info}</p>
    </div>
  </div>
);