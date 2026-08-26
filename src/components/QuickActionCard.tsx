type Props = {
  title: string;
  description: string;
};

function QuickActionCard({ title, description }: Props) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/[0.07]">
      <h4 className="text-sm font-semibold text-white">{title}</h4>
      <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
    </div>
  );
}

export default QuickActionCard;