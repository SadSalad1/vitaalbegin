// Root-configuratie voor Jest: bundelt de projecten die met Jest testen.
// De backend (NestJS) gebruikt Jest; de frontend gebruikt Vitest via `ng test`.
// Gebruik `npm test` in de root om beide te draaien.
/** @type {import('jest').Config} */
module.exports = {
  projects: ['<rootDir>/backend'],
  // Coverage-rapport voor `npm run test:coverage`
  coverageDirectory: '<rootDir>/coverage',
  coverageReporters: ['text-summary', 'lcov'],
};
