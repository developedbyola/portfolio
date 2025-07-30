import dayjs from 'dayjs';
import { Box, Container, Flex, Text } from '@chakra-ui/react';

export const Header = () => {
  return (
    <Box>
      <Container maxWidth={640}>
        <Flex
          height={20}
          alignItems={'center'}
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
            {dayjs().format('HH:mm:ss')}
          </Text>
        </Flex>
      </Container>
    </Box>
  );
};
