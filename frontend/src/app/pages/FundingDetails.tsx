import { useParams, Link } from 'react-router';
import {
  Calendar,
  MapPin,
  DollarSign,
  Building2,
  ExternalLink,
  ArrowLeft,
  Heart,
  Share2,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { mockOpportunities } from '../data/mockData';

export default function FundingDetails() {
  const { id } = useParams();
  const opportunity = mockOpportunities.find((opp) => opp.id === id);

  if (!opportunity) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Opportunity not found
          </h1>
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            Return to home
          </Link>
        </div>
      </div>
    );
  }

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
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getDaysRemaining = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysRemaining = getDaysRemaining(opportunity.deadline);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to opportunities
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <Card className="p-6">
              <div className="flex items-start gap-2 mb-4">
                <Badge className={getTypeColor(opportunity.type)}>
                  {opportunity.type.charAt(0).toUpperCase() +
                    opportunity.type.slice(1)}
                </Badge>
                {opportunity.featured && (
                  <Badge className="bg-yellow-100 text-yellow-800">
                    Featured
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {opportunity.title}
              </h1>

              <div className="flex items-center text-gray-600 mb-6">
                <Building2 className="w-5 h-5 mr-2" />
                <span className="text-lg">{opportunity.organization}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center text-gray-700">
                  <DollarSign className="w-5 h-5 mr-2 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-500">Funding Amount</p>
                    <p className="font-semibold">{opportunity.amount}</p>
                  </div>
                </div>
                <div className="flex items-center text-gray-700">
                  <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="font-semibold">{opportunity.country}</p>
                  </div>
                </div>
                <div className="flex items-center text-gray-700">
                  <Calendar className="w-5 h-5 mr-2 text-red-600" />
                  <div>
                    <p className="text-sm text-gray-500">Application Deadline</p>
                    <p className="font-semibold">
                      {formatDeadline(opportunity.deadline)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle2 className="w-5 h-5 mr-2 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-500">Field of Study</p>
                    <p className="font-semibold">{opportunity.fieldOfStudy}</p>
                  </div>
                </div>
              </div>

              {daysRemaining > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <p className="text-blue-800">
                    <span className="font-semibold">{daysRemaining} days</span>{' '}
                    remaining to apply
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <a
                  href={opportunity.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Apply Now
                  </Button>
                </a>
                <Button variant="outline">
                  <Heart className="w-4 h-4 mr-2" />
                  Save
                </Button>
                <Button variant="outline">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>

            {/* Description */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Description
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {opportunity.description}
              </p>
            </Card>

            {/* Eligibility */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Eligibility Criteria
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {opportunity.eligibility}
              </p>
              {opportunity.degreeLevel && (
                <div className="mt-4">
                  <p className="text-sm text-gray-500 mb-2">Degree Level:</p>
                  <Badge variant="outline">{opportunity.degreeLevel}</Badge>
                </div>
              )}
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Quick Info */}
            <Card className="p-6 sticky top-24">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Info</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Category</p>
                  <Badge variant="outline">{opportunity.category}</Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Type</p>
                  <Badge className={getTypeColor(opportunity.type)}>
                    {opportunity.type.charAt(0).toUpperCase() +
                      opportunity.type.slice(1)}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Official Website</p>
                  <a
                    href={opportunity.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 text-sm break-all flex items-center gap-1"
                  >
                    Visit Website
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-4">
                  Don't miss this opportunity! Save it to your favorites and
                  enable notifications.
                </p>
                <Button variant="outline" className="w-full mb-2">
                  <Heart className="w-4 h-4 mr-2" />
                  Save to Favorites
                </Button>
                <Button variant="outline" className="w-full">
                  🔔 Enable Notifications
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Similar Opportunities */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Similar Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockOpportunities
              .filter(
                (opp) =>
                  opp.id !== opportunity.id &&
                  (opp.type === opportunity.type ||
                    opp.category === opportunity.category)
              )
              .slice(0, 3)
              .map((opp) => (
                <Link
                  key={opp.id}
                  to={`/opportunity/${opp.id}`}
                  className="block"
                >
                  <Card className="p-4 hover:shadow-lg transition-shadow h-full">
                    <Badge className={getTypeColor(opp.type)}>
                      {opp.type.charAt(0).toUpperCase() + opp.type.slice(1)}
                    </Badge>
                    <h3 className="font-semibold text-gray-900 mt-3 mb-2">
                      {opp.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {opp.organization}
                    </p>
                    <p className="text-sm text-gray-500">
                      Deadline: {formatDeadline(opp.deadline)}
                    </p>
                  </Card>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
