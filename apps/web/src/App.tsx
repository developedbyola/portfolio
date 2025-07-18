import {
  createSystem,
  ChakraProvider,
  defaultConfig,
  defineConfig,
} from '@chakra-ui/react';
import BaseLayout from './layouts/base';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const chakraConfig = defineConfig({
  ...defaultConfig,
});
const chakraSystem = createSystem(chakraConfig);

const App = () => {
  useGSAP(() => {
    const elements = document.querySelectorAll('.text');

    gsap.fromTo(
      elements,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.3, stagger: 0.1, delay: 0.1 }
    );
  }, []);

  return (
    <ChakraProvider value={chakraSystem}>
      <BaseLayout />
    </ChakraProvider>
  );
};

export default App;
