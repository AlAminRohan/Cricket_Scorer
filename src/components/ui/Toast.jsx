export default function Toast({ msg, show }) {
  return (
    <div
      role="status"
      className={`glass pointer-events-none fixed bottom-6 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap !rounded-full !px-5 !py-3 transition-all duration-300 ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
    >
      {msg}
    </div>
  );
}
