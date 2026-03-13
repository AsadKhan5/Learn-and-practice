// ==========================================
// MOST COMMON REACT INTERVIEW QUESTIONS
// ==========================================

// 1. What is React and what are its key features?
/*
Answer: React is a JavaScript library for building user interfaces.
Key Features:
- Virtual DOM for efficient updates
- Component-based architecture
- Unidirectional data flow
- JSX syntax
- Reusable components
*/

// 2. What is JSX?
// JSX is a syntax extension that allows writing HTML-like code in JavaScript
const JSXExample = () => {
  return (
    <div className="container"> 
      <h1>Hello, JSX!</h1>
      <p>This is JSX syntax</p>
    </div>
  );
};

// 3. What is the difference between state and props?
/*
Props:
- Read-only
- Passed from parent to child
- Cannot be modified by the component receiving them

State:
- Managed within the component
- Can be changed using setState/useState
- Causes re-render when updated
*/

// Example demonstrating props vs state
const PropsExample = ({ name, age }) => {
  // props are received as parameters
  return <div>Name: {name}, Age: {age}</div>;
};

const StateExample = () => {
  const [count, setCount] = React.useState(0);
  // state is managed internally
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

// 4. What is the Virtual DOM?
/*
Virtual DOM is a lightweight copy of the actual DOM.
React compares the Virtual DOM with the actual DOM (diffing)
and updates only the changed parts (reconciliation).
This makes updates more efficient.
*/

// 5. What are Controlled vs Uncontrolled Components?

// Controlled Component - React controls the form data
const ControlledComponent = () => {
  const [value, setValue] = React.useState('');
  
  return (
    <input 
      value={value} 
      onChange={(e) => setValue(e.target.value)} 
    />
  );
};

// Uncontrolled Component - DOM handles form data
const UncontrolledComponent = () => {
  const inputRef = React.useRef(null);
  
  const handleSubmit = () => {
    console.log(inputRef.current.value);
  };
  
  return <input ref={inputRef} />;
};

// 6. What is the difference between useEffect and useLayoutEffect?
/*
useEffect: Runs asynchronously after renderit has 3 states ([]: after first render, [deps]: after deps change, no deps: after every render)
it works while react component rendering is not blocked
useLayoutEffect: Runs synchronously after DOM mutations (blocks painting)
*/

// 7. What is React.memo and when to use it?
const ExpensiveComponent = React.memo(({ data }) => {
  // This component only re-renders if 'data' prop changes
  console.log('Rendering ExpensiveComponent');
  return <div>{data}</div>;
});

// 8. What is useCallback and useMemo?
const CallbackMemoExample = () => {
  const [count, setCount] = React.useState(0);
  const [items, setItems] = React.useState([]);
  
  // useCallback memoizes functions
  const handleClick = React.useCallback(() => {
    console.log('Button clicked');
  }, []); // Only recreated if dependencies change
  
  // useMemo memoizes values
  const expensiveValue = React.useMemo(() => {
    return items.reduce((acc, item) => acc + item, 0);
  }, [items]); // Only recalculated when items change
  
  return (
    <div>
      <button onClick={handleClick}>Click</button>
      <p>Total: {expensiveValue}</p>
    </div>
  );
};

// 9. What are Higher-Order Components (HOC)?
// HOC is a function that takes a component and returns a new component
const withLogging = (WrappedComponent) => {
  return (props) => {
    console.log('Component rendered with props:', props);
    return <WrappedComponent {...props} />;
  };
};

const MyComponent = ({ name }) => <div>Hello {name}</div>;
const EnhancedComponent = withLogging(MyComponent);

// 10. What is Context API?
const ThemeContext = React.createContext('light');

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = React.useState('light');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const ThemedComponent = () => {
  const { theme } = React.useContext(ThemeContext);
  return <div>Current theme: {theme}</div>;
};

// 11. What is lifting state up?
/*
Moving state to a common parent component so multiple 
children can share and modify the same state
*/

const ParentComponent = () => {
  const [sharedState, setSharedState] = React.useState('');
  
  return (
    <div>
      <Child1 value={sharedState} onChange={setSharedState} />
      <Child2 value={sharedState} />
    </div>
  );
};

// 12. What are React Fragments?
const FragmentExample = () => {
  return (
    <>
      <h1>Title</h1>
      <p>Paragraph</p>
    </>
  );
};

// 13. What is prop drilling and how to avoid it?
/*
Prop drilling: passing props through multiple levels of components
Solutions:
- Context API
- Redux
- Component composition
*/

// 14. What are Error Boundaries?
// Note: Error Boundaries must be class components (no hook equivalent yet)
// But you can use react-error-boundary library for functional approach
import { ErrorBoundary as ReactErrorBoundary } from 'react-error-boundary';

// Functional Error Fallback Component
const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <div role="alert">
      <h1>Something went wrong</h1>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
};

