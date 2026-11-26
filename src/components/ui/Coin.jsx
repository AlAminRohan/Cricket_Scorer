export default function Coin({ face = '?', spin = false }) {
  return (
    <div
      className={`grid h-[76px] w-[76px] flex-none place-items-center rounded-full text-3xl font-extrabold text-[#43310c] shadow-pill ${spin ? 'animate-flip' : ''}`}
      style={{ background: 'radial-gradient(circle at 30% 25%, #fff, #f3dca0 55%, #e0b865)' }}
    >
      {face}
    </div>
  );
}
