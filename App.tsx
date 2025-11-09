import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Navigation from './src/navigation/index'; // Your navigation container
import { store, persistor } from './src/store';

export default function App() {
  const [isReady, setIsReady] = React.useState(false);

  React.useEffect(() => {
    const prepare = async () => {
      try {
        // Artificially delay for a smoother startup experience
        await new Promise(resolve => setTimeout(resolve, 3000));
      } finally {
        setIsReady(true);
      }
    };

    prepare();
  }, []);

  if (!isReady) {
    return null;
  }

  return (
    <Provider store={store}>
      <PersistGate 
        persistor={persistor} 
        loading={null}
        onBeforeLift={() => {
          // Ensure persistence is complete before rendering
          return new Promise(resolve => setTimeout(resolve, 0));
        }}
      >
        <SafeAreaProvider>
          <Navigation />
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}