// Usage
const AppWithErrorBoundary = () => {
  return (
    <ReactErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        // Reset app state
      }}
      onError={(error, errorInfo) => {
        console.log('Error caught:', error, errorInfo);
      }}
    >
      <YourComponent />
    </ReactErrorBoundary>
  );
};

// Alternative: Custom error boundary hook (wrapper around class component)
const useErrorHandler = (error) => {
  React.useEffect(() => {
    if (error) {
      throw error;
    }
  }, [error]);
};

const ComponentWithErrorHandling = () => {
  const [error, setError] = React.useState(null);
  useErrorHandler(error);
  
  const handleClick = () => {
    try {
      // Some operation
    } catch (err) {
      setError(err);
    }
  };
  
  return <button onClick={handleClick}>Click me</button>;
};

// ==========================================
// REACT LIFECYCLE HOOKS (Functional Components)
// ==========================================

// MOUNTING PHASE - Functional Component Equivalent
const MountingExample = () => {
  const [count, setCount] = React.useState(0);
  const [data, setData] = React.useState(null);
  
  // 1. useState - Initialize state (replaces constructor)
  console.log('1. useState initialization');
  
  // 2. useMemo/getDerivedStateFromProps equivalent
  const derivedValue = React.useMemo(() => {
    console.log('2. Derived state calculation');
    return count * 2;
  }, [count]);
  
  // 4. useEffect with empty deps - componentDidMount equivalent
  React.useEffect(() => {
    console.log('4. Component mounted - useEffect []');
    // Perfect for: API calls, subscriptions, DOM manipulation
    fetch('api/data')
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => console.error(err));
  }, []); // Empty array = runs once on mount
  
  // 3. Render (function body is render)
  console.log('3. Render - function body executes');
  return <div>Count: {count}</div>;
};

// UPDATING PHASE - Functional Component Equivalent
const UpdatingExample = ({ value, id }) => {
  const [localState, setLocalState] = React.useState(value);
  const prevValueRef = React.useRef();
  
  // 1. getDerivedStateFromProps equivalent
  React.useEffect(() => {
    console.log('1. getDerivedStateFromProps equivalent');
    setLocalState(value);
  }, [value]);
  
  // 2. shouldComponentUpdate equivalent - React.memo
  // (defined at component export level)
  console.log('2. Component re-rendering');
  
  // 4. getSnapshotBeforeUpdate equivalent - useLayoutEffect
  React.useLayoutEffect(() => {
    const snapshot = { scrollPosition: window.scrollY };
    console.log('4. getSnapshotBeforeUpdate equivalent', snapshot);
    
    // Return cleanup function if needed
    return () => {
      console.log('Cleanup before next update');
    };
  });
  
  // 5. componentDidUpdate equivalent
  React.useEffect(() => {
    console.log('5. componentDidUpdate equivalent');
    
    // Compare with previous value
    if (prevValueRef.current !== id) {
      console.log('ID changed, fetching new data');
      fetchData(id);
    }
    
    // Store current value for next update
    prevValueRef.current = id;
  }, [id]); // Runs when id changes
  
  const fetchData = (id) => {
    console.log('Fetching data for id:', id);
  };
  
  // 3. Render
  console.log('3. Render (update)');
  return <div>{value}</div>;
};

// 2. shouldComponentUpdate equivalent - using React.memo
const OptimizedUpdatingExample = React.memo(UpdatingExample, (prevProps, nextProps) => {
  // Return true to skip re-render, false to allow re-render
  // (opposite of shouldComponentUpdate)
  return prevProps.value === nextProps.value && prevProps.id === nextProps.id;
});

// UNMOUNTING PHASE - Functional Component Equivalent
const UnmountingExample = () => {
  const [time, setTime] = React.useState(new Date());
  const timerRef = React.useRef();
  
  React.useEffect(() => {
    // Setup
    timerRef.current = setInterval(() => {
      setTime(new Date());
    }, 1000);
    
    // Cleanup function - componentWillUnmount equivalent
    return () => {
      console.log('componentWillUnmount - Cleanup');
      clearInterval(timerRef.current);
      // Clean up any subscriptions, timers, listeners
    };
  }, []); // Empty deps means cleanup runs only on unmount
  
  return <div>Current time: {time.toLocaleTimeString()}</div>;
};

