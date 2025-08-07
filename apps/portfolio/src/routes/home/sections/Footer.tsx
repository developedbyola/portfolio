import { Box, Container, HStack, Link, Text } from '@chakra-ui/react';

const links = [
  { id: '1', text: 'Get this template', url: '' },
  { id: '2', text: 'Built using React', url: '' },
  { id: '3', text: 'Work with me', url: '' },
];

export const Footer = () => {
  return (
    <Box my={12}>
      <Container maxWidth={640}>
        <HStack
          gap={0}
          divideX={'1px'}
          flexWrap={'wrap'}
          divideColor={'gray.200'}
          justifyContent={'center'}
        >
          {links.map((link) => {
            return (
              <Link
                px={3}
                rounded={0}
                key={link.id}
                lineHeight={1.5}
                target={'_blank'}
                color={'gray.500'}
                fontFamily={'Geist'}
                textAlign={'center'}
                textDecoration={'none'}
                _hover={{ color: 'gray.900' }}
                fontSize={{ base: 13, md: 16 }}
                transition={'all 300ms ease-in-out'}
              >
                {link.text}
              </Link>
            );
          })}
        </HStack>

        <Box mt={4}>
          <Text
            fontSize={13}
            color={'gray.400'}
            textAlign={'center'}
            fontFamily={'Geist mono'}
          >
            &copy; 2025 by Ola
          </Text>
        </Box>
      </Container>
    </Box>
  );
};
