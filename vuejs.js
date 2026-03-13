// Vue.js Basics
// 1. What is Vue.js and why is it used?

// Vue.js is a progressive JavaScript framework used to build user interfaces. It is easy to learn, flexible, and helps create fast, reactive single-page applications.

// 2. Main features of Vue.js?

// Reactive data binding

// Component-based architecture

// Virtual DOM

// Simple syntax

// Composition API (Vue 3)

// 3. Difference between Vue.js and React?

// Vue uses templates; React uses JSX

// Vue has built-in reactivity; React uses hooks

// Vue is easier to learn; React is more flexible

// 4. What is a Vue instance?

// A Vue instance is the core object that connects the data, template, and logic of a Vue app.

// 5. What is Virtual DOM?

// Virtual DOM is a lightweight copy of the real DOM. Vue updates only changed parts, improving performance.

// 6. What are v-bind and v-model?

// v-bind: it is used for one way data binding of js expression to hrml attributes

// v-model: v-model provides two-way data binding between form inputs and Vue data. 

// 7. Difference between v-if and v-show?

// v-if: adds/removes elements from DOM conditionally 

// v-show: toggles visibility using CSS
// Use v-show for frequent toggling.

// 8. What are directives?

// Directives are special attributes like v-if, v-for, v-bind that apply behavior to DOM elements.

// 🔹 Components & Props
// 9. What is a component?

// A reusable, independent piece of UI with its own logic and template.

// 10. How to pass data from parent to child?

// Using props.

// 11. What are props? Are they reactive?
// Props are the custom attributes use to pass data from parent to child. Yes, they are reactive but should not be mutated.
// Yes, props are reactive.
// When the parent data changes, the child component automatically updates
// Vue tracks props in its reactivity system

// 12. How does child communicate with parent?
// By emitting events using $emit.

// 13. What are slots?
// Slots allow passing HTML content from parent to child components to control the child UI part.

// scoped slot 
{/* <slot :user="user"></slot> */}
{/* <UserCard v-slot="{ user }">
  <p>{{ user.name }}</p>
</UserCard> */}



// 14. Global vs Local components?

// Global: available everywhere
// main.js
// import MyButton from './components/MyButton.vue'
// app.component('MyButton', MyButton)


// Local: available only in specific components where imported

// 🔹 Reactivity & Data Handling
// 15. How does Vue reactivity work?

// Vue reactivity means vue track all the dependecies using the proxy object when data changes it only updates the parts 
// of the dom that depend on that data.

// Vue wraps your data or state inside a Proxy
// When a component reads a value → Vue tracks the dependency
// When the value changes → Vue notifies all dependent components
// Vue re-renders only the affected parts of the DOM

// 16. computed vs methods?
// computed : Computed properties are cached values that automatically update only when their reactive dependencies change. 
{/* <template>
  <p>Total: {{ totalPrice }}</p>
</template>

<script>
export default {
  data() {
    return {
      price: 100,
      quantity: 2
    }
  },
  computed: {
    totalPrice() {
      return this.price * this.quantity
    }
  }
}
</script> */}

// methods: Methods are functions that run every time the component re-renders or when called. 
{/* <template>
  <p>Total: {{ calculateTotal() }}</p>
</template>

<script>
export default {
  data() {
    return {
      price: 100,
      quantity: 2
    }
  },
  methods: {
    calculateTotal() {
      return this.price * this.quantity
    }
  }
}
</script> */}



// computed: cached, reactive

// methods: runs every time
// Use computed for derived values.

// 17. What are watchers?

// Watchers observe data changes and run logic when values change.

// 18. ref vs reactive?

// ref: for primitive values

// reactive: for objects

// 19. What is Composition API?

// A flexible API in Vue 3 that organizes logic by feature instead of lifecycle.

// 20. Options API vs Composition API?

// Options API: simple, beginner-friendly

// Composition API: better for large, complex apps

// 🔹 Lifecycle Hooks
// 21. What are lifecycle hooks?

// Methods that run at different stages of a component’s life.

// 22. created vs mounted?

// created: data ready, DOM not mounted

// mounted: DOM available

// 23. beforeUnmount usage?

// Used to clean up listeners, timers before component is destroyed.

// 🔹 Vue Router
// 24. What is Vue Router?

// Official routing library for Vue SPAs.

// 25. How to define routes?

// Using an array of path and component mappings.

// 26. What are dynamic routes?

// Routes with parameters, e.g. /user/:id.

// 27. What are navigation guards?

// Functions that control route access (auth, permissions).

// 28. router.push vs router.replace?

// push: adds to history

// replace: replaces current route

// 🔹 State Management
// 29. What is Vuex?

// A centralized state management library for Vue.

// 30. Vuex vs Pinia?

// Pinia is lighter, simpler, recommended in Vue 3

// Vuex is older and more complex

// 31. When to use global state?

// When multiple components share the same data.

// 32. How to persist state?

// Using localStorage or plugins like pinia-persist.

// 🔹 Forms & Events
// 33. Event handling in Vue?

// Using v-on or @ syntax.

// 34. What is @click?

// Shortcut for v-on:click.

// 35. Form validation?

// Using computed, watchers, or libraries like VeeValidate.

// 36. .sync modifier?

// Allows two-way binding between parent and child props.

// 🔹 Performance & Optimization
// 37. How to optimize Vue apps?

// Lazy loading

// Computed properties

// Avoid unnecessary watchers

// 38. Lazy loading?

// Loading components only when needed.

// 39. keep-alive?

// Caches inactive components to improve performance.

// 🔹 Advanced / Real-World
// 40. Authentication in Vue?

// Using JWT stored in cookies or localStorage.

// 41. Protect routes?

// Using router guards (beforeEach).

// 42. API calls in Vue?

// Using Axios or Fetch inside lifecycle hooks or composables.

// 43. Global error handling?

// Using app.config.errorHandler.

// 44. What is SSR and Nuxt.js?

// SSR renders pages on the server for better SEO. Nuxt.js provides SSR for Vue.

// 45. What are mixins and why discouraged?

// Mixins reuse logic but cause conflicts; Composition API is preferred.