// COMPLETE LIFECYCLE EXAMPLE - Functional Component
const CompleteLifecycleExample = ({ reset }) => {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [time, setTime] = React.useState(new Date());
  const timerRef = React.useRef(null);
  const prevDataRef = React.useRef();
  
  // getDerivedStateFromProps equivalent
  React.useEffect(() => {
    if (reset && data !== null) {
      setData(null);
      setLoading(true);
    }
  }, [reset, data]);
  
  // componentDidMount equivalent
  React.useEffect(() => {
    console.log('Component mounted - Setup');
    fetchData();
    
    // Setup timer
    timerRef.current = setInterval(() => {
      setTime(new Date());
    }, 1000);
    
    // componentWillUnmount equivalent - Cleanup
    return () => {
      console.log('Component will unmount - Cleanup');
      clearInterval(timerRef.current);
    };
  }, []); // Empty deps = mount/unmount only
  
  // getSnapshotBeforeUpdate + componentDidUpdate equivalent
  React.useLayoutEffect(() => {
    // Capture info before DOM changes
    if (prevDataRef.current !== data && data !== null) {
      console.log('Data was updated - getSnapshotBeforeUpdate');
      const snapshot = { dataChanged: true, scrollPosition: window.scrollY };
      
      // componentDidUpdate logic here
      console.log('componentDidUpdate equivalent', snapshot);
    }
    
    // Store current value for next comparison
    prevDataRef.current = data;
  }, [data]);
  
  const fetchData = () => {
    fetch('api/data')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching data:', err);
        setLoading(false);
      });
  };
  
  // Render
  if (loading) return <div>Loading...</div>;
  return (
    <div>
      <div>Time: {time.toLocaleTimeString()}</div>
      <div>{JSON.stringify(data)}</div>
    </div>
  );
};

// shouldComponentUpdate equivalent - Optimize with React.memo
const OptimizedCompleteLifecycle = React.memo(CompleteLifecycleExample);

// ==========================================
// ADVANCED LIFECYCLE PATTERNS
// ==========================================

// Pattern 1: Using custom hook for lifecycle logging
const useLifecycleLogger = (componentName) => {
  React.useEffect(() => {
    console.log(`${componentName} mounted`);
    
    return () => {
      console.log(`${componentName} will unmount`);
    };
  }, [componentName]);
  
  React.useEffect(() => {
    console.log(`${componentName} updated`);
  });
};

const ComponentWithLifecycleLogger = () => {
  useLifecycleLogger('ComponentWithLifecycleLogger');
  
  return <div>Component with lifecycle logging</div>;
};

// Pattern 2: Custom hook for previous value
const usePrevious = (value) => {
  const ref = React.useRef();
  
  React.useEffect(() => {
    ref.current = value;
  }, [value]);
  
  return ref.current;
};

const ComponentWithPreviousValue = ({ count }) => {
  const prevCount = usePrevious(count);
  
  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {prevCount}</p>
    </div>
  );
};

// Pattern 3: Custom hook for component did update (skip first render)
const useDidUpdate = (callback, deps) => {
  const hasMount = React.useRef(false);
  
  React.useEffect(() => {
    if (hasMount.current) {
      callback();
    } else {
      hasMount.current = true;
    }
  }, deps);
};

const ComponentWithDidUpdate = ({ value }) => {
  useDidUpdate(() => {
    console.log('Component updated (not on mount)');
  }, [value]);
  
  return <div>{value}</div>;
};

// Pattern 4: Custom hook for interval/timer
const useInterval = (callback, delay) => {
  const savedCallback = React.useRef();
  
  // Remember latest callback
  React.useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);
  
  // Setup interval
  React.useEffect(() => {
    if (delay !== null) {
      const id = setInterval(() => savedCallback.current(), delay);
      return () => clearInterval(id);
    }
  }, [delay]);
};

const ComponentWithInterval = () => {
  const [count, setCount] = React.useState(0);
  
  useInterval(() => {
    setCount(count + 1);
  }, 1000);
  
  return <div>Count: {count}</div>;
};

