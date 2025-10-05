import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsLoading(true);
    // TODO: Implement actual search functionality
    // For now, we'll simulate a search
    setTimeout(() => {
      setSearchResults([
        {
          id: 1,
          title: "Machine Learning Applications in Medical Research",
          authors: "Smith, J., Johnson, A., Williams, B.",
          journal: "Nature Medicine",
          year: 2023,
          abstract: "This paper explores the use of machine learning algorithms in medical research...",
          relevanceScore: 0.95
        },
        {
          id: 2,
          title: "Deep Learning for Drug Discovery",
          authors: "Brown, C., Davis, D., Miller, E.",
          journal: "Science",
          year: 2023,
          abstract: "Recent advances in deep learning have revolutionized drug discovery processes...",
          relevanceScore: 0.87
        }
      ]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              PubMed Semantic Search
            </Link>
            <Link 
              to="/" 
              className="text-gray-600 hover:text-gray-900 transition duration-200"
            >
              Home
            </Link>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Semantic Search
          </h1>
          
          <form onSubmit={handleSearch} className="space-y-4">
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                Search Query
              </label>
              <input
                type="text"
                id="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter your search query (e.g., 'machine learning in healthcare')"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
            >
              {isLoading ? 'Searching...' : 'Search'}
            </button>
          </form>
        </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Search Results ({searchResults.length})
            </h2>
            
            {searchResults.map((result) => (
              <div key={result.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition duration-200">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 flex-1">
                    {result.title}
                  </h3>
                  <span className="ml-4 bg-green-100 text-green-800 text-sm font-medium px-2 py-1 rounded">
                    {Math.round(result.relevanceScore * 100)}% match
                  </span>
                </div>
                
                <p className="text-gray-600 mb-2">
                  <span className="font-medium">Authors:</span> {result.authors}
                </p>
                
                <p className="text-gray-600 mb-2">
                  <span className="font-medium">Journal:</span> {result.journal} ({result.year})
                </p>
                
                <p className="text-gray-700 mt-3">
                  {result.abstract}
                </p>
                
                <div className="mt-4 flex space-x-4">
                  <button className="text-blue-600 hover:text-blue-800 font-medium">
                    View Full Text
                  </button>
                  <button className="text-gray-600 hover:text-gray-800 font-medium">
                    Save to Library
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results Message */}
        {searchResults.length === 0 && !isLoading && searchQuery && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No results found for "{searchQuery}". Try different keywords or phrases.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
