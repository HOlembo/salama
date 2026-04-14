import BananaChat from '@/components/BananaChat';

export default function DealPage({ params }: { params: { id: string } }) {
  return (
    <div className="bg-gray-200 min-h-screen">
      <BananaChat dealId={params.id} />
    </div>
  );
}
