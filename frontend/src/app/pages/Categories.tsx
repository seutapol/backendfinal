import { Link } from 'react-router';
import { Card } from '../components/ui/card';
import { categories, mockOpportunities } from '../data/mockData';
import { ArrowRight } from 'lucide-react';

export default function Categories() {
  const getCategoryCount = (categoryName: string) => {
    return mockOpportunities.filter((opp) => opp.category === categoryName)
      .length;
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Browse by Category
          </h1>
          <p className="text-gray-600">
            Explore funding opportunities organized by type and purpose
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category) => {
            const count = getCategoryCount(category.name);
            const opportunities = mockOpportunities
              .filter((opp) => opp.category === category.name)
              .slice(0, 3);

            return (
              <Card
                key={category.name}
                className="p-6 hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{category.icon}</div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  {category.name}
                </h2>
                <p className="text-gray-600 mb-4">
                  {count} opportunities available
                </p>

                {opportunities.length > 0 && (
                  <div className="mb-4 space-y-2">
                    {opportunities.map((opp) => (
                      <Link
                        key={opp.id}
                        to={`/opportunity/${opp.id}`}
                        className="block text-sm text-gray-700 hover:text-blue-600 truncate"
                      >
                        • {opp.title}
                      </Link>
                    ))}
                  </div>
                )}

                <Link
                  to={
                    category.name === 'Scholarships'
                      ? '/scholarships'
                      : category.name === 'Competitions'
                      ? '/competitions'
                      : '/grants'
                  }
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  View all {category.name.toLowerCase()}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Card>
            );
          })}
        </div>

        {/* Additional Categories Section */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Explore More Categories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">By Region</h3>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <Link to="/grants" className="hover:text-blue-600">
                    • North America
                  </Link>
                </li>
                <li>
                  <Link to="/grants" className="hover:text-blue-600">
                    • Europe
                  </Link>
                </li>
                <li>
                  <Link to="/grants" className="hover:text-blue-600">
                    • Asia Pacific
                  </Link>
                </li>
                <li>
                  <Link to="/grants" className="hover:text-blue-600">
                    • Global Opportunities
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">
                By Career Stage
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <Link to="/scholarships" className="hover:text-blue-600">
                    • Undergraduate
                  </Link>
                </li>
                <li>
                  <Link to="/scholarships" className="hover:text-blue-600">
                    • Graduate Students
                  </Link>
                </li>
                <li>
                  <Link to="/grants" className="hover:text-blue-600">
                    • Early Career Researchers
                  </Link>
                </li>
                <li>
                  <Link to="/grants" className="hover:text-blue-600">
                    • Established Researchers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">
                By Field of Study
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <Link to="/grants" className="hover:text-blue-600">
                    • STEM
                  </Link>
                </li>
                <li>
                  <Link to="/grants" className="hover:text-blue-600">
                    • Health Sciences
                  </Link>
                </li>
                <li>
                  <Link to="/scholarships" className="hover:text-blue-600">
                    • Social Sciences
                  </Link>
                </li>
                <li>
                  <Link to="/scholarships" className="hover:text-blue-600">
                    • Humanities
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">
                By Funding Amount
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <Link to="/grants" className="hover:text-blue-600">
                    • Under $10,000
                  </Link>
                </li>
                <li>
                  <Link to="/grants" className="hover:text-blue-600">
                    • $10,000 - $50,000
                  </Link>
                </li>
                <li>
                  <Link to="/grants" className="hover:text-blue-600">
                    • $50,000 - $100,000
                  </Link>
                </li>
                <li>
                  <Link to="/grants" className="hover:text-blue-600">
                    • Over $100,000
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
