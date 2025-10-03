"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Search, Filter, X } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  filters?: {
    label: string;
    value: string;
    count?: number;
  }[];
  selectedFilters?: string[];
  onFilterChange?: (filters: string[]) => void;
  resultsCount?: number;
  className?: string;
}

export function SearchBar({
  placeholder = "Search...",
  value,
  onChange,
  onClear,
  filters = [],
  selectedFilters = [],
  onFilterChange,
  resultsCount,
  className = "",
}: SearchBarProps) {
  const [filterOpen, setFilterOpen] = useState(false);

  const handleFilterToggle = (filterValue: string) => {
    if (!onFilterChange) return;

    const newFilters = selectedFilters.includes(filterValue)
      ? selectedFilters.filter((f) => f !== filterValue)
      : [...selectedFilters, filterValue];

    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    if (onFilterChange) {
      onFilterChange([]);
    }
  };

  const hasActiveSearch = value.trim().length > 0;
  const hasActiveFilters = selectedFilters.length > 0;

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Search Input */}
      <div className="relative flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="pl-9 pr-9"
          />
          {hasActiveSearch && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 p-0"
              onClick={() => {
                onChange("");
                onClear?.();
              }}
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>

        {/* Filter Button */}
        {filters.length > 0 && (
          <Popover open={filterOpen} onOpenChange={setFilterOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className={`${
                  hasActiveFilters
                    ? "border-primary bg-primary/10 text-primary"
                    : ""
                }`}
              >
                <Filter className="mr-2 h-4 w-4" />
                Filters
                {hasActiveFilters && (
                  <Badge variant="secondary" className="ml-2 h-5 px-1.5">
                    {selectedFilters.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-0" align="end">
              <Command>
                <CommandInput placeholder="Search filters..." />
                <CommandList>
                  <CommandEmpty>No filters found.</CommandEmpty>
                  <CommandGroup>
                    {filters.map((filter) => (
                      <CommandItem
                        key={filter.value}
                        onSelect={() => handleFilterToggle(filter.value)}
                        className="cursor-pointer"
                      >
                        <div className="flex items-center space-x-2">
                          <div
                            className={`h-4 w-4 rounded border ${
                              selectedFilters.includes(filter.value)
                                ? "bg-primary border-primary"
                                : "border-muted-foreground"
                            }`}
                          />
                          <span className="flex-1">{filter.label}</span>
                          {filter.count !== undefined && (
                            <Badge variant="outline" className="text-xs">
                              {filter.count}
                            </Badge>
                          )}
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
              {hasActiveFilters && (
                <div className="border-t p-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearAllFilters}
                    className="w-full"
                  >
                    Clear all filters
                  </Button>
                </div>
              )}
            </PopoverContent>
          </Popover>
        )}
      </div>

      {/* Active Filters & Results */}
      {(hasActiveSearch || hasActiveFilters || resultsCount !== undefined) && (
        <div className="flex flex-wrap items-center gap-2">
          {/* Active Filter Badges */}
          {selectedFilters.map((filterValue) => {
            const filter = filters.find((f) => f.value === filterValue);
            if (!filter) return null;

            return (
              <Badge
                key={filterValue}
                variant="secondary"
                className="cursor-pointer hover:bg-secondary/80"
                onClick={() => handleFilterToggle(filterValue)}
              >
                {filter.label}
                <X className="ml-1 h-3 w-3" />
              </Badge>
            );
          })}

          {/* Results Count */}
          {resultsCount !== undefined && (
            <span className="text-sm text-muted-foreground">
              {resultsCount} result{resultsCount !== 1 ? "s" : ""}
              {hasActiveSearch && ` for "${value}"`}
            </span>
          )}

          {/* Clear All */}
          {(hasActiveSearch || hasActiveFilters) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                onChange("");
                clearAllFilters();
                onClear?.();
              }}
              className="h-6 px-2 text-xs"
            >
              Clear all
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
