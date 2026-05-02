import { useState, useMemo } from 'react';
import { OpportunityCard } from '../components/OpportunityCard';
import { FilterPanel } from '../components/FilterPanel';
import {
  mockOpportunities,
  countries,
  fieldsOfStudy,
  fundingTypes,
} from '../data/mockData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Label } from '../components/ui/label';

export default function Grants() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('All Countries');
  const [selectedField, setSelectedField] = useState('All Fields');
  const [selectedType, setSelectedType] = useState('All Types');
  const [sortBy, setSortBy] = useState('deadline');

  const grants = mockOpportunities.filter((opp) => opp.type === 'grant');

  const filteredGrants = useMemo(() => {
    let filtered = [...grants];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (grant) =>
          grant.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          grant.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
          grant.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply country filter
    if (selectedCountry !== 'All Countries') {
      filtered = filtered.filter((grant) => grant.country === selectedCountry);
    }

    // Apply field filter
    if (selectedField !== 'All Fields') {
      filtered = filtered.filter((grant) => grant.fieldOfStudy === selectedField);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      if (sortBy === 'deadline') {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      } else if (sortBy === 'amount') {
        // Simple amount comparison (this is a rough estimate)
        const getAmount = (str: string) => {
          const num = str.match(/[\d,]+/)?.[0]?.replace(/,/g, '') || '0';
          return parseInt(num);
        };
        return getAmount(b.amount) - getAmount(a.amount);
      }
      return 0;
    });

    return filtered;
  }, [grants, searchQuery, selectedCountry, selectedField, sortBy]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCountry('All Countries');
    setSelectedField('All Fields');
    setSelectedType('All Types');
    setSortBy('deadline');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Research Grants
          </h1>
          <p className="text-gray-600">
            Discover funding opportunities for your research projects
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <FilterPanel
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCountry={selectedCountry}
              onCountryChange={setSelectedCountry}
              selectedField={selectedField}
              onFieldChange={setSelectedField}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              countries={countries}
              fields={fieldsOfStudy}
              types={fundingTypes}
              onReset={handleReset}
              showTypeFilter={true}
            />
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {/* Sort and Count */}
            <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <p className="text-gray-600">
                Showing <span className="font-semibold">{filteredGrants.length}</span> grants
              </p>
              <div className="flex items-center gap-2">
                <Label htmlFor="sort" className="whitespace-nowrap">
                  Sort by:
                </Label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger id="sort" className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="deadline">Deadline</SelectItem>
                    <SelectItem value="amount">Funding Amount</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Grants Grid */}
            {filteredGrants.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredGrants.map((grant) => (
                  <OpportunityCard key={grant.id} opportunity={grant} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <p className="text-gray-500 text-lg">
                  No grants found matching your criteria.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-4 text-blue-600 hover:text-blue-700"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
