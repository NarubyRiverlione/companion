# Security Policy

## Supported Versions

Currently supported versions for security updates:

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please report it responsibly:

1. **DO NOT** create a public GitHub issue for security vulnerabilities
2. Email the maintainer directly at [your-email@example.com]
3. Include a detailed description of the vulnerability
4. Provide steps to reproduce the issue
5. Include any proof-of-concept code if applicable

## Security Best Practices

When using this AI companion:

1. **API Keys**: Never commit API keys to version control
2. **Environment Variables**: Use `.env` files for sensitive configuration
3. **Data Storage**: Consider encrypting stored conversation data
4. **Network**: Be cautious when using over untrusted networks
5. **Dependencies**: Regularly update dependencies using `pnpm security:check`

## Response Timeline

- **Initial Response**: Within 48 hours
- **Status Update**: Within 1 week
- **Fix Timeline**: Varies based on severity (1-30 days)

## Security Features

- Automatic dependency vulnerability scanning via `pnpm audit`
- TypeScript strict mode for type safety
- Environment variable isolation
- No data transmission to third parties (except chosen AI providers)
