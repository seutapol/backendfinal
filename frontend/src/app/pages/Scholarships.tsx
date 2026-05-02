import { useState, useMemo } from 'react';
import { OpportunityCard } from '../components/OpportunityCard';
import { FilterPanel } from '../components/FilterPanel';
import {
  mockOpportunities,
  countries,
  fieldsOfStudy,
  degreeLevels,
} from '../data/mockData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Label } from '../components/ui/label';

export default function Scholarships() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('All Countries');
  const [selectedField, setSelectedField] = useState('All Fields');
  const [selectedDegreeLevel, setSelectedDegreeLevel] = useState('All Levels');
  const [sortBy, setSortBy] = useState('deadline');

  const scholarships = mockOpportunities.filter(
    (opp) => opp.type === 'scholarship'
  );

  const filteredScholarships = useMemo(() => {
    let filtered = [...scholarships];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (scholarship) =>
          scholarship.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          scholarship.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
          scholarship.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply country filter
    if (selectedCountry !== 'All Countries') {
      filtered = filtered.filter(
        (scholarship) => scholarship.country === selectedCountry
      );
    }

    // Apply field filter
    if (selectedField !== 'All Fields') {
      filtered = filtered.filter(
        (scholarship) => scholarship.fieldOfStudy === selectedField
      );
    }

    // Apply degree level filter
    if (selectedDegreeLevel !== 'All Levels') {
      filtered = filtered.filter(
        (scholarship) =>
          scholarship.degreeLevel?.includes(selectedDegreeLevel) ||
          scholarship.degreeLevel === selectedDegreeLevel
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      if (sortBy === 'deadline') {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      }
      return 0;
    });

    return filtered;
  }, [scholarships, searchQuery, selectedCountry, selectedField, selectedDegreeLevel, sortBy]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCountry('All Countries');
    setSelectedField('All Fields');
    setSelectedDegreeLevel('All Levels');
    setSortBy('deadline');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Scholarships
          </h1>
          <p className="text-gray-600">
            Find scholarships for your academic journey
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
              selectedDegreeLevel={selectedDegreeLevel}
              onDegreeLevelChange={setSelectedDegreeLevel}
              countries={countries}
              fields={fieldsOfStudy}
              degreeLevels={degreeLevels}
              onReset={handleReset}
              showDegreeFilter={true}
            />
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {/* Sort and Count */}
            <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <p className="text-gray-600">
                Showing <span className="font-semibold">{filteredScholarships.length}</span> scholarships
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
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Scholarships Grid */}
            {filteredScholarships.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredScholarships.map((scholarship) => (
                  <OpportunityCard key={scholarship.id} opportunity={scholarship} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <p className="text-gray-500 text-lg">
                  No scholarships found matching your criteria.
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
