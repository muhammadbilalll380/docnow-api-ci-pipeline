![CI](https://github.com/muhammadbilalll380/docnow-api-ci-pipeline/actions/workflows/ci.yml/badge.svg)

# DocNow API: Security Controls and CI Pipeline

Node.js API with JWT authentication, zod input validation and a token-bucket rate limiter (20 requests/minute per IP).

## Setup
```
npm install
export JWT_SECRET="change-me"
npm start
```

## Tests
```
npm test
```

## CI
GitHub Actions (`.github/workflows/ci.yml`) runs on every push and pull request:
- Unit tests with coverage (Jest)
- Static analysis (ESLint security plugin, fails on any finding)
- OWASP ZAP baseline scan against the Docker lab API (XML report uploaded as an artifact; build fails on High alerts)
