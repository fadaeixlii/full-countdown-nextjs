# Contributing to Full Countdown NextJS

Thank you for your interest in contributing to Full Countdown NextJS! This document provides guidelines and instructions for contributing.

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/full-countdown-nextjs.git`
3. Install dependencies: `npm install`
4. Run tests: `npm test`

## Development Workflow

1. Create a branch for your feature or bugfix: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Run tests to ensure everything works: `npm test`
4. Run linting: `npm run lint`
5. Commit your changes with a descriptive message
6. Push to your fork: `git push origin feature/your-feature-name`
7. Create a Pull Request to the main repository

## Pull Request Guidelines

- Include tests for any new functionality
- Update documentation if necessary
- Follow the existing code style
- Keep pull requests focused on a single topic
- Reference any relevant issues in your PR description

## Code Style

This project uses ESLint for code style enforcement. Run `npm run lint` to check your code style.

## Testing

All new features should include tests. Run the test suite with:

```bash
npm test
```

## Building

To build the package locally:

```bash
npm run build
```

This will generate the distribution files in the `dist` directory.

## Release Process

Releases are handled by the maintainers. If you think a new release should be made, please open an issue.

## License

By contributing to Full Countdown NextJS, you agree that your contributions will be licensed under the project's MIT license.
