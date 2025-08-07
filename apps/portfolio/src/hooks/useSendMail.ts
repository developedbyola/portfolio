import React from 'react';
import { config } from '@/configs';
import emailjs from '@emailjs/browser';

type State<T extends any> = {
  data: T | null;
  pending: boolean;
  error: null | Error;
};

type MutateProps = {
  from: string;
  name: string;
  subject: string;
  message: string;
};

type UseSendMailProps = {
  onError: (error?: Error) => void;
  onSuccess: <T extends any>(data?: T) => void;
};

export const useSendMail = (props?: UseSendMailProps) => {
  const { onSuccess, onError } = props || {};
  const [state, setState] = React.useState<State<any>>({
    pending: false,
    error: null,
    data: null,
  });

  const mutate = async (props: MutateProps) => {
    setState({
      data: null,
      error: null,
      pending: true,
    });
    try {
      const result = await emailjs.send(
        config.EMAILJS_SERVICE_ID,
        config.EMAILJS_TEMPLATE_ID,
        {
          name: props.name,
          sender: props.from,
          message: props.message,
          subject: props.subject,
        }
      );

      setState({
        data: result,
        pending: false,
        error: null,
      });
      return result;
    } catch (err) {
      console.log(err);
      setState({
        data: null,
        pending: false,
        error: err as Error,
      });
    }
  };

  React.useEffect(() => {
    if (state.error) {
      onError?.(state.error);
    }
    if (state.data) {
      onSuccess?.(state.data);
    }
  }, [state]);

  return { ...state, mutate };
};
