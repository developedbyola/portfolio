import React from 'react';
import { useController } from 'react-hook-form';
import { Box, Text, Input, HStack } from '@chakra-ui/react';

type Context = ReturnType<typeof useController>;

type UseContextConfigParams = {
  name: string;
  control: any;
};

const useContextConfig = (params?: UseContextConfigParams) => {
  const { name = '', control } = params || {};

  const controller = useController({ name, control });
  return controller;
};

const FieldContext = React.createContext<Context | null>(null);
const useContext = () => {
  const context = React.useContext(FieldContext);
  if (!context) {
    throw new Error('useContext must be used with FieldContext.Provider');
  }
  return context;
};

type ProviderRef = React.ComponentRef<typeof Box>;
type ProviderProps = Omit<
  React.ComponentProps<typeof Box>,
  keyof React.ComponentProps<typeof FieldContext.Provider>
> &
  React.ComponentProps<typeof FieldContext.Provider>;
const Provider = React.forwardRef<ProviderRef, ProviderProps>((props, ref) => {
  const { value, spaceY = 1, ...restProps } = props;

  return (
    <FieldContext.Provider value={value}>
      <Box
        ref={ref}
        spaceY={spaceY}
        {...restProps}
      />
    </FieldContext.Provider>
  );
});

type RootRef = React.ComponentRef<typeof Box>;
type RootProps = Omit<
  React.ComponentProps<typeof Box>,
  keyof UseContextConfigParams
> &
  UseContextConfigParams;
const Root = React.forwardRef<RootRef, RootProps>((props, ref) => {
  const { name, control, ...restProps } = props;

  const value = useContextConfig({ name, control });

  return (
    <Provider
      ref={ref}
      value={value}
      {...restProps}
    />
  );
});

type ContentRef = React.ComponentRef<typeof Box>;
type ContentProps = React.ComponentProps<typeof Box>;
const Content = React.forwardRef<ContentRef, ContentProps>((props, ref) => {
  const {
    height = 10,
    rounded = 12,
    width = 'full',
    overflow = 'clip',
    border = '1px solid',
    borderColor = 'gray.200',
    backgroundColor = 'white',
    ...restProps
  } = props;

  useContext();

  return (
    <Box
      ref={ref}
      width={width}
      border={border}
      height={height}
      rounded={rounded}
      overflow={overflow}
      borderColor={borderColor}
      backgroundColor={backgroundColor}
      {...restProps}
    />
  );
});

type StackRef = React.ComponentRef<typeof HStack>;
type StackProps = React.ComponentProps<typeof HStack>;
const Stack = React.forwardRef<StackRef, StackProps>((props, ref) => {
  const { height = 'full', ...restProps } = props;

  useContext();

  return (
    <HStack
      ref={ref}
      height={height}
      {...restProps}
    />
  );
});

type LabelRef = React.ComponentRef<typeof Text>;
type LabelProps = React.ComponentProps<typeof Text>;
const Label = React.forwardRef<LabelRef, LabelProps>((props, ref) => {
  const { fontFamily = 'Geist', ...restProps } = props;

  useContext();

  return (
    <Text
      ref={ref}
      fontFamily={fontFamily}
      {...restProps}
    />
  );
});

type TextFieldRef = React.ComponentRef<typeof Input>;
type TextFieldProps = React.ComponentProps<typeof Input>;
const TextField = React.forwardRef<TextFieldRef, TextFieldProps>(
  (props, ref) => {
    const {
      px = 3,
      flex = 1,
      width = 'full',
      height = 'full',
      outline = 'none',
      color = 'gray.900',
      fontFamily = 'Geist',
      backgroundColor = 'transparent',
      ...restProps
    } = props;

    const { field } = useContext();

    return (
      <Input
        px={px}
        unstyled
        ref={ref}
        flex={flex}
        width={width}
        color={color}
        height={height}
        name={field.name}
        outline={outline}
        value={field.value}
        onBlur={field.onBlur}
        fontFamily={fontFamily}
        onChange={field.onChange}
        backgroundColor={backgroundColor}
        {...restProps}
      />
    );
  }
);

type FeedbackRef = React.ComponentRef<typeof Text>;
type FeedbackProps = React.ComponentProps<typeof Text>;
const Feedback = React.forwardRef<FeedbackRef, FeedbackProps>((props, ref) => {
  const {
    fontSize = 13,
    color = 'red.500',
    fontFamily = 'Geist',
    ...restProps
  } = props;

  const { fieldState } = useContext();
  const error = fieldState.error;

  if (!error) return null;

  return (
    <Text
      ref={ref}
      color={color}
      fontSize={fontSize}
      fontFamily={fontFamily}
      {...restProps}
    >
      {error.message}
    </Text>
  );
});

type HelperRef = React.ComponentRef<typeof Text>;
type HelperProps = React.ComponentProps<typeof Text>;
const Helper = React.forwardRef<HelperRef, HelperProps>((props, ref) => {
  const { fontFamily = 'Geist', fontSize = 13, ...restProps } = props;

  const { fieldState } = useContext();
  const error = fieldState.error;

  if (error) return null;

  return (
    <Text
      ref={ref}
      fontSize={fontSize}
      fontFamily={fontFamily}
      {...restProps}
    />
  );
});

export const Field = {
  Root,
  Label,
  Stack,
  Helper,
  Content,
  Provider,
  Feedback,
  TextField,
  useContext,
  useContextConfig,
};
