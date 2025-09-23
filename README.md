# Sentry Calculator

[![CI](https://github.com/Adal3n3/sentry-calculator/actions/workflows/ci.yml/badge.svg)](https://github.com/Adal3n3/sentry-calculator/actions/workflows/ci.yml)
[![Deploy](https://github.com/Adal3n3/sentry-calculator/actions/workflows/deploy.yml/badge.svg)](https://github.com/Adal3n3/sentry-calculator/actions/workflows/deploy.yml)
[![Code Quality](https://github.com/Adal3n3/sentry-calculator/actions/workflows/code-quality.yml/badge.svg)](https://github.com/Adal3n3/sentry-calculator/actions/workflows/code-quality.yml)

A modern, responsive calculator application built with vanilla JavaScript, HTML, and CSS. Inspired by Sentry's design system with a sleek dark theme and smooth animations.

https://adal3n3.github.io/sentry-calculator/

## Features

- **Modern UI**: Clean, professional interface inspired by Sentry's design language
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Keyboard Support**: Full keyboard navigation and input support
- **Visual Feedback**: Button press animations and ripple effects
- **Error Handling**: Graceful error handling for edge cases like division by zero
- **Accessibility**: WCAG compliant with proper focus management and high contrast support

## Functionality

- Basic arithmetic operations (addition, subtraction, multiplication, division)
- Decimal number support
- Percentage calculations
- Clear and delete operations
- Keyboard shortcuts for all operations
- Auto-scaling display for long numbers
- Number formatting with thousand separators

## Keyboard Shortcuts

- **Numbers**: `0-9` - Input numbers
- **Operations**: `+`, `-`, `*`, `/` - Arithmetic operations
- **Decimal**: `.` or `,` - Add decimal point
- **Calculate**: `=` or `Enter` - Perform calculation
- **Clear**: `Escape` or `Delete` - Clear all
- **Backspace**: `Backspace` - Delete last digit
- **Percentage**: `%` - Convert to percentage

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **JavaScript (ES6+)**: Object-oriented calculator logic with event handling
- **Google Fonts**: Inter font family for typography
- **Jest**: Testing framework with coverage reporting
- **GitHub Actions**: Automated CI/CD pipeline

## File Structure

```
Calculator/
├── index.html          # Main HTML structure
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript calculator logic
├── tests/              # Test files
│   ├── calculator.test.js
│   └── e2e.test.js
└── README.md           # Project documentation
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/Adal3n3/sentry-calculator.git
   ```

2. Navigate to the project directory:
   ```bash
   cd sentry-calculator
   ```

3. Open `index.html` in your web browser or serve it using a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   ```

4. Visit `http://localhost:8000` in your browser

## Development

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Generate JUnit XML report
npm run test:junit
```

### CI/CD Pipeline

This project uses GitHub Actions for continuous integration and deployment:

- **CI Workflow** (`ci.yml`): Runs tests, generates coverage reports, uploads test analytics to Sentry, and performs security audits on every push and pull request
- **Deploy Workflow** (`deploy.yml`): Automatically deploys the application to GitHub Pages when changes are pushed to the main branch
- **Code Quality Workflow** (`code-quality.yml`): Performs additional code quality checks and analysis
- **Dependabot**: Automatically creates pull requests for dependency updates

The application is automatically deployed to GitHub Pages and includes a coverage report accessible at `/coverage/`.

### Sentry Test Analytics

This project is configured with [Sentry Test Analytics](https://docs.sentry.io/product/test-analytics/) to provide actionable insights into CI test runs, helping identify flaky tests, track failures, and optimize the test suite.

#### Features:
- **Flaky Test Detection**: Automatically identifies tests that fail intermittently
- **Failure Tracking**: Monitors cumulative failures and test run efficiency
- **Performance Insights**: Tracks slowest tests and overall test suite performance
- **GitHub Integration**: Test results appear in pull request comments

#### Setup Requirements:

To enable Sentry Test Analytics for this project, you need to:

1. **Install the Sentry GitHub App** on your repository ✅ (Already completed)
2. **Configure OIDC Authentication**: This project uses OpenID Connect (OIDC) for secure authentication
   - No repository secrets required - authentication is handled automatically via OIDC
   - The workflow has the necessary `id-token: write` permission configured
   - Sentry will authenticate your GitHub Actions using the OIDC token

#### How It Works:

The CI workflow automatically:
1. Runs Jest tests with JUnit XML output
2. Authenticates with Sentry using OIDC (no secrets required)
3. Uploads test results to Sentry using the `getsentry/prevent-action`
4. Generates test analytics reports visible in:
   - Sentry Test Analytics dashboard
   - GitHub pull request comments
   - Workflow logs

Test results are uploaded on every CI run, providing continuous insights into test health and performance.

#### Security Benefits of OIDC:
- **No Long-lived Secrets**: No need to manage repository tokens
- **Automatic Token Rotation**: OIDC tokens are short-lived and automatically rotated
- **Enhanced Security**: Reduces the risk of token compromise
- **Simplified Management**: No manual token configuration required

## Design System

The calculator uses a carefully crafted color palette inspired by Sentry:

- **Primary Colors**: Purple gradient (`#9a7aff` to `#7c5dfa`)
- **Background**: Dark theme with layered backgrounds
- **Typography**: Inter font family for optimal readability
- **Spacing**: Consistent 8px grid system
- **Shadows**: Layered shadows for depth and hierarchy

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Design inspiration from [Sentry](https://sentry.io)
- Icons from Heroicons
- Typography from Google Fonts (Inter)
