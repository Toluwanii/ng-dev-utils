# ng-dev-utils

Practical open-source utilities for everyday developer work.

A small collection of focused, well-documented helpers for currency formatting, basic validation, date/number utilities, and other common tasks. Built to be simple, dependency-light, and useful in real projects.

## Why this exists

Most developers end up rewriting the same small helpers repeatedly. This library aims to provide clean, tested, and reusable versions of those common utilities so you can focus on the actual product.

## Features (current)

- Naira / multi-currency formatting helpers
- Simple validation utilities
- Lightweight number and date helpers
- Zero or minimal dependencies

## Installation

```bash
npm install ng-dev-utils


5. **Right after the Installation section**, paste this entire block:

```markdown
## Usage

```js
import { formatNaira, isValidEmail, formatNumber, capitalize } from 'ng-dev-utils';

formatNaira(1500000);          // "₦1,500,000"
isValidEmail("hello@example.com"); // true
formatNumber(1234567);         // "1,234,567"
capitalize("hello world");     // "Hello world"