// Pattern 5: Custom hook for async data fetching
const useAsync = (asyncFunction, immediate = true) => {
  const [status, setStatus] = React.useState('idle');
  const [data, setData] = React.useState(null);
  const [error, setError] = React.useState(null);
  
  const execute = React.useCallback(() => {
    setStatus('pending');
    setData(null);
    setError(null);
    
    return asyncFunction()
      .then(response => {
        setData(response);
        setStatus('success');
      })
      .catch(error => {
        setError(error);
        setStatus('error');
      });
  }, [asyncFunction]);
  
  React.useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);
  
  return { execute, status, data, error };
};

const ComponentWithAsyncData = () => {
  const fetchData = React.useCallback(() => {
    return fetch('api/data').then(res => res.json());
  }, []);
  
  const { status, data, error, execute } = useAsync(fetchData);
  
  if (status === 'idle') return <div>Not loaded yet</div>;
  if (status === 'pending') return <div>Loading...</div>;
  if (status === 'error') return <div>Error: {error.message}</div>;
  if (status === 'success') return (
    <div>
      <div>Data: {JSON.stringify(data)}</div>
      <button onClick={execute}>Refresh</button>
    </div>
  );
};

// LIFECYCLE COMPARISON: Class vs Hooks (Updated)
/*
Class Component          |  Functional Component (Hooks)
-------------------------|----------------------------------
constructor              |  useState
componentDidMount        |  useEffect(() => {}, [])
componentDidUpdate       |  useEffect(() => {}, [deps])
componentWillUnmount     |  useEffect(() => { return cleanup }, [])
shouldComponentUpdate    |  React.memo
getDerivedStateFromProps |  useEffect + setState or useMemo
getSnapshotBeforeUpdate  |  useLayoutEffect
componentDidCatch        |  Error Boundary (use react-error-boundary lib)
forceUpdate              |  const [, forceUpdate] = useReducer(x => x + 1, 0)
*/

// Additional Lifecycle Patterns

// Force Update equivalent
const useForceUpdate = () => {
  const [, forceUpdate] = React.useReducer(x => x + 1, 0);
  return forceUpdate;
};

const ComponentWithForceUpdate = () => {
  const forceUpdate = useForceUpdate();
  
  return (
    <div>
      <p>Rendered at: {new Date().toLocaleTimeString()}</p>
      <button onClick={forceUpdate}>Force Update</button>
    </div>
  );
};

// IsMounted check (not recommended, but sometimes needed)
const useIsMounted = () => {
  const isMounted = React.useRef(false);
  
  React.useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);
  
  return isMounted;
};

const ComponentWithMountCheck = () => {
  const isMounted = useIsMounted();
  const [data, setData] = React.useState(null);
  
  const fetchData = async () => {
    const response = await fetch('api/data');
    const result = await response.json();
    
    // Only update state if component is still mounted
    if (isMounted.current) {
      setData(result);
    }
  };
  
  React.useEffect(() => {
    fetchData();
  }, []);
  
  return <div>{data ? JSON.stringify(data) : 'Loading...'}</div>;
};

// ==========================================
// DETAILED EXPLANATION: useRef Hook
// ==========================================

/*
useRef Hook - Complete Guide

What is useRef?
- Returns a mutable ref object with a .current property
- Persists across re-renders (doesn't reset)
- Changing .current doesn't trigger re-render
- Can hold any mutable value

Syntax: const refContainer = useRef(initialValue)

Key Differences from useState:
┌─────────────────┬──────────────────┬─────────────────┐
│   Feature       │    useState      │    useRef       │
├─────────────────┼──────────────────┼─────────────────┤
│ Triggers        │      Yes         │      No         │
│ re-render       │                  │                 │
├─────────────────┼──────────────────┼─────────────────┤
│ Value persists  │      Yes         │      Yes        │
│ across renders  │                  │                 │
├─────────────────┼──────────────────┼─────────────────┤
│ Mutable         │      No          │      Yes        │
├─────────────────┼──────────────────┼─────────────────┤
│ Updates         │   Asynchronous   │  Synchronous    │
└─────────────────┴──────────────────┴─────────────────┘
*/

// ==========================================
// useRef Use Cases
// ==========================================

