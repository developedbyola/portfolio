import dayjs from 'dayjs';
import { Map } from 'lucide-react';
import { useTimer } from '../../../hooks/useTimer';
import { Box, Container, Flex, HStack, Icon, Text } from '@chakra-ui/react';

export const Header = () => {
  const { time, zone } = useTimer();

  return (
    <Box py={8}>
      <Container maxWidth={640}>
        <Flex
          alignItems={'center'}
          justifyContent={'space-between'}
        >
          <Text
            fontSize={13}
            color='gray.500'
            fontFamily={'Geist Mono'}
          >
            OLA. {dayjs().format('YYYY')}
          </Text>

          <HStack gap={1}>
            <Icon
              stroke={'white'}
              fill={'gray.500'}
            >
              <Map
                width={18}
                height={18}
                strokeWidth={1.5}
              />
            </Icon>
            <Text
              fontSize={13}
              color='gray.500'
              fontFamily={'Geist Mono'}
            >
              {time} {zone}
            </Text>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
};
