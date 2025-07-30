import RootLayout from './layouts/root';
import { ChakraProvider } from '@chakra-ui/react';

const App = () => {
  return (
    <ChakraProvider>
      <RootLayout />
    </ChakraProvider>
  );
};

export default App;
