import {
  Box,
  Text,
  Button,
  Center,
  HStack,
  Heading,
  Container,
} from '@chakra-ui/react';
import gsap from 'gsap';
import React from 'react';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { Alert, Field } from '@/components';
import { useSendMail } from '@/hooks/useSendMail';
import { zodResolver } from '@hookform/resolvers/zod';
import { emailSchema, type EmailSchema } from '../schemas';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { FormProvider, useForm, useFormContext } from 'react-hook-form';

gsap.registerPlugin(SplitText);

const fieldConfigs = [
  {
    id: '1',
    index: 1,
    name: 'name',
    type: 'textfield',
    placeholder: 'Your full name',
  },
  {
    id: '2',
    index: 2,
    name: 'email',
    type: 'email',
    placeholder: 'Your email address',
  },
  {
    id: '3',
    index: 3,
    name: 'message',
    type: 'textarea',
    placeholder: 'Your message',
  },
] as const;

type Context = {
  currentIndex: number;
  isLastEmailConfig: boolean;
  isFirstEmailConfig: boolean;
  onNextIndex: () => void;
  onPreviousIndex: () => void;
  setCurrentIndex: (idx: number) => void;
};

const useConfig = (): Context => {
  const [currentIndex, setCurrentIndex] = React.useState(1);

  const isFirstEmailConfig = currentIndex === 1;
  const isLastEmailConfig = currentIndex === fieldConfigs.length;

  const onNextIndex = () => {
    if (isLastEmailConfig) {
      return;
    }
    setCurrentIndex((prevIndex) => prevIndex + 1);
  };

  const onPreviousIndex = () => {
    if (isFirstEmailConfig) {
      return;
    }
    setCurrentIndex((prevIndex) => prevIndex - 1);
  };

  return {
    onNextIndex,
    currentIndex,
    onPreviousIndex,
    setCurrentIndex,
    isLastEmailConfig,
    isFirstEmailConfig,
  };
};

const EmailContext = React.createContext<Context | null>(null);
const use = () => {
  const context = React.useContext(EmailContext);
  if (!context) {
    throw new Error(
      'use must be called within the EmailContext.Provider component.'
    );
  }
  return context;
};

const EmailHeader = () => {
  return (
    <Box>
      <Heading
        fontSize={12}
        color='gray.400'
        fontWeight='400'
        textAlign='center'
        fontFamily='Geist mono'
        textTransform='uppercase'
      >
        Email
      </Heading>
      <Text
        mt={2}
        color='gray.500'
        textAlign='center'
        fontFamily='Geist'
      >
        You can contact me using the form
      </Text>
    </Box>
  );
};

const EmailFields = () => {
  const { currentIndex } = use();
  const form = useFormContext<EmailSchema>();

  useGSAP(() => {
    const fields = document.querySelectorAll('.email-field');

    fields.forEach((field) => {
      const fieldId = Number(field.id);
      const depth = currentIndex - fieldId;
      const isActive = fieldId <= currentIndex;

      const offsetY = depth * -7;
      const scale = 1 - depth * 0.075;

      const fieldContent = field.querySelector('div')!;

      gsap.to(field, {
        duration: 0.5,
        ease: 'back.out(1.7)',
        opacity: isActive ? 1 : 0,
        scale: isActive ? scale : 1,
        top: isActive ? `${offsetY}px` : 16,
        pointerEvents: isActive ? 'auto' : 'none',
        onStart: () => {
          (field as any).style.display = 'flex';
        },
      });

      gsap.to(fieldContent, {
        duration: 0.5,
        ease: 'back.out(1.7)',
        boxShadow:
          isActive && currentIndex > 1
            ? '0px 0px 6px 1px rgba(0,0,0,0.05)'
            : 'none',
      });
    });
  }, [currentIndex]);

  return (
    <Box
      minHeight={10}
      position={'relative'}
    >
      {fieldConfigs.map((field) => (
        <Field.Root
          top={0}
          opacity={0}
          key={field.id}
          width={'full'}
          display={'none'}
          name={field.name}
          id={`${field.id}`}
          position={'absolute'}
          control={form.control}
          className={'email-field'}
        >
          <Field.Content>
            <Field.Stack>
              <Field.TextField
                autoCorrect={'off'}
                autoComplete={'off'}
                autoCapitalize={'off'}
                placeholder={field.placeholder}
              />
            </Field.Stack>
          </Field.Content>
        </Field.Root>
      ))}
    </Box>
  );
};

