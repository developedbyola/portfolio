import RootLayout from './layouts/root';
import { ChakraProvider, createSystem, defaultConfig } from '@chakra-ui/react';

const chakraUISystem = createSystem({ ...defaultConfig }, {});

const App = () => {
  return (
    <ChakraProvider value={chakraUISystem}>
      <RootLayout />
    </ChakraProvider>
  );
};

export default App;
