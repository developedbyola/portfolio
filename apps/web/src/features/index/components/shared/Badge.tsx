import { HStack } from '@chakra-ui/react';
import { Text } from '../../../../components';

type Props = {
  title: string;
  as?: 'div' | 'button';
  fontSize?: '10' | '12' | '14';
  bgColor?: 'gray.900' | 'gray.100';
};

export const Badge = ({
  title,
  as = 'div',
  bgColor = 'gray.900',
  fontSize = '12',
}: Props) => {
  return (
    <HStack
      py={2}
      px={3.5}
      rounded={6}
      as={as}
      bgColor={bgColor}
      maxWidth={'fit'}
      cursor={as === 'button' ? 'pointer ' : 'auto'}
    >
      <Text
        as={'span'}
        fontWeight={'semibold'}
        fontSize={fontSize as any}
        color={bgColor === 'gray.900' ? 'white' : 'gray.900'}
      >
        {title}
      </Text>
    </HStack>
  );
};
