import dayjs from 'dayjs';
import { Map } from 'lucide-react';
import { useTimer } from '../../../hooks/useTimer';
import { Box, Container, Flex, HStack, Icon, Text } from '@chakra-ui/react';

export const Header = () => {
  const timer = useTimer();

  return (
    <Box my={12}>
      <Container maxWidth={640}>
        <Flex
          alignItems={'center'}
          justifyContent={'space-between'}
        >
          <Text
            color='gray.500'
            fontFamily={'Geist Mono'}
            fontSize={{ base: 12, md: 13 }}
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
            <HStack>
              {Object.keys(timer).map((key) => {
                return (
                  <Text
                    key={key}
                    color={'gray.500'}
                    fontFamily={'Geist Mono'}
                    fontSize={{ base: 12, md: 13 }}
                    className={key === 'time' ? 'timer' : undefined}
                  >
                    {timer[key as keyof typeof timer]}
                  </Text>
                );
              })}
            </HStack>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
};
