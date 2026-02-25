import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Users, Award, Phone, Mail, MapPin, Clock, ChevronRight, Star, Play, Menu, X, Check, ArrowRight, Sparkles, GraduationCap, Atom, FileText, Info, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import logo from "../assets/logo-bg.png";

const PhysicsTeacherWebsite = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [formTab, setFormTab] = useState('form');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        course: '',
        board: '',
        previousScore: '',
        message: ''
    });
    const [particles, setParticles] = useState([]);

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const staggerContainer = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const features = [
        { icon: Users, title: "Expert Faculty", desc: "Learn from experienced professionals" },
        { icon: BookOpen, title: "Comprehensive Curriculum", desc: "Industry-relevant course content" },
        { icon: Award, title: "Certification", desc: "Recognized certificates upon completion" },
        { icon: Clock, title: "Flexible Timing", desc: "Choose your convenient schedule" }
    ];

    const steps = [
        { number: "01", title: "Fill Application", desc: "Complete the admission form below" },
        { number: "02", title: "Document Verification", desc: "Submit required documents" },
        { number: "03", title: "Payment Process", desc: "Complete fee payment" },
        { number: "04", title: "Start Learning", desc: "Begin your educational journey" }
    ];


    // Initialize EmailJS
    useEffect(() => {
        emailjs.init('qytR1dEokTQeeEL_N');
    }, []);

    // Generate floating particles for background
    useEffect(() => {
        const newParticles = Array.from({ length: 20 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 4 + 2,
            duration: Math.random() * 20 + 10
        }));
        setParticles(newParticles);
    }, []);

    const navItems = [
        { id: 'home', label: 'Home', icon: <Atom className="w-4 h-4" /> },
        { id: 'about', label: 'About', icon: <Users className="w-4 h-4" /> },
        { id: 'courses', label: 'Courses', icon: <BookOpen className="w-4 h-4" /> },
        { id: 'admission', label: 'Admission', icon: <GraduationCap className="w-4 h-4" /> },
        { id: 'videos', label: 'Videos', icon: <Play className="w-4 h-4" /> },
        { id: 'contact', label: 'Contact', icon: <Phone className="w-4 h-4" /> }
    ];

    const courses = [
        {
            title: 'Class 10th',
            boards: ['UP Board', 'CBSE Board'],
            features: ['Complete Physics Syllabus', 'Practice Papers', 'Doubt Sessions'],
            gradient: 'from-blue-500 to-cyan-500'
        },
        {
            title: 'Class 12th',
            boards: ['UP Board', 'CBSE Board'],
            features: ['Advanced Physics', 'JEE/NEET Prep', 'Lab Practicals'],
            gradient: 'from-purple-500 to-pink-500'
        },
        {
            title: 'ITI',
            boards: ['Technical Physics'],
            features: ['Applied Physics', 'Industrial Applications', 'Practical Training'],
            gradient: 'from-orange-500 to-red-500'
        },
        {
            title: 'Graduation/Diploma',
            boards: ['B.Sc Physics', 'Engineering Physics'],
            features: ['University Level Physics', 'Research Methods', 'Advanced Topics'],
            gradient: 'from-green-500 to-teal-500'
        }
    ];

    const videos = [
        { id: 'f06Qp_7VOgw', title: 'Electrostatic Potential - Full Explanation' },
        { id: 'SFIxTP5cb0w', title: 'Current Electricity | 12 Physics | Chapter-3 Full Chapter in One Shot' },
        { id: 'vKl3D-cYsJ4', title: 'Ray Optics Full Chapter in One Shot | Class-12 Physics | CBSE Term-II' }
    ];

    const handleInputChange = (e) => {
        // e.preventDefault();
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validate form
        if (!formData.name || !formData.email || !formData.phone || !formData.course || !formData.board) {
            alert('Please fill in all required fields!');
            return;
        }

        try {
            // Send email to admin
            const result = await emailjs.send(
                'service_ov5zjli',
                'template_79cbj4a',
                {
                    to_email: 'ashutoshparihar51@gmail.com',
                    student_name: formData.name,
                    student_email: formData.email,
                    student_phone: formData.phone,
                    course: formData.course,
                    board: formData.board,
                    previous_score: formData.previousScore || 'Not provided',
                    message: formData.message || 'No additional message'
                }
            );
            
            console.log('Email sent successfully:', result);
            alert('Admission form submitted successfully! We will contact you soon.');
            setIsSubmitted(true);
            
            // Reset form after 3 seconds
            setTimeout(() => {
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    course: '',
                    board: '',
                    previousScore: '',
                    message: ''
                });
                setIsSubmitted(false);
            }, 3000);
        } catch (error) {
            console.error('Error sending email:', error);
            alert('Error submitting form: ' + (error.text || error.message || 'Unknown error') + '. Please try again or contact us directly at 9837991313');
        }
    };

    const HomePage = () => (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen relative overflow-hidden"
        >
            {/* Animated Background Particles */}
            <div className="absolute inset-0 overflow-hidden">
                {particles.map((particle) => (
                    <motion.div
                        key={particle.id}
                        className="absolute bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20"
                        style={{
                            width: particle.size,
                            height: particle.size,
                            left: `${particle.x}%`,
                            top: `${particle.y}%`
                        }}
                        animate={{
                            x: [0, 30, -30, 0],
                            y: [0, -30, 30, 0]
                        }}
                        transition={{
                            duration: particle.duration,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    />
                ))}
            </div>

            {/* Hero Section */}
            <motion.div className="relative z-10 px-6 py-20 text-center">
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8"
                >
                     <div className="inline-flex items-center justify-center w-50 mx-auto mb-6">
                    <img src={logo} alt="KK Physics Academy" className="w-15 rounded-full" />
                        {/* <Atom className="w-16 h-16 text-white animate-pulse" /> */}
                    </div> 
                </motion.div>

                <motion.h1
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
                >
                    Krishna Parihar
                </motion.h1>

                <motion.p
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-xl md:text-2xl mb-8 text-gray-700"
                >
                    Master Physics with Expert Guidance
                </motion.p>

                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-wrap justify-center gap-4 mb-12"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveTab('admission')}
                        className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2"
                    >
                        <Sparkles className="w-5 h-5" />
                        Enroll Now
                        <ArrowRight className="w-5 h-5" />
                    </motion.button>

                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="tel:9837991313"
                        className="px-8 py-4 bg-white text-gray-800 rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2 border-2 border-gray-200"
                    >
                        <Phone className="w-5 h-5" />
                        Call: 9837991313
                    </motion.a>
                </motion.div>

                {/* Feature Cards */}
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
                >
                    {[
                        { icon: <Award className="w-8 h-8" />, title: '15+ Years', desc: 'Teaching Experience' },
                        { icon: <Users className="w-8 h-8" />, title: '5000+', desc: 'Students Taught' },
                        { icon: <Star className="w-8 h-8" />, title: '98%', desc: 'Success Rate' }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all"
                        >
                            <div className="text-blue-600 mb-3 flex justify-center">{item.icon}</div>
                            <h3 className="text-2xl font-bold text-gray-800">{item.title}</h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </motion.div>
    );

    const AboutPage = () => (
        <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="px-6 py-12 max-w-6xl mx-auto"
        >
            <motion.h2
                initial={{ y: -50 }}
                animate={{ y: 0 }}
                className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
                About Krishna Parihar Sir
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-8 items-center">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="relative"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl transform rotate-3"></div>
                    <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                        <div className="w-48 h-48 mx-auto bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mb-6">
                            <Users className="w-24 h-24 text-white" />
                        </div>
                        <div className="text-center">
                            <h3 className="text-2xl font-bold mb-2">Krishna Parihar</h3>
                            <p className="text-gray-600">M.Sc. Physics, B.Ed.</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-4"
                >
                    <p className="text-lg text-gray-700 leading-relaxed">
                        With over 15 years of dedicated teaching experience, Krishna Parihar Sir has become a beacon of excellence in Physics education. His unique teaching methodology combines theoretical knowledge with practical applications, making complex concepts easily understandable.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Specializing in preparing students for board examinations, competitive exams, and building strong foundational knowledge, KK Sir has helped thousands of students achieve their academic goals.
                    </p>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                        {[
                            'Expert in CBSE & UP Board',
                            'JEE/NEET Preparation',
                            'Personalized Attention',
                            'Result-Oriented Teaching'
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + index * 0.1 }}
                                className="flex items-center gap-2 text-gray-700"
                            >
                                <Check className="w-5 h-5 text-green-500" />
                                <span>{item}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );

    const CoursesPage = () => (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="px-6 py-12 max-w-7xl mx-auto"
        >
            <motion.h2
                initial={{ y: -50 }}
                animate={{ y: 0 }}
                className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
                Our Courses
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-8">
                {courses.map((course, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -10, scale: 1.02 }}
                        className="relative group"
                    >
                        <div className={`absolute inset-0 bg-gradient-to-r ${course.gradient} rounded-3xl transform rotate-1 group-hover:rotate-2 transition-transform`}></div>
                        <div className="relative bg-white rounded-3xl p-8 shadow-xl">
                            <h3 className="text-2xl font-bold mb-4 text-gray-800">{course.title}</h3>

                            <div className="mb-4">
                                <p className="text-sm text-gray-600 mb-2">Available for:</p>
                                <div className="flex flex-wrap gap-2">
                                    {course.boards.map((board, i) => (
                                        <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                            {board}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <ul className="space-y-2">
                                {course.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2 text-gray-700">
                                        <ChevronRight className="w-4 h-4 text-green-500" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setActiveTab('admission')}
                                className="mt-6 w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-shadow"
                            >
                                Enroll Now
                            </motion.button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );

    const AdmissionPage = () => (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="px-6 py-12 max-w-4xl mx-auto"
        >
            <motion.h2
                initial={{ y: -50 }}
                animate={{ y: 0 }}
                className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
                Admission Form
            </motion.h2>

            {/* Features Section */}
            <motion.section
                initial="initial"
                animate="animate"
                variants={staggerContainer}
                className="py-16 px-6 max-w-6xl mx-auto"
            >
                <motion.h2
                    variants={fadeInUp}
                    className="text-3xl font-bold text-center mb-12 text-gray-800"
                >
                    Why Choose Our Institution?
                </motion.h2>

                <div className="grid md:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            whileHover={{ scale: 1.05, y: -10 }}
                            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                        >
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4">
                                <feature.icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="font-semibold text-gray-800 mb-2">{feature.title}</h3>
                            <p className="text-gray-600 text-sm">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

               {/* Navigation Tabs */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-2xl p-2 shadow-lg">
            <button
              onClick={() => setFormTab('form')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                formTab === 'form'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <FileText className="w-5 h-5 inline-block mr-2" />
              Admission Form
            </button>
            <button
              onClick={() => setFormTab('process')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                formTab === 'process'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Info className="w-5 h-5 inline-block mr-2" />
              Admission Process
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {formTab === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="max-w-4xl mx-auto"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100"
              >
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Admission Application Form
                  </h2>
                  <p className="text-gray-600">Fill out the form below to start your educational journey with us</p>
                </div>

                <AnimatePresence>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: -50 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -50 }}
                      className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3"
                    >
                      <CheckCircle className="w-6 h-6 text-green-600" />
                      <div>
                        <h4 className="font-semibold text-green-800">Application Submitted Successfully!</h4>
                        <p className="text-green-700 text-sm">We'll contact you within 24 hours.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="grid md:grid-cols-2 gap-6"
                  >
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all duration-300 hover:border-gray-300"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all duration-300 hover:border-gray-300"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="grid md:grid-cols-2 gap-6"
                  >
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all duration-300 hover:border-gray-300"
                        placeholder="Your 10-digit phone number"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Select Course *</label>
                      <select
                        name="course"
                        value={formData.course}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all duration-300 hover:border-gray-300"
                      >
                        <option value="">Choose a course</option>
                        <option value="10th">Class 10th - Secondary Education</option>
                        <option value="12th">Class 12th - Higher Secondary</option>
                        <option value="iti">ITI - Industrial Training</option>
                        <option value="graduation">Graduation - Bachelor's Degree</option>
                        <option value="diploma">Diploma - Professional Certification</option>
                      </select>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="grid md:grid-cols-2 gap-6"
                  >
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Board/University *</label>
                      <select
                        name="board"
                        value={formData.board}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all duration-300 hover:border-gray-300"
                      >
                        <option value="">Select board/university</option>
                        <option value="up">UP Board - Uttar Pradesh Board</option>
                        <option value="cbse">CBSE Board - Central Board</option>
                        <option value="icse">ICSE Board - Council Examinations</option>
                        <option value="state">State Board - Your State Board</option>
                        <option value="other">Other Board/University</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Previous Score (Optional)</label>
                      <input
                        type="text"
                        name="previousScore"
                        value={formData.previousScore}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all duration-300 hover:border-gray-300"
                        placeholder="e.g., 85% or 8.5 CGPA"
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-gray-700 font-semibold mb-2">Additional Message (Optional)</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all duration-300 hover:border-gray-300 resize-none"
                      placeholder="Any specific requirements, preferred timing, or questions you have..."
                    ></textarea>
                  </motion.div>

                  <motion.button
                    type="submit"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 relative overflow-hidden cursor-pointer"
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />
                    <GraduationCap className="w-6 h-6" />
                    Submit Admission Application
                    <ArrowRight className="w-6 h-6" />
                  </motion.button>
                </form>

                {/* Contact Information */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 grid md:grid-cols-3 gap-4"
                >
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 text-center border border-blue-100">
                    <Phone className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                    <p className="text-sm text-gray-600 mb-1">Call us directly</p>
                    <a href="tel:9837991313" className="text-blue-600 font-bold hover:underline text-lg">
                      9837991313
                    </a>
                  </div>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 text-center border border-purple-100">
                    <Mail className="w-6 h-6 mx-auto mb-2 text-purple-600" />
                    <p className="text-sm text-gray-600 mb-1">Email support</p>
                    <a href="mailto:info@institution.com" className="text-purple-600 font-bold hover:underline">
                      info@institution.com
                    </a>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 text-center border border-blue-100">
                    <Clock className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                    <p className="text-sm text-gray-600 mb-1">Office Hours</p>
                    <p className="text-blue-600 font-bold">9 AM - 6 PM</p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}

          {formTab === 'process' && (
            <motion.div
              key="process"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-4xl mx-auto"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100"
              >
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Simple Admission Process
                  </h2>
                  <p className="text-gray-600">Follow these easy steps to secure your admission</p>
                </div>

                <div className="space-y-6">
                  {steps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-6 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl flex items-center justify-center font-bold text-lg">
                        {step.number}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{step.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Additional Information */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100"
                >
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Important Information
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>All fields marked with (*) are mandatory</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>You will receive a confirmation email within 2 hours of submission</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Our team will contact you for document verification within 24 hours</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Fee payment can be done online or at our office</span>
                    </li>
                  </ul>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

        </motion.div>
    );

    const VideosPage = () => (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="px-6 py-12 max-w-7xl mx-auto"
        >
            <motion.h2
                initial={{ y: -50 }}
                animate={{ y: 0 }}
                className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
                Video Lectures by KK Sir
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8">
                {videos.map((video, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="bg-white rounded-2xl shadow-xl overflow-hidden group cursor-pointer"
                        onClick={() => setSelectedVideo(video)}
                    >
                        <div className="relative aspect-video bg-gradient-to-br from-blue-500 to-purple-500">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    whileHover={{ scale: 1.2 }}
                                    className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg"
                                >
                                    <Play className="w-8 h-8 text-blue-600 ml-1" />
                                </motion.div>
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-semibold mb-2 text-gray-800">{video.title}</h3>
                            <p className="text-gray-600 mb-4">Master complex physics concepts with clear explanations</p>
                            <button className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                                Watch Now <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {selectedVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedVideo(null)}
                        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-4xl"
                        >
                            <div className="bg-black rounded-2xl overflow-hidden shadow-2xl">
                                <div className="relative aspect-video">
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1`}
                                        title={selectedVideo.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen
                                        className="absolute inset-0"
                                    ></iframe>
                                </div>
                                <div className="bg-gray-900 p-6">
                                    <h3 className="text-2xl font-bold text-white mb-2">{selectedVideo.title}</h3>
                                    <button
                                        onClick={() => setSelectedVideo(null)}
                                        className="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-12 text-center"
            >
                <p className="text-gray-600 mb-4">Subscribe to our YouTube channel for more physics tutorials</p>
                <motion.a
                    href="https://youtube.com/@krishnapariharphysics2231?si=znyzq56qmi8t0Nmv"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition-colors flex items-center gap-2 mx-auto inline-flex"
                >
                    <Play className="w-5 h-5" />
                    Subscribe on YouTube
                </motion.a>
            </motion.div>
        </motion.div>
    );

    const ContactPage = () => (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="px-6 py-12 max-w-6xl mx-auto"
        >
            <motion.h2
                initial={{ y: -50 }}
                animate={{ y: 0 }}
                className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
                Get in Touch
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-8">
                <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-6"
                >
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>

                    {[
                        { icon: <Phone className="w-6 h-6" />, title: 'Phone', info: '9837991313', link: 'tel:9837991313' },
                        { icon: <Mail className="w-6 h-6" />, title: 'Email', info: 'krishnaparihar.physics@gmail.com', link: 'mailto:krishnaparihar.physics@gmail.com' },
                        { icon: <MapPin className="w-6 h-6" />, title: 'Address', info: 'Physics Academy, Education Hub, Your City', link: '#' },
                        { icon: <Clock className="w-6 h-6" />, title: 'Timings', info: 'Mon-Sat: 8:00 AM - 8:00 PM', link: '#' }
                    ].map((item, index) => (
                        <motion.a
                            key={index}
                            href={item.link}
                            whileHover={{ x: 10 }}
                            className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                        >
                            <div className="text-blue-600 mt-1">{item.icon}</div>
                            <div>
                                <h4 className="font-semibold text-gray-800">{item.title}</h4>
                                <p className="text-gray-600">{item.info}</p>
                            </div>
                        </motion.a>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-8 text-white"
                >
                    <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
                    <ul className="space-y-4">
                        {[
                            'Personalized attention to every student',
                            'Regular tests and performance tracking',
                            'Comprehensive study materials provided',
                            'Doubt clearing sessions',
                            'Parent-teacher meetings',
                            'Flexible batch timings',
                            'Result-oriented teaching methodology',
                            'Affordable fee structure'
                        ].map((feature, index) => (
                            <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + index * 0.05 }}
                                className="flex items-center gap-3"
                            >
                                <Check className="w-5 h-5 flex-shrink-0" />
                                <span>{feature}</span>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </motion.div>
    );

    const DesktopNavigation = () => {
        return (
            <div
                className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"
            >
                {/* Navigation Header */}
                <motion.nav
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg shadow-lg"
                >
                    <div className="max-w-7xl mx-auto px-6 py-4">
                        <div className="flex items-center justify-between">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="flex items-center gap-3"
                            >
                                <img src={logo} alt="KK Physics Academy" className="w-15 rounded-full" />
                            </motion.div>

                            <div className="hidden md:flex items-center gap-6">
                                {navItems.map((item) => (
                                    <motion.button
                                        key={item.id}
                                        whileHover={{ scale: 1.1 }}
                                        onClick={() => setActiveTab(item.id)}
                                        className={`flex items-center gap-2 text-gray-700 font-medium hover:text-blue-600 transition-colors ${activeTab === item.id ? 'text-blue-600' : ''}`}
                                    >
                                        {item.icon}
                                        {item.label}
                                    </motion.button>
                                ))}
                            </div>
                            <div className="md:hidden">
                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                    className="p-2 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors"
                                >
                                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </motion.nav>
            </div>
        )

    };

    const MobileNavigation = () => (
        <AnimatePresence>
            {mobileMenuOpen && (
                <motion.div
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={{ type: 'tween' }}
                    className="fixed inset-0 bg-white z-50 p-6"
                >
                    <div className="flex items-center justify-between mb-6">
                        <motion.div whileHover={{ scale: 1.03 }} className="flex items-center gap-3">
                            <img src={logo} alt="Physics Samadhan" className="w-12 h-auto object-contain" />
                        </motion.div>
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setMobileMenuOpen(false)}
                            className="p-2 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </motion.button>
                    </div>

                    <nav className="flex flex-col gap-4 mt-4">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    setActiveTab(item.id);
                                    setMobileMenuOpen(false);
                                }}
                                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 flex items-center gap-3"
                            >
                                <span className="text-lg text-gray-800">{item.icon}</span>
                                <span className="text-lg font-medium text-gray-800">{item.label}</span>
                            </button>
                        ))}
                    </nav>

                    <div className="mt-8 border-t pt-6 space-y-4">
                        <a href="tel:9837991313" className="block px-4 py-3 rounded-lg bg-blue-50 text-blue-700 font-semibold">Call: 9837991313</a>
                        <a href="mailto:ashutoshparihar51@gmail.com" className="block px-4 py-3 rounded-lg bg-purple-50 text-purple-700 font-semibold">Email: ashutoshparihar51@gmail.com</a>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    return (
        <div className="relative">
            <DesktopNavigation />
            <MobileNavigation />
            <div className="pt-4">
                <AnimatePresence exitBeforeEnter>
                    {activeTab === 'home' && <HomePage key="home" />}
                    {activeTab === 'about' && <AboutPage key="about" />}
                    {activeTab === 'courses' && <CoursesPage key="courses" />}
                    {activeTab === 'admission' && <AdmissionPage key="admission" />}
                    {activeTab === 'videos' && <VideosPage key="videos" />}
                    {activeTab === 'contact' && <ContactPage key="contact" />}
                </AnimatePresence>
            </div>
        </div>
    );

}
export default PhysicsTeacherWebsite;