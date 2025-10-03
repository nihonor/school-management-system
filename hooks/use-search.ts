import { useState, useMemo } from "react";

interface SearchOptions<T> {
  data: T[];
  searchFields: (keyof T)[];
  filterFn?: (item: T, query: string) => boolean;
}

export function useSearch<T>({ data, searchFields, filterFn }: SearchOptions<T>) {
  const [query, setQuery] = useState("");

  const filteredData = useMemo(() => {
    if (!query.trim()) return data;

    return data.filter((item) => {
      if (filterFn) {
        return filterFn(item, query);
      }

      // Default search logic
      return searchFields.some((field) => {
        const value = item[field];
        if (typeof value === "string") {
          return value.toLowerCase().includes(query.toLowerCase());
        }
        if (typeof value === "number") {
          return value.toString().includes(query);
        }
        return false;
      });
    });
  }, [data, query, searchFields, filterFn]);

  return {
    query,
    setQuery,
    filteredData,
    resultsCount: filteredData.length,
    hasQuery: query.trim().length > 0,
  };
}

// Specialized search hooks for different data types
export function useStudentSearch(students: any[]) {
  return useSearch({
    data: students,
    searchFields: ["name", "studentId", "email", "program"],
    filterFn: (student, query) => {
      const searchTerm = query.toLowerCase();
      return (
        student.name?.toLowerCase().includes(searchTerm) ||
        student.studentId?.toLowerCase().includes(searchTerm) ||
        student.email?.toLowerCase().includes(searchTerm) ||
        student.program?.toLowerCase().includes(searchTerm) ||
        student.class?.toLowerCase().includes(searchTerm)
      );
    },
  });
}

export function useCourseSearch(courses: any[]) {
  return useSearch({
    data: courses,
    searchFields: ["name", "code", "instructor"],
    filterFn: (course, query) => {
      const searchTerm = query.toLowerCase();
      return (
        course.name?.toLowerCase().includes(searchTerm) ||
        course.code?.toLowerCase().includes(searchTerm) ||
        course.instructor?.toLowerCase().includes(searchTerm) ||
        course.department?.toLowerCase().includes(searchTerm)
      );
    },
  });
}

export function useTransactionSearch(transactions: any[]) {
  return useSearch({
    data: transactions,
    searchFields: ["studentName", "studentId", "reference", "type"],
    filterFn: (transaction, query) => {
      const searchTerm = query.toLowerCase();
      return (
        transaction.studentName?.toLowerCase().includes(searchTerm) ||
        transaction.studentId?.toLowerCase().includes(searchTerm) ||
        transaction.reference?.toLowerCase().includes(searchTerm) ||
        transaction.type?.toLowerCase().includes(searchTerm) ||
        transaction.method?.toLowerCase().includes(searchTerm)
      );
    },
  });
}

export function useAssignmentSearch(assignments: any[]) {
  return useSearch({
    data: assignments,
    searchFields: ["title", "course", "type"],
    filterFn: (assignment, query) => {
      const searchTerm = query.toLowerCase();
      return (
        assignment.title?.toLowerCase().includes(searchTerm) ||
        assignment.course?.toLowerCase().includes(searchTerm) ||
        assignment.type?.toLowerCase().includes(searchTerm)
      );
    },
  });
}

export function useUserSearch(users: any[]) {
  return useSearch({
    data: users,
    searchFields: ["name", "email", "role", "department"],
    filterFn: (user, query) => {
      const searchTerm = query.toLowerCase();
      return (
        user.name?.toLowerCase().includes(searchTerm) ||
        user.email?.toLowerCase().includes(searchTerm) ||
        user.role?.toLowerCase().includes(searchTerm) ||
        user.department?.toLowerCase().includes(searchTerm)
      );
    },
  });
}
