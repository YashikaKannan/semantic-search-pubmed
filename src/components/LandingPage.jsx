import React from 'react';
import { Link } from 'react-router-dom';
import { FaBrain, FaSearch, FaClock } from 'react-icons/fa'; // optional icons

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex flex-col items-center justify-center px-6 py-12">
      
      {/* Hero Section */}
      <div className="text-center max-w-5xl mb-16">
        <h1 className="text-6xl font-extrabold text-gray-900 mb-6 animate-fadeIn">
          Semantic PubMed Research
        </h1>
        <p className="text-2xl text-gray-700 leading-relaxed mb-8 animate-fadeIn">
          Explore PubMed with semantic understanding. Instead of matching only keywords, our search captures meaning and context to surface the most relevant biomedical literature for your research.
        </p>
        <Link
          to="/search"
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-10 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
        >
          Start Research
        </Link>
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-6xl w-full">
        <div className="p-6 bg-blue-50 rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-transform duration-300 text-center">
          <FaBrain className="text-blue-600 text-3xl mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-blue-900 mb-2">Intelligent Matching</h3>
          <p className="text-blue-700 text-sm">
            Finds papers using synonyms, related concepts, and contextual understanding.
          </p>
        </div>
        <div className="p-6 bg-green-50 rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-transform duration-300 text-center">
          <FaSearch className="text-green-600 text-3xl mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-green-900 mb-2">Relevant Results</h3>
          <p className="text-green-700 text-sm">
            Get more accurate and comprehensive search results for your queries.
          </p>
        </div>
        <div className="p-6 bg-purple-50 rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-transform duration-300 text-center">
          <FaClock className="text-purple-600 text-3xl mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-purple-900 mb-2">Time Saving</h3>
          <p className="text-purple-700 text-sm">
            Reduce time spent searching through irrelevant research papers.
          </p>
        </div>
      </div>

      {/* About Semantic Search */}
      <div className="bg-white rounded-xl shadow-md p-10 max-w-4xl w-full space-y-4">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">About Semantic Search</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Leverages PubMed data to enhance precision beyond keyword matching.</li>
          <li>Supports filters, keyword expansion, and MeSH term understanding.</li>
          <li>Enhances relevance of results using semantic relationships between terms.</li>
          <li>Designed to simplify biomedical literature discovery for researchers.</li>
        </ul>
      </div>
    </div>
  );
};

export default LandingPage;
