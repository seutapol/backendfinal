import { Link } from 'react-router';
import { Calendar, MapPin, DollarSign, Building2, Heart } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import type { Opportunity } from '../data/mockData';

interface OpportunityCardProps {
  opportunity: Opportunity;
}

export function OpportunityCard({ opportunity }: OpportunityCardProps) {
  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'grant':
        return 'Грант';
      case 'scholarship':
        return 'Стипендия';
      case 'competition':
        return 'Байқау';
      default:
        return type;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'grant':
        return 'bg-blue-100 text-blue-800';
      case 'scholarship':
        return 'bg-green-100 text-green-800';
      case 'competition':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDeadline = (deadline: string) => {
    const date = new Date(deadline);
    const months = ['қаң', 'ақп', 'нау', 'сәу', 'мам', 'мау', 'шіл', 'там', 'қыр', 'қаз', 'қар', 'жел'];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const getDaysRemaining = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysRemaining = getDaysRemaining(opportunity.deadline);
  const isUrgent = daysRemaining <= 30 && daysRemaining > 0;

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow relative">
      <button className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors">
        <Heart className="w-5 h-5" />
      </button>

      <div className="space-y-3">
        <div className="flex items-start gap-2">
          <Badge className={getTypeColor(opportunity.type)}>
            {getTypeLabel(opportunity.type)}
          </Badge>
          {opportunity.featured && (
            <Badge className="bg-yellow-100 text-yellow-800">Таңдаулы</Badge>
          )}
          {isUrgent && (
            <Badge className="bg-red-100 text-red-800">
              {daysRemaining} күн қалды
            </Badge>
          )}
        </div>

        <h3 className="text-xl font-semibold text-gray-900 pr-8">
          {opportunity.title}
        </h3>

        <div className="flex items-center text-gray-600 text-sm">
          <Building2 className="w-4 h-4 mr-2" />
          {opportunity.organization}
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          <div className="flex items-center">
            <DollarSign className="w-4 h-4 mr-1" />
            {opportunity.amount}
          </div>
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-1" />
            {opportunity.country}
          </div>
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {formatDeadline(opportunity.deadline)}
          </div>
        </div>

        <p className="text-gray-600 text-sm line-clamp-2">
          {opportunity.description}
        </p>

        <div className="flex items-center gap-2 pt-2">
          <Link
            to={`/opportunity/${opportunity.id}`}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center"
          >
            Толығырақ
          </Link>
          <a
            href={opportunity.website}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Өтінім беру
          </a>
        </div>
      </div>
    </Card>
  );
}