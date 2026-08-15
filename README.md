# SelectForge

A modern, dependency-free select, combobox, autocomplete, and multi-select library for vanilla JavaScript.

SelectForge enhances native HTML `<select>` elements with a polished, customizable interface while preserving the behavior developers expect from standard HTML forms.

No React. No jQuery. No Bootstrap dependency. No Tailwind dependency.

```js
import SelectForge from 'selectforge'
import 'selectforge/css'

new SelectForge('#country')
```

## Why SelectForge?

There are many excellent select libraries available, but modern applications often have to choose between lightweight native controls and components tied to a particular JavaScript or CSS framework.

SelectForge aims to provide an advanced select component without requiring an application framework.

The project is built around a few principles:

- Vanilla JavaScript
- Zero runtime dependencies
- Native `<select>` elements as the source of truth
- Accessible keyboard navigation
- Easy customization
- Framework-independent styling
- Bootstrap-friendly without requiring Bootstrap
- Small and modular
- Works well with server-rendered applications
- Progressive enhancement

## Installation

Install SelectForge using npm:

```bash
npm install selectforge
```

Or with Bun:

```bash
bun add selectforge
```

## Basic Usage

Start with a normal HTML select element:

```html
<label for="country">Country</label>

<select id="country">
  <option value="">Choose a country</option>
  <option value="us">United States</option>
  <option value="ca">Canada</option>
  <option value="mx">Mexico</option>
</select>
```

Import SelectForge:

```js
import SelectForge from 'selectforge'
import 'selectforge/css'

new SelectForge('#country')
```

SelectForge progressively enhances the existing `<select>` instead of replacing your application's form model.

## Multiple Select

Native multiple selects will be supported using the same API:

```html
<select id="states" multiple>
  <option value="ks">Kansas</option>
  <option value="mo">Missouri</option>
  <option value="ne">Nebraska</option>
  <option value="ia">Iowa</option>
</select>
```

```js
new SelectForge('#states')
```

## Configuration

SelectForge is designed to keep basic usage simple while allowing advanced configuration when needed.

```js
new SelectForge('#users', {
  searchable: true,
  placeholder: 'Select a user'
})
```

The configuration API is currently under development.

## Styling

SelectForge styles are designed to work independently of any CSS framework.

```js
import 'selectforge/css'
```

Customization will primarily use CSS custom properties so applications can theme SelectForge without overriding large amounts of internal CSS.

Example:

```css
.selectforge {
  --sf-border-radius: 0.375rem;
  --sf-border-color: #dee2e6;
  --sf-background: #fff;
  --sf-color: #212529;
}
```

## Bootstrap

Bootstrap is **not required**.

SelectForge is intended to integrate naturally into Bootstrap applications while remaining completely usable without Bootstrap.

Bootstrap-specific helpers and documentation are planned.

## Project Goals

SelectForge is being designed to support advanced use cases including:

- Single select
- Multiple select
- Search
- Option groups
- Disabled options
- Keyboard navigation
- Tags and removable selections
- Custom option rendering
- Images and secondary option text
- Remote search
- Async data loading
- Pagination
- Infinite scrolling
- Large datasets
- Virtualized option rendering
- Creatable options
- Cascading/dependent selects
- Dark mode
- Custom themes
- Bootstrap integration
- Server-rendered applications
- Hotwire and Stimulus integration

Not all of these features are available yet.

## Native First

A major design goal of SelectForge is preserving the native `<select>` element as the application's underlying form control.

This means the original select remains responsible for values such as:

```html
<select name="user[country_id]">
```

This allows SelectForge to work naturally with:

- HTML forms
- FormData
- server-rendered applications
- Rails
- Laravel
- Django
- Phoenix
- ASP.NET
- other backend frameworks

SelectForge handles the user interface while the native element remains the source of truth.

## Accessibility

Accessibility is a core requirement rather than an optional feature.

SelectForge aims to provide predictable behavior for:

- keyboard navigation
- focus management
- screen readers
- disabled options
- grouped options
- search results
- multi-select controls
- async loading states

Accessibility behavior will be tested as the component develops.

## Browser Support

Browser support requirements will be finalized before the first stable release.

SelectForge will target modern evergreen browsers.

## Development

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/selectforge.git
cd selectforge
```

Install dependencies:

```bash
bun install
```

Start the development environment:

```bash
bun run dev
```

Build the package:

```bash
bun run build
```

Run tests:

```bash
bun run test
```

## Roadmap

### 0.1

- Core SelectForge class
- Native select synchronization
- Dropdown UI
- Single selection
- Multiple selection
- Keyboard navigation
- Search
- Disabled options
- Option groups
- CSS custom properties
- Public events
- Unit tests

### 0.2

- Custom option rendering
- Tags
- Selection limits
- Select all
- Clear all
- Improved Bootstrap integration

### 0.3

- Remote search
- Async loading
- Request cancellation
- Caching
- Pagination
- Infinite scrolling

### 0.4

- Virtualized lists
- Large dataset performance
- Cascading selects
- Creatable options

### 1.0

- Stable public API
- Accessibility audit
- Complete documentation
- Browser compatibility testing
- Migration/versioning policy

## Contributing

SelectForge is currently in early development.

Issues, feature requests, bug reports, documentation improvements, and pull requests are welcome.

Before submitting large changes, please open an issue to discuss the proposed implementation.

## License

SelectForge is released under the MIT License.
