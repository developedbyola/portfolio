import dayjs from 'dayjs';
import { useTimer } from '../../../hooks/useTimer';
import { Box, Container, Flex, Text } from '@chakra-ui/react';

export const Header = () => {
  const { time, zone } = useTimer();

  return (
    <Box>
      <Container maxWidth={640}>
        <Flex
          height={20}
          alignItems={'center'}
          justifyContent={'space-between'}
        >
          <Text
            fontSize={13}
            color='gray.600'
            fontFamily={'Geist Mono'}
          >
            OLA. {dayjs().format('YYYY')}
          </Text>
          <Text
            fontSize={13}
            color='gray.600'
            fontFamily={'Geist Mono'}
          >
            {time} {zone}
          </Text>
        </Flex>
      </Container>
    </Box>
  );
};
