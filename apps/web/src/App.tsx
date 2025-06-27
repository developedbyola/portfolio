import {
  createSystem,
  ChakraProvider,
  defaultConfig,
  defineConfig,
} from '@chakra-ui/react';
import BaseLayout from './layouts/base';

const chakraConfig = defineConfig({
  ...defaultConfig,
});
const chakraSystem = createSystem(chakraConfig);

const App = () => {
  return (
    <ChakraProvider value={chakraSystem}>
      <BaseLayout />
    </ChakraProvider>
  );
};

export default App;
