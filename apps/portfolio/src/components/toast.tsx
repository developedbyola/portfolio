import gsap from 'gsap';
import React from 'react';
import { useGSAP } from '@gsap/react';
import { Bomb, Check, Sparkles } from 'lucide-react';
import { Button, Center, HStack, Portal, Text } from '@chakra-ui/react';

type ToastAction = {
  label: string;
  onClick?: () => void;
};

type ToastConfig = {
  message: string;
  actions?: ToastAction[];
  variant?: 'success' | 'destructive' | 'info';
  duration?: number; // in ms
};

type ToastContextType = {
  open: (config: ToastConfig) => void;
  close: () => void;
};

const ToastContext = React.createContext<ToastContextType | null>(null);

const useToast = () => {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
};

const useToastState = (): [
  ToastConfig | null,
  (c: ToastConfig | null) => void,
] => {
  const [toast, setToast] = React.useState<ToastConfig | null>(null);
  return [toast, setToast];
};

const ToastProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [toast, setToast] = useToastState();
  const timeoutRef = React.useRef<NodeJS.Timeout>(null!);

  const open = (config: ToastConfig) => {
    setToast(config);
    if (config.duration !== 0) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setToast(null);
      }, config.duration ?? 4000);
    }
  };

  const close = () => {
    clearTimeout(timeoutRef.current);
    setToast(null);
  };

  return (
    <ToastContext.Provider value={{ open, close }}>
      {children}
      <ToastRenderer
        toast={toast}
        close={close}
      />
    </ToastContext.Provider>
  );
};

const ToastRenderer: React.FC<{
  toast: ToastConfig | null;
  close: () => void;
}> = ({ toast, close }) => {
  const toastRef = React.useRef<HTMLDivElement>(null!);

  useGSAP(() => {
    gsap.to(toastRef.current, {
      y: toast ? 0 : 50,
      ease: 'back.out(1.7)',
      opacity: toast ? 1 : 0,
      duration: toast ? 0.5 : 0.2,
      onStart: () => {
        toastRef.current.style.display = 'flex';
      },
    });
  }, [toast]);

  const VariantIcon = {
    success: <Check size={18} />,
    info: <Sparkles size={18} />,
    destructive: <Bomb size={18} />,
  };

  const variantColors = {
    info: 'blue.500',
    success: 'green.500',
    destructive: 'red.500',
  };

  const Icon = VariantIcon[toast?.variant || 'success'];
  const COLOR = variantColors[toast?.variant || 'success'];

  return (
    <Portal>
      <HStack
        mx={4}
        py={2}
        gap={0}
        px={2.5}
        left={0}
        right={0}
        bottom={4}
        zIndex={9999}
        shadow={'lg'}
        width={'fit'}
        ref={toastRef}
        maxWidth={360}
        minWidth={240}
        rounded={'full'}
        display={'none'}
        position={'fixed'}
        backgroundColor={'white'}
      >
        <Center
          height={6}
          width={6}
          color={'white'}
          rounded={'full'}
          backgroundColor={COLOR}
        >
          {Icon}
        </Center>
        <Text
          px={2}
          flex={1}
          fontSize={14}
          color={'gray.900'}
          fontFamily={'Geist'}
          fontWeight={'medium'}
        >
          {toast?.message}
        </Text>
        {toast?.actions && (
          <HStack
            mt={3}
            justifyContent='flex-end'
          >
            {toast?.actions.map((action, i) => (
              <Button
                key={i}
                size='sm'
                colorScheme='gray'
                rounded='full'
                onClick={() => {
                  action.onClick?.();
                  close();
                }}
              >
                {action.label}
              </Button>
            ))}
          </HStack>
        )}
      </HStack>
    </Portal>
  );
};

export const Toast = {
  Provider: ToastProvider,
  use: useToast,
};
