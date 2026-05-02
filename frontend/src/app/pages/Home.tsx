import { useState } from 'react';
import { Link } from 'react-router';
import { Search, ArrowRight, TrendingUp, Globe, Award } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { OpportunityCard } from '../components/OpportunityCard';
import { mockOpportunities, categories } from '../data/mockData';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const featuredOpportunities = mockOpportunities.filter(
    (opp) => opp.featured
  );
  const latestOpportunities = mockOpportunities.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Бүкіл әлемдегі гранттар, стипендиялар және қаржыландыру мүмкіндіктерін табыңыз
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Студенттер, зерттеушілер және стартаптар үшін бір орталықтандырылған платформада қаржыландыру мүмкіндіктерін табыңыз
            </p>

            {/* Search Bar */}
            <div className="bg-white rounded-lg p-2 flex flex-col sm:flex-row gap-2 shadow-lg">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Гранттар, стипендиялар, байқауларды іздеу..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-0 focus-visible:ring-0"
                />
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                Іздеу
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center justify-center mb-2">
                  <Globe className="w-8 h-8" />
                </div>
                <p className="text-3xl font-bold">500+</p>
                <p className="text-blue-100">Мүмкіндіктер</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center justify-center mb-2">
                  <Award className="w-8 h-8" />
                </div>
                <p className="text-3xl font-bold">$50M+</p>
                <p className="text-blue-100">Қаржыландыру</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp className="w-8 h-8" />
                </div>
                <p className="text-3xl font-bold">150+</p>
                <p className="text-blue-100">Елдер</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Санаттар бойынша шолу
            </h2>
            <p className="text-gray-600">
              Түрі бойынша ұйымдастырылған қаржыландыру мүмкіндіктерін зерттеңіз
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to="/categories"
                className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow group"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500">{category.count} мүмкіндік</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Opportunities */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Таңдаулы мүмкіндіктер
              </h2>
              <p className="text-gray-600">
                Ең жақсы қаржыландыру әлеуетімен таңдалған мүмкіндіктер
              </p>
            </div>
            <Link
              to="/grants"
              className="text-blue-600 hover:text-blue-700 flex items-center gap-2"
            >
              Барлығын көру
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredOpportunities.map((opportunity) => (
              <OpportunityCard
                key={opportunity.id}
                opportunity={opportunity}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Opportunities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Соңғы мүмкіндіктер
              </h2>
              <p className="text-gray-600">
                Жақында қосылған қаржыландыру мүмкіндіктері
              </p>
            </div>
            <Link
              to="/grants"
              className="text-blue-600 hover:text-blue-700 flex items-center gap-2"
            >
              Барлығын көру
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestOpportunities.map((opportunity) => (
              <OpportunityCard
                key={opportunity.id}
                opportunity={opportunity}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Өзіңізге қажетті мүмкіндікті табуға дайынсыз ба?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Біздің платформа арқылы қаржыландыру тапқан мыңдаған студенттер, зерттеушілер және кәсіпкерлерге қосылыңыз
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/grants">
              <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3">
                Мүмкіндіктерді зерттеу
              </Button>
            </Link>
            <Link to="/about">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white/10 px-8 py-3"
              >
                Толығырақ білу
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