const EmailNavigation = () => {
  const form = useFormContext<EmailSchema>();
  const { isLastEmailConfig, isFirstEmailConfig, onPreviousIndex } = use();

  const checkIconRef = React.useRef<SVGSVGElement>(null!);
  const arrowIconRef = React.useRef<SVGSVGElement>(null!);
  const btnTextRef = React.useRef<HTMLParagraphElement>(null!);
  const previousButtonRef = React.useRef<HTMLButtonElement>(null!);

  const nextText = isLastEmailConfig ? 'Done' : 'Next';

  useGSAP(() => {
    if (nextText === 'Done') {
      const split = new SplitText(btnTextRef.current, { type: 'chars' });
      gsap.fromTo(
        split.chars,
        { yPercent: 40, opacity: 0 },
        {
          opacity: 1,
          delay: 0.2,
          yPercent: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: 'back.out(1.7)',
        }
      );
    }
  }, [nextText]);

  useGSAP(() => {
    gsap.to(checkIconRef.current, {
      x: isLastEmailConfig ? 0 : -8,
      opacity: isLastEmailConfig ? 1 : 0,
      width: isLastEmailConfig ? 'auto' : 0,
      duration: 0.5,
      ease: 'power2.out',
    });

    gsap.to(arrowIconRef.current, {
      duration: 0.5,
      ease: 'power2.out',
      x: isLastEmailConfig ? 8 : 0,
      opacity: isLastEmailConfig ? 0 : 1,
      width: isLastEmailConfig ? 0 : 'auto',
    });
  }, [isLastEmailConfig]);

  useGSAP(() => {
    gsap.to(previousButtonRef.current, {
      delay: 0.1,
      duration: 0.3,
      ease: 'back.in',
      y: isFirstEmailConfig ? 8 : 0,
      opacity: isFirstEmailConfig ? 0 : 1,
    });
  }, [isFirstEmailConfig]);

  return (
    <HStack mt={4}>
      <Button
        height={9}
        minWidth={12}
        ref={previousButtonRef}
        rounded='full'
        px={3}
        ring='1px'
        ringColor='gray.200'
        color='gray.900'
        backgroundColor='white'
        fontSize={14}
        fontFamily='Geist'
        display='inline-flex'
        alignItems='center'
        justifyContent='center'
        transition='all 300ms ease'
        cursor='pointer'
        onClick={() => onPreviousIndex()}
        opacity={0}
      >
        <ArrowLeft size={18} />
      </Button>
      <Box flex={1} />
      <Button
        px={3}
        gap={1}
        height={9}
        fontSize={14}
        type={'submit'}
        color={'white'}
        rounded={'full'}
        fontFamily={'Geist'}
        alignItems={'center'}
        display={'inline-flex'}
        justifyContent={'center'}
        backgroundColor={'gray.900'}
        transition={'all 300ms ease'}
        _hover={{ backgroundColor: 'gray.700' }}
        disabled={
          (isLastEmailConfig && !form.formState.isValid) ||
          form.formState.isSubmitting
        }
      >
        <Check
          size={18}
          ref={checkIconRef}
          style={{ opacity: 0, width: 0 }}
        />
        <Text
          as={'span'}
          ref={btnTextRef}
        >
          {nextText}
        </Text>
        <ArrowRight
          size={18}
          ref={arrowIconRef}
        />
      </Button>
    </HStack>
  );
};

export const Email = () => {
  const alert = Alert.use();
  const context = useConfig();
  const form = useForm({
    mode: 'all',
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
    resolver: zodResolver(emailSchema),
  });

  const { mutate } = useSendMail({
    onError: (error) => {
      alert.open({
        title: 'Error',
        variant: 'destructive',
        actions: [{ label: 'OK' }],
        message: error?.message || 'An error occurred',
      });
    },
    onSuccess: (_) => {
      form.reset();
      context.setCurrentIndex(1);
      alert.open({
        variant: 'success',
        title: 'Message sent',
        message:
          'Your message has been sent successfully. We typically respond within 24 hours. Keep an eye out.',
        actions: [{ label: 'OK' }],
      });
    },
  });

  const handleSubmit = (e?: any) => {
    e?.preventDefault();
    if (context.isLastEmailConfig) {
      form.handleSubmit(async (data) => {
        await mutate({
          name: data.name,
          from: data.email,
          message: data.message,
          subject: `New message from ${data.name}`,
        });
      })(e);
      return;
    }
    context.onNextIndex();
  };

  return (
    <EmailContext.Provider value={context}>
      <FormProvider {...form}>
        <form onSubmit={handleSubmit}>
          <Box my={12}>
            <Container maxWidth={640}>
              <Center
                px={4}
                gap={0}
                rounded={24}
                minHeight={300}
                flexDirection={'column'}
                backgroundColor={'gray.100'}
              >
                <EmailHeader />

                <Box
                  mt={10}
                  spaceY={4}
                  width={'full'}
                  maxWidth={320}
                >
                  <EmailFields />

                  <EmailNavigation />
                </Box>
              </Center>
            </Container>
          </Box>
        </form>
      </FormProvider>
    </EmailContext.Provider>
  );
};
