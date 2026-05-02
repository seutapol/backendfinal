import { Card } from '../components/ui/card';
import { Target, Users, Globe, Award, Heart, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About Funding Aggregator
          </h1>
          <p className="text-xl text-blue-100">
            Empowering students, researchers, and startups to find the funding
            they need to achieve their goals
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our mission is to democratize access to funding opportunities by
              creating a centralized platform where students, researchers, and
              entrepreneurs can easily discover grants, scholarships, and
              competitions that match their needs and aspirations. We believe
              that financial barriers should never prevent talented individuals
              from pursuing their dreams and making meaningful contributions to
              society.
            </p>
          </Card>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Global Access
              </h3>
              <p className="text-gray-600">
                We aggregate opportunities from around the world, ensuring
                everyone has access to global funding sources regardless of
                their location.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Community First
              </h3>
              <p className="text-gray-600">
                We're committed to serving our community by providing free
                access to funding information and supporting applicants
                throughout their journey.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Innovation
              </h3>
              <p className="text-gray-600">
                We continuously improve our platform with new features and
                intelligent matching algorithms to help you find the perfect
                opportunities.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            What We Do
          </h2>

          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Curate Opportunities
                  </h3>
                  <p className="text-gray-600">
                    We aggregate and curate funding opportunities from thousands
                    of sources worldwide, including government agencies,
                    foundations, universities, and private organizations.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Simplify Discovery
                  </h3>
                  <p className="text-gray-600">
                    Our advanced search and filtering tools make it easy to find
                    opportunities that match your specific criteria, saving you
                    countless hours of research.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Support Success
                  </h3>
                  <p className="text-gray-600">
                    We provide personalized recommendations, deadline reminders,
                    and resources to help you prepare competitive applications
                    and increase your chances of success.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold mb-2">500+</p>
              <p className="text-blue-100">Active Opportunities</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">10K+</p>
              <p className="text-blue-100">Users</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">150+</p>
              <p className="text-blue-100">Countries</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">$50M+</p>
              <p className="text-blue-100">Total Funding</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Team</h2>
          <p className="text-lg text-gray-600 mb-8">
            We're a dedicated team of educators, researchers, and technologists
            passionate about making funding opportunities accessible to everyone.
            Our diverse backgrounds in academia, entrepreneurship, and technology
            enable us to understand and serve the needs of our community
            effectively.
          </p>
          <p className="text-gray-600">
            Have questions or suggestions? We'd love to hear from you!
          </p>
        </div>
      </section>
    </div>
  );
}
