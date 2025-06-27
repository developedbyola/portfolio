import { Badge } from './shared/Badge';
import { Box, VStack } from '@chakra-ui/react';
import { Text } from '@/components';

const ContactSection = () => {
  return (
    <Box
      mt={64}
      pb={'24rem'}
      id='contact_section'
    >
      <VStack
        mx={'auto'}
        maxWidth={'52rem'}
      >
        <Badge
          fontSize='14'
          title='Contact'
        />
        <Text
          mt={2}
          as='h2'
          fontSize='48'
          lineHeight='sm'
          textAlign={'center'}
          fontWeight={'bold'}
          css={{
            letterSpacing: '-0.75px',
          }}
        >
          Get in touch
        </Text>
        <Text
          mt={4}
          fontSize={'20'}
          color={'gray.600'}
          textAlign={'center'}
          css={{
            letterSpacing: '-0.5px',
          }}
        >
          Open to chats! Just send me a direct message with your question on
          Twitter, and I’ll reply as soon as I’m able.
        </Text>
      </VStack>
    </Box>
  );
};

export default ContactSection;
