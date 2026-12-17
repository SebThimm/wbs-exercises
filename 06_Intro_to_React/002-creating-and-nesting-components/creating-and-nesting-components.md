# ![📚](https://s.w.org/images/core/emoji/17.0.2/svg/1f4da.svg) Creating and nesting components

### Components as pure functions

React components are the fundamental building blocks of a React application. They encapsulate logic, markup, and even style into reusable pieces that can be combined to build complex user interfaces.

When naming a component, it's important to note that it HAS to start with an uppercase letter!

Once again we are encapsulating all of the app data into `appState`. Given the same `appState`, our components always return identical markup. This purity:

- keeps components predictable and testable
- makes them easy to reuse in other places of our app
- eliminates hidden dependencies—UI is a straight function of state

Whenever possible, we should strive for creating components as pure functions.

### Composition builds hierarchy

`App` doesn’t know _how_ the hero or feature cards render; it just nests them in the right order. That tree-of-components mirrors the final DOM

```
<App>
 ├─ <Header>
 ├─ <main>
 │   ├─ <Hero>
 │   └─ <FeatureList>
 └─ <Footer>
```

It is also important to note that while it is possible to have multiple components in a single file, typically you would organize your code in such a way that each component would have its own file. It is a current limitation of this platform that it only supports a single JavaScript file.

### No imperative DOM calls

There’s **zero** `document.createElement` or `appendChild`. Our markup describes the ideal DOM; React’s diffing engine reconciles it with reality. This is the declarative paradigm React embraces.

```JavaScript
import FeatureList from './components/FeatureList.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';

/* -----------------------------------------
 * Root component — UI = f(appState)
 * ---------------------------------------*/
const App = () => (
  <div className="font-sans text-gray-900 antialiased">
    <Header />
    <main>
      <Hero />
      <FeatureList />
    </main>
    <Footer />
  </div>
);

export default App;

```