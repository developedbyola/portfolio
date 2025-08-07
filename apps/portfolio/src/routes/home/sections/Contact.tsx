import { ArrowRight } from 'lucide-react';
import { Box, Container, Heading, HStack, Link, Text } from '@chakra-ui/react';

const contacts = [
  {
    id: '1',
    platform: 'Email',
    info: 'olan..jo08@gmail.com',
    href: 'mailto:olanrewajuoladejo08@gmail.com',
  },
  {
    id: '2',
    platform: 'X',
    info: '@developedbyola',
    href: 'https://x.com/developedbyola',
  },
  {
    id: '3',
    platform: 'Github',
    info: '@developedbyola',
    href: 'https://github.com/developedbyola',
  },
  {
    id: '4',
    info: '@olanrewaju',
    platform: 'Linkedin',
    href: 'https://linkedin.com/olanrewaju-o',
  },
  {
    id: '5',
    platform: 'Whatsapp',
    info: '+2347052208182',
    href: 'https://wa.me/+2347052208182',
  },
];

export const Contact = () => {
  return (
    <Box my={12}>
      <Container maxWidth={640}>
        <Box spaceY={3.5}>
          <Heading
            fontSize={12}
            lineHeight={1}
            color={'gray.400'}
            fontWeight={'400'}
            fontFamily={'Geist mono'}
            textTransform={'uppercase'}
            _selection={{ color: 'gray.900' }}
          >
            Contact
          </Heading>
          <Text
            lineHeight={1.5}
            color={'gray.500'}
            fontFamily={'Geist'}
            _selection={{ color: 'gray.900' }}
          >
            You can contact me using the form or via the links below.
          </Text>
        </Box>
      </Container>

      <Container
        mt={6}
        maxWidth={640}
      >
        <Box>
          {contacts.map((contact) => {
            return (
              <HStack
                px={3}
                py={2}
                gap={3}
                asChild
                rounded={10}
                key={contact.id}
                cursor={'pointer'}
                color={'gray.500'}
                transition={'all 0.3s ease-in-out'}
                _hover={{ backgroundColor: 'gray.100', color: 'gray.900' }}
              >
                <Link
                  target={'_blank'}
                  href={contact.href}
                  textDecoration={'none'}
                >
                  <Text
                    flex={1}
                    fontFamily={'Geist'}
                    fontSize={{ base: 14, md: 16 }}
                  >
                    {contact.platform}
                  </Text>
                  <Text
                    fontFamily={'Geist mono'}
                    fontSize={{ base: 13, md: 14 }}
                  >
                    {contact.info}
                  </Text>
                  <ArrowRight size={18} />
                </Link>
              </HStack>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};