// 1. ACCESSING DOM ELEMENTS
const UseRefDOMAccess = () => {
  const inputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  
  // Focus input
  const focusInput = () => {
    inputRef.current.focus();
  };
  
  // Get input value
  const getValue = () => {
    console.log('Input value:', inputRef.current.value);
  };
  
  // Manipulate video
  const playVideo = () => {
    videoRef.current.play();
  };
  
  const pauseVideo = () => {
    videoRef.current.pause();
  };
  
  // Canvas operations
  const drawOnCanvas = () => {
    const ctx = canvasRef.current.getContext('2d');
    ctx.fillStyle = 'red';
    ctx.fillRect(0, 0, 100, 100);
  };
  
  // Scroll to element
  const scrollToInput = () => {
    inputRef.current.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Focus me" />
      <button onClick={focusInput}>Focus Input</button>
      <button onClick={getValue}>Get Value</button>
      <button onClick={scrollToInput}>Scroll to Input</button>
      
      <video ref={videoRef} src="video.mp4" />
      <button onClick={playVideo}>Play</button>
      <button onClick={pauseVideo}>Pause</button>
      
      <canvas ref={canvasRef} width={200} height={200} />
      <button onClick={drawOnCanvas}>Draw</button>
    </div>
  );
};

// 2. STORING MUTABLE VALUES (Without causing re-render)
const UseRefMutableValues = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  
  // Track render count (doesn't cause re-render)
  const renderCount = useRef(0);
  
  useEffect(() => {
    renderCount.current += 1;
    console.log(`Component rendered ${renderCount.current} times`);
  });
  
  // Store previous value
  const prevCountRef = useRef();
  useEffect(() => {
    prevCountRef.current = count;
  }, [count]);
  const prevCount = prevCountRef.current;
  
  // Store timeout/interval IDs
  const timerIdRef = useRef(null);
  
  const startTimer = () => {
    timerIdRef.current = setTimeout(() => {
      alert('Timer expired!');
    }, 3000);
  };
  
  const cancelTimer = () => {
    if (timerIdRef.current) {
      clearTimeout(timerIdRef.current);
      timerIdRef.current = null;
    }
  };
  
  // Store interval
  const intervalRef = useRef(null);
  
  const startInterval = () => {
    intervalRef.current = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
  };
  
  const stopInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };
  
  return (
    <div>
      <p>Count: {count} (Previous: {prevCount})</p>
      <p>Render count: {renderCount.current}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      
      <div>
        <button onClick={startTimer}>Start Timer</button>
        <button onClick={cancelTimer}>Cancel Timer</button>
      </div>
      
      <div>
        <button onClick={startInterval}>Start Interval</button>
        <button onClick={stopInterval}>Stop Interval</button>
      </div>
    </div>
  );
};

// 3. STORING PREVIOUS VALUES
const usePreviousValue = (value) => {
  const ref = useRef();
  
  useEffect(() => {
    ref.current = value;
  }, [value]);
  
  return ref.current;
};

const ComponentWithPrevious = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');
  
  const prevCount = usePreviousValue(count);
  const prevName = usePreviousValue(name);
  
  return (
    <div>
      <p>Current count: {count}, Previous: {prevCount}</p>
      <p>Current name: {name}, Previous: {prevName}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setName(name === 'John' ? 'Jane' : 'John')}>
        Toggle Name
      </button>
    </div>
  );
};

