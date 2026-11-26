import { useRef, useState } from 'react';

export default function useToast() {
  const [state, setState] = useState({ msg: '', show: false });
  const timer = useRef();
  const toast = (msg) => {
    setState({ msg, show: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState((s) => ({ ...s, show: false })), 1800);
  };
  return [state, toast];
}
