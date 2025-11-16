import React, { useState } from 'react';
import { Search, Award, TrendingUp, Sparkles, IndianRupee, GraduationCap, Zap, ExternalLink } from 'lucide-react';

export default function ScholarshipFinder() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    income: '',
    gpa: '',
    gradeType: 'percentage',
    fieldOfStudy: '',
    gender: '',
    firstGen: false, // Added initialization
  });

  const [recommendations, setRecommendations] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const scholarshipsDatabase = [
    {
      id: 1,
      name: 'Central Sector Scholarship Scheme',
      amount: 12000,
      minGPA: 3.2,
      maxIncome: 800000,
      fields: ['All'],
      description: 'For students whose family income is less than ₹8 lakh per annum',
      requirements: 'Above 80% in Class 12, Income < ₹8 lakh',
      ageRange: [17, 25],
      applyLink: 'https://scholarships.gov.in/',
    },
    {
      id: 2,
      name: 'National Means cum Merit Scholarship',
      amount: 12000,
      minGPA: 2.2,
      maxIncome: 350000,
      fields: ['All'],
      description: 'For meritorious students from economically weaker sections',
      requirements: 'At least 55% marks, Income < ₹3.5 lakh',
      ageRange: [14, 22],
      applyLink: 'https://scholarships.gov.in/',
    },
    {
      id: 3,
      name: 'AICTE Pragati Scholarship for Girls',
      amount: 50000,
      minGPA: 2.5,
      maxIncome: 800000,
      fields: ['Engineering', 'Computer Science', 'Technology'],
      description: 'Technical education for girl students',
      requirements: 'Female, Technical degree, Income < ₹8 lakh',
      ageRange: [17, 25],
      applyLink: 'https://www.aicte-india.org/schemes/students-development-schemes/pragati-scholarship-scheme',
    },
    {
      id: 4,
      name: 'Post Matric Scholarship SC/ST',
      amount: 20000,
      minGPA: 2.0,
      maxIncome: 250000,
      fields: ['All'],
      description: 'For SC/ST students pursuing post-matric studies',
      requirements: 'SC/ST category, Income < ₹2.5 lakh',
      ageRange: [17, 30],
      applyLink: 'https://scholarships.gov.in/',
    },
    {
      id: 5,
      name: 'Inspire Scholarship (SHE)',
      amount: 80000,
      minGPA: 3.6,
      maxIncome: 1000000,
      fields: ['Physics', 'Mathematics', 'Computer Science', 'Engineering'],
      description: 'For pursuing basic sciences at undergraduate and postgraduate levels',
      requirements: 'Top 1% in Class 12 boards or KVPY/NTSE qualified',
      ageRange: [17, 28],
      applyLink: 'https://online-inspire.gov.in/',
    },
    {
      id: 6,
      name: 'Pre-Matric Scholarship for Minorities',
      amount: 10000,
      minGPA: 2.5,
      maxIncome: 100000,
      fields: ['All'],
      description: 'For students from minority communities',
      requirements: 'Minority community, Income < ₹1 lakh',
      ageRange: [10, 18],
      applyLink: 'https://scholarships.gov.in/',
    },
    {
      id: 7,
      name: 'Tata Trusts Scholarship',
      amount: 50000,
      minGPA: 3.0,
      maxIncome: 400000,
      fields: ['All'],
      description: 'For undergraduate studies in India',
      requirements: 'Income < ₹4 lakh, Good academic record',
      ageRange: [17, 24],
      applyLink: 'https://www.tatatrusts.org/our-work/individual-grants-programme/education-grants',
    },
    {
      id: 8,
      name: 'ONGC Scholarship',
      amount: 48000,
      minGPA: 3.2,
      maxIncome: 650000,
      fields: ['Engineering', 'Medicine', 'Business'],
      description: 'For children of ONGC employees and deserving students',
      requirements: 'Income < ₹6.5 lakh, Good academic record',
      ageRange: [17, 26],
      applyLink: 'https://www.ongcindia.com/wps/wcm/connect/en/csr/scholarship/',
    },
    {
      id: 9,
      name: 'Reliance Foundation Scholarships',
      amount: 60000,
      minGPA: 3.4,
      maxIncome: 600000,
      fields: ['All'],
      description: 'For undergraduate studies across India',
      requirements: 'Income < ₹6 lakh, Merit-based selection',
      ageRange: [17, 25],
      applyLink: 'https://reliancefoundation.org/education.html',
    },
    {
      id: 10,
      name: 'Sitaram Jindal Foundation Scholarship',
      amount: 35000,
      minGPA: 3.0,
      maxIncome: 400000,
      fields: ['Engineering', 'Medicine', 'Business', 'Literature'],
      description: 'For meritorious students from lower income groups',
      requirements: 'Income < ₹4 lakh, Good academics',
      ageRange: [17, 25],
      applyLink: 'https://www.sitaramjindalfoundation.org/scholarships.php',
    },
    {
      id: 11,
      name: 'Kishore Vaigyanik Protsahan Yojana (KVPY)',
      amount: 84000,
      minGPA: 3.7,
      maxIncome: 1200000,
      fields: ['Physics', 'Mathematics', 'Computer Science', 'Engineering'],
      description: 'For students with aptitude in basic sciences',
      requirements: 'KVPY exam qualification, Strong science background',
      ageRange: [16, 22],
      applyLink: 'http://kvpy.iisc.ernet.in/',
    },
    {
      id: 12,
      name: 'Vidyasaarathi Scholarship',
      amount: 30000,
      minGPA: 2.8,
      maxIncome: 500000,
      fields: ['All'],
      description: 'Need and merit-based scholarship platform',
      requirements: 'Income < ₹5 lakh, Merit-based',
      ageRange: [17, 26],
      applyLink: 'https://www.vidyasaarathi.co.in/',
    },
    {
      id: 13,
      name: 'Dr. Ambedkar Central Sector Scheme',
      amount: 20000,
      minGPA: 2.5,
      maxIncome: 250000,
      fields: ['All'],
      description: 'For SC/ST students for full-time studies',
      requirements: 'SC/ST category, Income < ₹2.5 lakh',
      ageRange: [17, 30],
      applyLink: 'https://scholarships.gov.in/',
    },
    {
      id: 14,
      name: 'LIC Golden Jubilee Scholarship',
      amount: 20000,
      minGPA: 2.8,
      maxIncome: 200000,
      fields: ['All'],
      description: 'For economically weaker students',
      requirements: 'Above 60% marks, Income < ₹2 lakh',
      ageRange: [17, 25],
      applyLink: 'https://licindia.in/golden-jubilee-scholarship',
    },
    {
      id: 15,
      name: 'Begum Hazrat Mahal Scholarship',
      amount: 12000,
      minGPA: 2.5,
      maxIncome: 200000,
      fields: ['All'],
      description: 'For girl students from minority communities',
      requirements: 'Female, Minority community, Income < ₹2 lakh',
      ageRange: [14, 25],
      applyLink: 'https://scholarships.gov.in/',
    },
  ];

  const calculateMatchScore = (scholarship) => {
    let score = 0;
    const age = parseInt(formData.age);
    const income = parseInt(formData.income);
    let gpa = parseFloat(formData.gpa);

    if (!age || !income || !gpa) return 0;

    if (formData.gradeType === 'percentage') {
      if (gpa >= 90) gpa = 4.0;
      else if (gpa >= 80) gpa = 3.6;
      else if (gpa >= 70) gpa = 3.2;
      else if (gpa >= 60) gpa = 2.8;
      else if (gpa >= 50) gpa = 2.4;
      else gpa = 2.0;
    } else if (formData.gradeType === 'cgpa10') {
      gpa = gpa * 0.4;
    }

    if (age >= scholarship.ageRange[0] && age <= scholarship.ageRange[1]) {
      score += 15;
    } else {
      score += 5;
    }

    if (gpa >= scholarship.minGPA) {
      const gpaDiff = gpa - scholarship.minGPA;
      score += 25 - (Math.max(0, 4.0 - scholarship.minGPA - gpaDiff) * 2);
      score = Math.max(score, 15);
    } else {
      score += Math.max(5, 15 - (scholarship.minGPA - gpa) * 10);
    }

    if (income <= scholarship.maxIncome) {
      score += 30;
    } else {
      const exceedPercentage = ((income - scholarship.maxIncome) / scholarship.maxIncome) * 100;
      score += Math.max(0, 30 - exceedPercentage * 0.3);
    }

    if (scholarship.fields.includes('All') || scholarship.fields.includes(formData.fieldOfStudy)) {
      score += 20;
    }

    if (formData.firstGen && (scholarship.id === 2 || scholarship.id === 4)) {
      score += 10;
    }

    if (formData.gender === 'Female' && (scholarship.id === 3 || scholarship.id === 15)) {
      score += 5;
    }

    return Math.min(score, 100);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.age || !formData.income || !formData.gpa || !formData.fieldOfStudy) {
      // Using custom alert or dialog would be better, but keeping simple alert for React conversion
      // Ideally replace with a UI message
      return; 
    }

    const scored = scholarshipsDatabase.map(scholarship => ({
      ...scholarship,
      matchScore: calculateMatchScore(scholarship),
    }));

    const sorted = scored.sort((a, b) => b.matchScore - a.matchScore);
    setRecommendations(sorted);
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      age: '',
      income: '',
      gpa: '',
      gradeType: 'percentage',
      fieldOfStudy: '',
      gender: '',
      firstGen: false,
    });
    setSubmitted(false);
    setRecommendations([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 overflow-hidden font-sans">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Header */}
      <div className="relative bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white py-12 px-4 shadow-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-amber-400/20 animate-pulse"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
              <GraduationCap className="w-10 h-10" />
            </div>
            <h1 className="text-5xl font-bold tracking-tight">ScholarSathi</h1>
            <Sparkles className="w-8 h-8 text-yellow-200 animate-pulse" />
          </div>
          <p className="text-center text-amber-100 text-lg font-medium">
            AI-Powered Indian Scholarship Discovery Platform
          </p>
          <p className="text-center text-orange-200 text-sm mt-2">
            Find your perfect scholarship match in seconds
          </p>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-8 sticky top-8 border border-orange-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-2 rounded-lg">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">Your Profile</h2>
              </div>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Age *</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="18-40"
                    min="10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Annual Family Income *</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      name="income"
                      value={formData.income}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="300000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Academic Score Type *</label>
                  <select
                    name="gradeType"
                    value={formData.gradeType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white"
                  >
                    <option value="percentage">Percentage (10th/12th)</option>
                    <option value="cgpa10">CGPA (10.0 scale)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {formData.gradeType === 'percentage' ? 'Percentage (%)' : 'CGPA (10.0 scale)'} *
                  </label>
                  <input
                    type="number"
                    name="gpa"
                    value={formData.gpa}
                    onChange={handleInputChange}
                    step={formData.gradeType === 'percentage' ? '1' : '0.1'}
                    className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder={formData.gradeType === 'percentage' ? '85' : '8.5'}
                    min="0"
                    max={formData.gradeType === 'percentage' ? '100' : '10'}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Field of Study *</label>
                  <select
                    name="fieldOfStudy"
                    value={formData.fieldOfStudy}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white"
                  >
                    <option value="">Select your field</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Medicine">Medicine</option>
                    <option value="Business">Business</option>
                    <option value="Literature">Literature</option>
                    <option value="Physics">Physics</option>
                    <option value="Mathematics">Mathematics</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white"
                  >
                    <option value="">Select option</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="flex items-center gap-3 bg-orange-50 p-4 rounded-xl">
                  <input
                    type="checkbox"
                    name="firstGen"
                    id="firstGen"
                    checked={formData.firstGen}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-orange-600 rounded border-2 border-orange-300"
                  />
                  <label htmlFor="firstGen" className="text-sm font-medium text-gray-700">
                    First-generation college student
                  </label>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white py-4 rounded-xl font-semibold hover:from-orange-600 hover:to-amber-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  <Search className="w-5 h-5" />
                  Find Scholarships
                </button>

                {submitted && (
                  <button
                    onClick={resetForm}
                    className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300"
                  >
                    Reset Search
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {!submitted ? (
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-12 text-center border border-orange-100">
                <div className="bg-gradient-to-r from-orange-100 to-amber-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-12 h-12 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Ready to Discover Opportunities?</h3>
                <p className="text-gray-600 mb-2">Fill out your profile to get personalized scholarship recommendations</p>
                <p className="text-sm text-orange-600 font-medium">Our AI will match you with the best options</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white p-6 rounded-2xl shadow-xl">
                  <h3 className="text-2xl font-bold mb-2">Your Personalized Matches</h3>
                  <p className="text-orange-100">Found {recommendations.length} scholarships tailored for you, {formData.name}!</p>
                </div>

                {recommendations.map((scholarship, index) => (
                  <div
                    key={scholarship.id}
                    className="bg-white rounded-2xl shadow-lg p-6 border-2 border-orange-100 hover:border-orange-300 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                            #{index + 1}
                          </span>
                          <h4 className="text-xl font-bold text-gray-800">{scholarship.name}</h4>
                        </div>
                        <p className="text-gray-600 mb-3">{scholarship.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <IndianRupee className="w-4 h-4 text-green-600" />
                            <span className="font-semibold text-green-700">₹{scholarship.amount.toLocaleString()}/year</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Zap className="w-4 h-4 text-orange-600" />
                            <span className="text-gray-700">{Math.round(scholarship.matchScore)}% Match</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right mt-4 md:mt-0">
                        <div className={`text-3xl font-bold ${scholarship.matchScore >= 80 ? 'text-green-600' : scholarship.matchScore >= 60 ? 'text-orange-600' : 'text-gray-600'}`}>
                          {Math.round(scholarship.matchScore)}%
                        </div>
                        <div className="text-xs text-gray-500">Match</div>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-sm text-gray-700 mb-3"><span className="font-semibold">Requirements:</span> {scholarship.requirements}</p>
                      <a
                        href={scholarship.applyLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:from-orange-600 hover:to-amber-600 transition-all duration-300 shadow-md hover:shadow-lg"
                      >
                        Apply Now
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}