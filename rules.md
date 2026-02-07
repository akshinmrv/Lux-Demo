# Development Rules

> Git workflow, code quality standards, PR guidelines, and development practices for LUXE.
> All contributors should follow these rules to maintain a high-quality codebase.

---

## Git Workflow

### Branch Naming
```
feature/[ticket]-short-description
bugfix/[ticket]-short-description
hotfix/critical-issue-description
refactor/what-is-being-refactored
docs/what-documentation
```

**Examples:**
- `feature/LUX-123-product-quick-view`
- `bugfix/LUX-456-cart-total-calculation`
- `hotfix/checkout-crash-on-empty-cart`
- `refactor/extract-price-formatting`

### Commit Message Format
```
type(scope): short description

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `style`: Formatting, missing semicolons, etc.
- `docs`: Documentation only
- `test`: Adding or updating tests
- `chore`: Build process, dependencies, tooling
- `perf`: Performance improvement

**Examples:**
```
feat(cart): add quantity selector to cart items

fix(3d): prevent memory leak in product scene cleanup

refactor(ui): extract Button variants using CVA

docs: update AGENTS.md with testing commands
```

### Branch Protection Rules
- `main` branch is protected
- Requires PR with at least 1 approval
- All CI checks must pass
- Squash merge preferred

---

## Code Quality Standards

### Before Every Commit
```bash
npm run lint:fix    # Fix linting issues
npm run format      # Format with Prettier
npm run type-check  # Verify TypeScript
npm run test:run    # Run unit tests
```

### Pre-commit Checklist
- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] All tests passing
- [ ] No console.logs (except warn/error)
- [ ] No hardcoded strings (use constants)
- [ ] No commented-out code

### Code Review Checklist
- [ ] Code follows project conventions
- [ ] Types are properly defined
- [ ] Error cases are handled
- [ ] Accessibility considered
- [ ] Performance impact assessed
- [ ] Tests cover new functionality

---

## Pull Request Guidelines

### PR Title Format
```
type(scope): description [LUX-XXX]
```

### PR Description Template
```markdown
## Summary
Brief description of what this PR does.

## Changes
- Change 1
- Change 2
- Change 3

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing completed
- [ ] E2E tests (if applicable)

## Screenshots
(For UI changes)

## Related Issues
Closes #123
```

### PR Size Guidelines
- **Small**: < 100 lines - Quick review
- **Medium**: 100-400 lines - Standard review
- **Large**: > 400 lines - Consider splitting

### Review Turnaround
- Small PRs: Same day
- Medium PRs: 1 business day
- Large PRs: 2 business days

---

## TypeScript Rules

### Strict Mode Requirements
```json
{
  "strict": true,
  "noUncheckedIndexedAccess": true,
  "noImplicitReturns": true,
  "noFallthroughCasesInSwitch": true
}
```

### Type Best Practices
```typescript
// DO: Use explicit types for function parameters and returns
function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// DO: Use type for unions and intersections
type Status = 'pending' | 'completed' | 'failed';

// DO: Use interface for extendable objects
interface Product {
  id: string;
  name: string;
}

// DON'T: Use 'any'
const data: any = response; // BAD

// DO: Use 'unknown' and narrow
const data: unknown = response;
if (isProduct(data)) {
  // data is now Product
}
```

---

## Error Handling Rules

### Client-Side Errors
```typescript
// Always use try-catch for async operations
try {
  const result = await fetchProduct(id);
  // handle success
} catch (error) {
  if (error instanceof ApiError) {
    // Handle known API errors
    showToast(error.message);
  } else {
    // Handle unknown errors
    console.error('Unexpected error:', error);
    showToast('Something went wrong');
  }
}
```

### Error Boundaries
- Wrap major sections in error boundaries
- Provide fallback UI
- Log errors for debugging

### Never Swallow Errors
```typescript
// BAD
try {
  await riskyOperation();
} catch (e) {
  // Silent failure
}

// GOOD
try {
  await riskyOperation();
} catch (error) {
  console.error('Operation failed:', error);
  throw error; // or handle appropriately
}
```

---

## Performance Rules

### Bundle Size
- Monitor bundle size with each PR
- Maximum 200KB initial JS (compressed)
- Dynamic import all 3D components
- Tree-shake unused imports

### Render Performance
- Use `React.memo` for expensive components
- Use `useMemo`/`useCallback` appropriately
- Avoid anonymous functions in render
- Profile with React DevTools

### 3D Performance
- Target 60fps on mid-tier devices
- Dispose geometries and materials
- Use instancing for repeated objects
- Level of detail (LOD) for complex models

---

## Accessibility Rules

### Required for All Components
- Semantic HTML elements
- Keyboard navigation support
- Focus management
- Screen reader compatibility

### Testing Accessibility
```bash
# Run accessibility audit
npx pa11y-ci http://localhost:3000
```

### WCAG 2.1 AA Compliance
- Color contrast ratios met
- All images have alt text
- Forms have labels
- Focus visible on all interactive elements

---

## Environment Variables

### Naming Convention
```
NEXT_PUBLIC_*  # Exposed to browser
DATABASE_*     # Server-only database
API_*          # Server-only API keys
```

### Never Commit Secrets
- Use `.env.local` for local development
- `.env.example` documents required variables
- Secrets in CI/CD environment variables

---

## Dependency Management

### Adding Dependencies
1. Check bundle size impact
2. Verify active maintenance
3. Check license compatibility
4. Document why in PR

### Updating Dependencies
- Weekly security updates (automated)
- Monthly minor version updates
- Major versions: PR with migration notes

### Forbidden Patterns
- No `@latest` in package.json
- No unpinned dependencies
- No unlicensed packages
- No packages with critical vulnerabilities

---

## Documentation Standards

### Code Comments
```typescript
// GOOD: Explain why, not what
// We use a 300ms delay to prevent flickering during quick navigation
const DEBOUNCE_DELAY = 300;

// BAD: Obvious comment
// This adds the item to the cart
addToCart(item);
```

### JSDoc for Public APIs
```typescript
/**
 * Formats a price for display with currency symbol.
 * @param price - Price in cents
 * @param currency - ISO currency code (default: USD)
 * @returns Formatted price string (e.g., "$99.99")
 */
export function formatPrice(price: number, currency = 'USD'): string {
  // implementation
}
```
