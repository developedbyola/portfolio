import { Text as ChakraText } from '@chakra-ui/react';
import React from 'react';
import { Typography } from '../constants';

type TypographyType = typeof Typography;

type TypographyProps = {
  [K in keyof TypographyType]?: keyof TypographyType[K];
};

type TextRef = React.ComponentRef<typeof ChakraText>;
type TextProps = Omit<
  React.ComponentProps<typeof ChakraText>,
  keyof TypographyProps
> &
  TypographyProps;

export const Text = React.forwardRef<TextRef, TextProps>((props, ref) => {
  const {
    fontSize = '16',
    lineHeight = 'base',
    color = 'gray.900',
    ...restProps
  } = props;

  return (
    <ChakraText
      ref={ref}
      color={color}
      fontSize={Typography.fontSize[fontSize]}
      lineHeight={Typography.lineHeight[lineHeight]}
      {...restProps}
    />
  );
});
