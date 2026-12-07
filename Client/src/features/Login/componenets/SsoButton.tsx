
interface Props {
  onClick: () => void;
  loading?: boolean;
}

export default function SsoButton({ onClick, loading }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="flex w-full items-center justify-center gap-3 rounded-xl bg-brand px-6 py-4 font-semibold text-white shadow-lg transition hover:bg-brand-dark disabled:opacity-60"
    >
      Continue with Company SSO
    </button>
  );
}