// 4. STORING CALLBACK REFERENCES (Avoid stale closures)
const UseRefCallbacks = () => {
  const [count, setCount] = useState(0);
  
  // Problem: Stale closure
  useEffect(() => {
    const interval = setInterval(() => {
      console.log(count); // Always logs 0 (stale)
    }, 1000);
    
    return () => clearInterval(interval);
  }, []); // Empty deps - captures count = 0
  
  // Solution: Use ref
  const countRef = useRef(count);
  
  useEffect(() => {
    countRef.current = count; // Keep ref updated
  }, [count]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      console.log(countRef.current); // Always logs current value
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

// 5. INSTANCE VARIABLES (Like class properties)
const UseRefInstanceVariables = () => {
  // Similar to class instance variables
  const instanceVars = useRef({
    apiKey: 'abc123',
    retryCount: 0,
    cache: {},
    isSubscribed: true
  });
  
  const fetchData = async () => {
    try {
      const response = await fetch('api/data', {
        headers: { 'API-Key': instanceVars.current.apiKey }
      });
      const data = await response.json();
      instanceVars.current.cache[data.id] = data;
    } catch (error) {
      instanceVars.current.retryCount += 1;
      if (instanceVars.current.retryCount < 3) {
        fetchData(); // Retry
      }
    }
  };
  
  useEffect(() => {
    instanceVars.current.isSubscribed = true;
    fetchData();
    
    return () => {
      instanceVars.current.isSubscribed = false;
    };
  }, []);
  
  return <div>Check console for cache</div>;
};

// 6. FORWARDING REFS TO CHILD COMPONENTS
const FancyInputWithRef = forwardRef((props, ref) => {
  const internalRef = useRef();
  
  // Use imperative handle to customize exposed ref
  useImperativeHandle(ref, () => ({
    focus: () => {
      internalRef.current.focus();
    },
    clear: () => {
      internalRef.current.value = '';
    },
    getValue: () => {
      return internalRef.current.value;
    }
  }));
  
  return <input ref={internalRef} {...props} />;
});

const ParentUsingForwardedRef = () => {
  const fancyInputRef = useRef();
  
  return (
    <div>
      <FancyInputWithRef ref={fancyInputRef} placeholder="Type here" />
      <button onClick={() => fancyInputRef.current.focus()}>Focus</button>
      <button onClick={() => fancyInputRef.current.clear()}>Clear</button>
      <button onClick={() => alert(fancyInputRef.current.getValue())}>
        Get Value
      </button>
    </div>
  );
};

// 7. MEASURING DOM ELEMENTS
const UseRefMeasurement = () => {
  const divRef = useRef();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  
  const measureDiv = () => {
    if (divRef.current) {
      const { width, height } = divRef.current.getBoundingClientRect();
      setDimensions({ width, height });
    }
  };
  
  useEffect(() => {
    measureDiv();
    window.addEventListener('resize', measureDiv);
    return () => window.removeEventListener('resize', measureDiv);
  }, []);
  
  return (
    <div>
      <div ref={divRef} style={{ padding: '20px', background: 'lightblue' }}>
        Resize window to measure
      </div>
      <p>Width: {dimensions.width}px</p>
      <p>Height: {dimensions.height}px</p>
    </div>
  );
};

// ==========================================
// DETAILED EXPLANATION: useReducer Hook
// ==========================================

/*
useReducer Hook - Complete Guide

What is useReducer?
- Alternative to useState for complex state logic
- Similar to Redux pattern
- Better for state with multiple sub-values
- Better when next state depends on previous state

Syntax: const [state, dispatch] = useReducer(reducer, initialState, init?)

Parameters:
1. reducer: (state, action) => newState
2. initialState: Initial state value
3. init (optional): Lazy initialization function

Returns:
- state: Current state
- dispatch: Function to dispatch actions

When to use useReducer vs useState?
┌─────────────────────┬─────────────────────┐
│    useState         │    useReducer       │
├─────────────────────┼─────────────────────┤
│ Simple state        │ Complex state       │
│ Independent values  │ Related values      │
│ Few state updates   │ Many state updates  │
│ Direct updates      │ Logic-based updates │
└─────────────────────┴─────────────────────┘
*/

// ==========================================
// useReducer Use Cases
// ==========================================

// 1. SIMPLE COUNTER EXAMPLE
const SimpleCounterReducer = () => {
  // Reducer function
  const reducer = (state, action) => {
    switch (action.type) {
      case 'INCREMENT':
        return { count: state.count + 1 };
      case 'DECREMENT':
        return { count: state.count - 1 };
      case 'RESET':
        return { count: 0 };
      case 'SET':
        return { count: action.payload };
      default:
        throw new Error(`Unknown action: ${action.type}`);
    }
  };
  
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
      <button onClick={() => dispatch({ type: 'SET', payload: 100 })}>
        Set to 100
      </button>
    </div>
  );
};

// 2. TODO LIST WITH COMPLEX STATE
const TodoListReducer = () => {
  const todoReducer = (state, action) => {
    switch (action.type) {
      case 'ADD_TODO':
        return {
          ...state,
          todos: [
            ...state.todos,
            {
              id: Date.now(),
              text: action.payload,
              completed: false,
              createdAt: new Date()
            }
          ]
        };
      
      case 'TOGGLE_TODO':
        return {
          ...state,
          todos: state.todos.map(todo =>
            todo.id === action.payload
              ? { ...todo, completed: !todo.completed }
              : todo
          )
        };
      
      case 'DELETE_TODO':
        return {
          ...state,
          todos: state.todos.filter(todo => todo.id !== action.payload)
        };
      
      case 'EDIT_TODO':
        return {
          ...state,
          todos: state.todos.map(todo =>
            todo.id === action.payload.id
              ? { ...todo, text: action.payload.text }
              : todo
          )
        };
      
      case 'CLEAR_COMPLETED':
        return {
          ...state,
          todos: state.todos.filter(todo => !todo.completed)
        };
      
      case 'SET_FILTER':
        return {
          ...state,
          filter: action.payload
        };
      
      default:
        return state;
    }
  };
  
  const initialState = {
    todos: [],
    filter: 'all' // all, active, completed
  };
  
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [input, setInput] = useState('');
  
  const addTodo = () => {
    if (input.trim()) {
      dispatch({ type: 'ADD_TODO', payload: input });
      setInput('');
    }
  };
  
  const filteredTodos = state.todos.filter(todo => {
    if (state.filter === 'active') return !todo.completed;
    if (state.filter === 'completed') return todo.completed;
    return true;
  });
  
  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        placeholder="Add todo..."
      />
      <button onClick={addTodo}>Add</button>
      
      <div>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'all' })}>
          All
        </button>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'active' })}>
          Active
        </button>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'completed' })}>
          Completed
        </button>
        <button onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}>
          Clear Completed
        </button>
      </div>
      
      <ul>
        {filteredTodos.map(todo => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
            />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.text}
            </span>
            <button onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

// 3. FORM STATE MANAGEMENT
const FormWithReducer = () => {
  const formReducer = (state, action) => {
    switch (action.type) {
      case 'UPDATE_FIELD':
        return {
          ...state,
          values: {
            ...state.values,
            [action.field]: action.value
          }
        };
      
      case 'SET_ERROR':
        return {
          ...state,
          errors: {
            ...state.errors,
            [action.field]: action.error
          }
        };
      
      case 'CLEAR_ERRORS':
        return {
          ...state,
          errors: {}
        };
      
      case 'SET_LOADING':
        return {
          ...state,
          isLoading: action.payload
        };
      
      case 'SUBMIT_SUCCESS':
        return {
          ...state,
          isLoading: false,
          submitSuccess: true
        };
      
      case 'SUBMIT_ERROR':
        return {
          ...state,
          isLoading: false,
          submitError: action.payload
        };
      
      case 'RESET_FORM':
        return initialState;
      
      default:
        return state;
    }
  };
  
  const initialState = {
    values: {
      username: '',
      email: '',
      password: ''
    },
    errors: {},
    isLoading: false,
    submitSuccess: false,
    submitError: null
  };
  
  const [state, dispatch] = useReducer(formReducer, initialState);
  
  const handleChange = (field, value) => {
    dispatch({ type: 'UPDATE_FIELD', field, value });
    // Clear error when user types
    if (state.errors[field]) {
      dispatch({ type: 'SET_ERROR', field, error: null });
    }
  };
  
  const validate = () => {
    let isValid = true;
    
    if (state.values.username.length < 3) {
      dispatch({ type: 'SET_ERROR', field: 'username', error: 'Too short' });
      isValid = false;
    }
    
    if (!state.values.email.includes('@')) {
      dispatch({ type: 'SET_ERROR', field: 'email', error: 'Invalid email' });
      isValid = false;
    }
    
    if (state.values.password.length < 8) {
      dispatch({ type: 'SET_ERROR', field: 'password', error: 'Password too short' });
      isValid = false;
    }
    
    return isValid;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch({ type: 'CLEAR_ERRORS' });
    
    if (!validate()) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await fetch('/api/register', {
        method: 'POST',
        body: JSON.stringify(state.values)
      });
      dispatch({ type: 'SUBMIT_SUCCESS' });
    } catch (error) {
      dispatch({ type: 'SUBMIT_ERROR', payload: error.message });
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          value={state.values.username}
          onChange={(e) => handleChange('username', e.target.value)}
          placeholder="Username"
        />
        {state.errors.username && <span>{state.errors.username}</span>}
      </div>
      
      <div>
        <input
          value={state.values.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="Email"
        />
        {state.errors.email && <span>{state.errors.email}</span>}
      </div>
      
      <div>
        <input
          type="password"
          value={state.values.password}
          onChange={(e) => handleChange('password', e.target.value)}
          placeholder="Password"
        />
        {state.errors.password && <span>{state.errors.password}</span>}
      </div>
      
      <button type="submit" disabled={state.isLoading}>
        {state.isLoading ? 'Submitting...' : 'Submit'}
      </button>
      
      {state.submitSuccess && <p>Form submitted successfully!</p>}
      {state.submitError && <p>Error: {state.submitError}</p>}
    </form>
  );
};

// 4. LAZY INITIALIZATION
const LazyInitReducer = () => {
  const reducer = (state, action) => {
    switch (action.type) {
      case 'INCREMENT':
        return { count: state.count + 1 };
      case 'DECREMENT':
        return { count: state.count - 1 };
      default:
        return state;
    }
  };
  
  // Expensive initialization function
  const init = (initialCount) => {
    console.log('Expensive initialization only runs once');
    // Simulate expensive calculation
    const calculated = initialCount * 2;
    return { count: calculated };
  };
  
  // Third parameter is init function
  const [state, dispatch] = useReducer(reducer, 10, init);
  
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
    </div>
  );
};

// 5. ASYNC ACTIONS WITH useReducer
const AsyncReducerExample = () => {
  const dataReducer = (state, action) => {
    switch (action.type) {
      case 'FETCH_START':
        return {
          ...state,
          loading: true,
          error: null
        };
      
      case 'FETCH_SUCCESS':
        return {
          ...state,
          loading: false,
          data: action.payload,
          error: null
        };
      
      case 'FETCH_ERROR':
        return {
          ...state,
          loading: false,
          error: action.payload
        };
      
      default:
        return state;
    }
  };
  
  const [state, dispatch] = useReducer(dataReducer, {
    data: null,
    loading: false,
    error: null
  });
  
  const fetchData = async () => {
    dispatch({ type: 'FETCH_START' });
    
    try {
      const response = await fetch('https://api.example.com/data');
      const data = await response.json();
      dispatch({ type: 'FETCH_SUCCESS', payload: data });
    } catch (error) {
      dispatch({ type: 'FETCH_ERROR', payload: error.message });
    }
  };
  
  useEffect(() => {
    fetchData();
  }, []);
  
  if (state.loading) return <div>Loading...</div>;
  if (state.error) return <div>Error: {state.error}</div>;
  if (!state.data) return <div>No data</div>;
  
  return <div>Data: {JSON.stringify(state.data)}</div>;
};

// 6. COMBINING useReducer WITH useContext (Global State)
const AppContext = createContext();

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'LOGOUT':
      return { ...state, user: null };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    default:
      return state;
  }
};

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, {
    user: null,
    theme: 'light',
    sidebarOpen: false
  });
  
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

