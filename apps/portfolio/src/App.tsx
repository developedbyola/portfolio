import { config } from './configs';
import emailjs from '@emailjs/browser';
import RootLayout from './layouts/root';
import { Alert, Toast } from '@/components';
import { ChakraProvider, createSystem, defaultConfig } from '@chakra-ui/react';

const chakraUISystem = createSystem({ ...defaultConfig }, {});

emailjs.init({
  blockHeadless: true,
  publicKey: config.EMAILJS_PUBLIC_KEY,
  limitRate: { id: `${Date.now()}`, throttle: 10000 },
});

const App = () => {
  return (
    <ChakraProvider value={chakraUISystem}>
      <Toast.Provider>
        <Alert.Provider>
          <RootLayout />
        </Alert.Provider>
      </Toast.Provider>
    </ChakraProvider>
  );
};

export default App;
