import {
  Box,
  Button,
  Center,
  Heading,
  HStack,
  Portal,
  Text,
} from '@chakra-ui/react';
import React from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

type AlertConfigAction = {
  label: string;
  onClick?: () => void;
};

type AlertConfig = {
  title: string;
  message: string;
  actions?: AlertConfigAction[];
  variant?: 'success' | 'destructive' | 'info';
};

type Context = {
  visible: boolean;
  close: (id?: string) => void;
  open: (config: AlertConfig) => void;
};

type UseConfigProps = {
  defaultOpen?: boolean;
};

const useConfig = (
  props?: UseConfigProps
): Context & { config: AlertConfig } => {
  const { defaultOpen = false } = props || {};

  const [visible, setVisible] = React.useState(defaultOpen);
  const [config, setConfig] = React.useState<AlertConfig>({
    actions: [{ label: 'OK' }],
    title: 'Give it a title',
    message: 'What is your message?',
    variant: 'success',
  });

  const open = (config: AlertConfig) => {
    setVisible(true);
    setConfig(config);
  };

  const close = () => {
    setVisible(false);
  };

  return {
    open,
    close,
    config,
    visible,
  };
};

const AlertContext = React.createContext<Context | null>(null);

const use = () => {
  const context = React.useContext(AlertContext);
  if (!context) {
    throw new Error('use context hook require the AlertProvider component.');
  }
  return context;
};

type ProviderProps = React.PropsWithChildren;
const Provider = ({ children }: ProviderProps) => {
  const { config, ...context } = useConfig({ defaultOpen: false });

  React.useEffect(() => {
    const body = document.body;
    if (context.visible) {
      body.style.overflow = 'hidden';
    } else {
      body.style.overflow = '';
    }
  }, [context.visible]);

  return (
    <AlertContext.Provider value={context}>
      {children}
      <Component config={config} />
    </AlertContext.Provider>
  );
};

type ComponentProps = { config: AlertConfig };
const Component = ({ config }: ComponentProps) => {
  const { close, visible } = use();

  const contentRef = React.useRef<HTMLDivElement>(null!);
  const overlayRef = React.useRef<HTMLDivElement>(null!);

  useGSAP(() => {
    if (visible) {
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.inOut',
        onStart: () => {
          overlayRef.current.style.display = 'block';
        },
      });
      gsap.to(contentRef.current, {
        top: 20,
        opacity: 1,
        delay: 0.2,
        duration: 0.5,
        ease: 'back.inOut',
        onStart: () => {
          contentRef.current.style.display = 'flex';
        },
      });
    } else {
      gsap.to(overlayRef.current, {
        opacity: 0,
        delay: 0.2,
        duration: 0.3,
        ease: 'power2.inOut',
        onComplete: () => {
          overlayRef.current.style.display = 'none';
        },
      });
      gsap.to(contentRef.current, {
        top: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.inOut',
        onComplete: () => {
          contentRef.current.style.display = 'none';
        },
      });
    }
  }, [visible]);

  return (
    <Portal container={{ current: document.body }}>
      <Box
        top={0}
        left={0}
        zIndex={98}
        width={'100vw'}
        display={'none'}
        ref={overlayRef}
        height={'100dvh'}
        position={'fixed'}
        backdropFilter={'blur(2px)'}
        backgroundColor={'rgba(0, 0, 0, 0.25)'}
      />
      <Center
        px={4}
        top={0}
        left={0}
        zIndex={999}
        width={'100vw'}
        display={'none'}
        ref={contentRef}
        height={'100dvh'}
        position={'fixed'}
        alignItems={'flex-start'}
      >
        <Box
          py={4}
          px={5}
          rounded={24}
          width={'full'}
          maxWidth={400}
          backgroundColor={'white'}
        >
          <Box
            spaceY={0.5}
            width={'full'}
            textAlign={'center'}
          >
            <Heading
              fontSize={18}
              lineHeight={1.4}
              fontFamily={'Geist mono'}
            >
              {config.title}
            </Heading>
            <Text
              fontSize={16}
              lineHeight={1.5}
              color={'gray.500'}
              fontFamily={'Geist'}
            >
              {config.message}
            </Text>
          </Box>
          <HStack
            mt={4}
            justifyContent={'center'}
          >
            {config.actions?.map((action, index) => {
              return (
                <Button
                  px={5}
                  unstyled
                  height={10}
                  color={'white'}
                  rounded={'full'}
                  cursor={'pointer'}
                  key={String(index)}
                  fontFamily={'Geist mono'}
                  backgroundColor={'gray.900'}
                  transition={'all 300ms ease-in-out'}
                  _hover={{ backgroundColor: 'gray.800' }}
                  onClick={() => {
                    action.onClick?.();
                    close();
                  }}
                >
                  {action.label}
                </Button>
              );
            })}
          </HStack>
        </Box>
      </Center>
    </Portal>
  );
};

export const Alert = {
  use,
  Provider,
};
