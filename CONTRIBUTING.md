# Contributing to Trip2Powder

First of all, thank you for your interest in contributing to Trip2Powder! 🎿

We welcome contributions from everyone, regardless of experience level. This document provides guidelines and instructions for contributing.

## Code of Conduct

Please be respectful and constructive in all interactions. We aim to create an inclusive, welcoming community.

## How to Contribute

### Reporting Bugs

Found a bug? Please open an issue with:

1. **Clear title** - Briefly describe the problem
2. **Steps to reproduce** - How to recreate the issue
3. **Expected behavior** - What should happen
4. **Actual behavior** - What actually happens
5. **Environment** - Browser, OS, device info
6. **Screenshots** - If visual, include a screenshot

### Suggesting Features

Have an idea? We'd love to hear it!

1. Open an issue with the title: `[Feature Request] Your Feature Name`
2. Explain the problem it solves
3. Describe how it should work
4. Provide examples if possible

### Submitting Code

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/Trip2Powder.git
   cd Trip2Powder
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow our code style (see below)
   - Keep commits small and focused
   - Write clear commit messages

4. **Test your changes**
   ```bash
   npm run dev
   npm run type-check
   npm run lint
   ```

5. **Push and create a Pull Request**
   ```bash
   git push origin feature/your-feature-name
   ```

## Code Style Guidelines

### TypeScript
- Use strong typing wherever possible
- Avoid `any` type
- Use interfaces for object types
- Write meaningful type names

### Components
- Use functional components with hooks
- Keep components focused and reusable
- Add JSDoc comments for complex logic
- Use descriptive prop names

### Styling
- Use Tailwind CSS classes
- Follow the existing style patterns
- Ensure responsive design (mobile-first)
- Test on multiple screen sizes

### Naming Conventions
- Components: `PascalCase` (e.g., `TripForm.tsx`)
- Functions: `camelCase` (e.g., `calculateCost()`)
- Constants: `UPPER_SNAKE_CASE` (e.g., `MAX_BUDGET`)
- Files: `lowercase-with-dashes.ts` or `PascalCase.tsx`

### Comments
```typescript
// Good: Explains WHY, not WHAT
// Calculate total cost including 10% contingency for unexpected expenses
const totalWithContingency = total * 1.1;

// Avoid: Obvious comments
// Add 1.1 to total
const totalWithContingency = total * 1.1;
```

## Project Structure Guidelines

When adding new features:

- **New pages**: Add to `app/` directory with `page.tsx`
- **Reusable components**: Add to `components/`
- **Utilities**: Add to `lib/` with descriptive filenames
- **Types**: Define in `lib/types.ts` or alongside the feature
- **Styles**: Use Tailwind CSS, avoid new CSS files

## Testing

Before submitting:

1. Test all modified features locally
2. Test on multiple browsers (Chrome, Firefox, Safari, Edge)
3. Test responsive design on mobile, tablet, and desktop
4. Ensure no console errors or warnings

## Documentation

- Update README.md if adding features
- Write JSDoc comments for functions
- Include examples for complex features
- Update PATCH_NOTES.md when ready for release

## Pull Request Process

1. **Title**: Clear, descriptive title (e.g., "Add trip export to PDF feature")
2. **Description**: Explain what you changed and why
3. **Linked issues**: Reference any related issues (`Fixes #123`)
4. **Screenshots**: Include before/after if UI changes
5. **Checklist**: Verify your PR is ready

### PR Template
```markdown
## Description
Brief description of changes

## Related Issues
Fixes #(issue)

## Changes Made
- [ ] Feature implementation
- [ ] Tests added
- [ ] Documentation updated
- [ ] No breaking changes

## Screenshots (if applicable)
Add screenshots for UI changes

## Testing
Describe how you tested the changes
```

## Commit Message Guidelines

Follow the conventional commits format:

```
type(scope): subject

body (optional)

footer (optional)
```

**Types**: feat, fix, docs, style, refactor, test, chore

**Examples:**
```
feat(planner): add destination auto-complete

fix(calculator): correct rental cost calculation for partial days

docs(readme): update installation instructions

style(components): apply consistent spacing to form inputs
```

## Development Setup

```bash
# Clone and install
git clone https://github.com/yourusername/Trip2Powder.git
cd Trip2Powder
npm install

# Start development
npm run dev

# Lint and type check
npm run type-check
npm run lint

# Format code
npm run format
```

## Questions?

- Open a GitHub Discussion
- Check existing issues for similar questions
- Read the documentation in README.md

## Recognition

Contributors will be recognized in:
- Commit history
- Future contributors page
- Release notes (for significant contributions)

Thank you for making Trip2Powder better! 🙏🎿