const ComponentUsingGlobalState = () => {
  const { state, dispatch } = useContext(AppContext);
  
  return (
    <div>
      <p>User: {state.user?.name || 'Not logged in'}</p>
      <p>Theme: {state.theme}</p>
      <button onClick={() => dispatch({ type: 'SET_USER', payload: { name: 'John' } })}>
        Login
      </button>
      <button onClick={() => dispatch({ type: 'LOGOUT' })}>
        Logout
      </button>
      <button onClick={() => dispatch({ type: 'SET_THEME', payload: state.theme === 'light' ? 'dark' : 'light' })}>
        Toggle Theme
      </button>
    </div>
  );
};

export {
  JSXExample,
  PropsExample,
  StateExample,
  ControlledComponent,
  UncontrolledComponent,
  CallbackMemoExample,
  UseEffectLifecycle,
  UseReducerExample,
  useLocalStorage,
  useWindowSize,
  // New functional lifecycle exports
  MountingExample,
  UpdatingExample,
  OptimizedUpdatingExample,
  UnmountingExample,
  CompleteLifecycleExample,
  OptimizedCompleteLifecycle,
  useLifecycleLogger,
  usePrevious,
  useDidUpdate,
  useInterval,
  useAsync,
  useForceUpdate,
  useIsMounted,
  ComponentWithLifecycleLogger,
  ComponentWithPreviousValue,
  ComponentWithDidUpdate,
  ComponentWithInterval,
  ComponentWithAsyncData,
  ComponentWithForceUpdate,
  ComponentWithMountCheck,
  AppWithErrorBoundary,
  ErrorFallback,
  // useRef examples
  UseRefDOMAccess,
  UseRefMutableValues,
  ComponentWithPrevious,
  UseRefCallbacks,
  UseRefInstanceVariables,
  ParentUsingForwardedRef,
  UseRefMeasurement,
  // useReducer examples
  SimpleCounterReducer,
  TodoListReducer,
  FormWithReducer,
  LazyInitReducer,
  AsyncReducerExample,
  AppProvider,
  ComponentUsingGlobalState,
  usePreviousValue
};
