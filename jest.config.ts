import type { Config } from 'jest';

const config: Config = {
  verbose: true, // Display detailed test results
  roots: ['<rootDir>/src'], // Root directory for test files
  testMatch: [
    '**/__tests__/**/*.test.(ts|tsx|js)', // Match test files under __tests__ directory
    '**/?(*.)+(spec|test).(ts|tsx|js)', // Match test files with .spec or .test in their names
  ],
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest', // Use ts-jest for TypeScript files
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1', // Map `@/` to the src directory
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'], // Supported file extensions
  collectCoverage: true, // Enable coverage
  coverageDirectory: './coverage', // Output directory for coverage reports
  collectCoverageFrom: ['src/**/*.{ts,tsx,js}', '!src/**/*.d.ts'], // Files to include for coverage
  coverageReporters: ['json', 'lcov', 'text', 'clover'], // Coverage report formats
  reporters: [
    'default', // Use the default reporter
    [
      'jest-html-reporters',
      {
        publicPath: './jest-report', // Path to store the report
        filename: 'report.html', // File name for the report
        expand: true, // Expand details in the report
      },
    ],
  ],
};

export default config;
