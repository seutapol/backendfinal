import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Search, SlidersHorizontal } from 'lucide-react';

interface FilterPanelProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCountry: string;
  onCountryChange: (value: string) => void;
  selectedField: string;
  onFieldChange: (value: string) => void;
  selectedType?: string;
  onTypeChange?: (value: string) => void;
  selectedDegreeLevel?: string;
  onDegreeLevelChange?: (value: string) => void;
  countries: string[];
  fields: string[];
  types?: string[];
  degreeLevels?: string[];
  onReset: () => void;
  showDegreeFilter?: boolean;
  showTypeFilter?: boolean;
}

export function FilterPanel({
  searchQuery,
  onSearchChange,
  selectedCountry,
  onCountryChange,
  selectedField,
  onFieldChange,
  selectedType,
  onTypeChange,
  selectedDegreeLevel,
  onDegreeLevelChange,
  countries,
  fields,
  types,
  degreeLevels,
  onReset,
  showDegreeFilter = false,
  showTypeFilter = false,
}: FilterPanelProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal className="w-5 h-5 text-gray-600" />
        <h3 className="font-semibold text-gray-900">Сүзгілер</h3>
      </div>

      {/* Search */}
      <div className="space-y-2">
        <Label htmlFor="search">Іздеу</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            id="search"
            placeholder="Мүмкіндіктерді іздеу..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Country Filter */}
      <div className="space-y-2">
        <Label htmlFor="country">Ел</Label>
        <Select value={selectedCountry} onValueChange={onCountryChange}>
          <SelectTrigger id="country">
            <SelectValue placeholder="Елді таңдаңыз" />
          </SelectTrigger>
          <SelectContent>
            {countries.map((country) => (
              <SelectItem key={country} value={country}>
                {country}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Field of Study Filter */}
      <div className="space-y-2">
        <Label htmlFor="field">Оқу бағыты</Label>
        <Select value={selectedField} onValueChange={onFieldChange}>
          <SelectTrigger id="field">
            <SelectValue placeholder="Саланы таңдаңыз" />
          </SelectTrigger>
          <SelectContent>
            {fields.map((field) => (
              <SelectItem key={field} value={field}>
                {field}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Degree Level Filter */}
      {showDegreeFilter && degreeLevels && onDegreeLevelChange && (
        <div className="space-y-2">
          <Label htmlFor="degree">Білім деңгейі</Label>
          <Select value={selectedDegreeLevel} onValueChange={onDegreeLevelChange}>
            <SelectTrigger id="degree">
              <SelectValue placeholder="Деңгейді таңдаңыз" />
            </SelectTrigger>
            <SelectContent>
              {degreeLevels.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Type Filter */}
      {showTypeFilter && types && onTypeChange && (
        <div className="space-y-2">
          <Label htmlFor="type">Қаржыландыру түрі</Label>
          <Select value={selectedType} onValueChange={onTypeChange}>
            <SelectTrigger id="type">
              <SelectValue placeholder="Түрді таңдаңыз" />
            </SelectTrigger>
            <SelectContent>
              {types.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Reset Button */}
      <Button
        onClick={onReset}
        variant="outline"
        className="w-full"
      >
        Сүзгілерді тазалау
      </Button>
    </div>
  );
}