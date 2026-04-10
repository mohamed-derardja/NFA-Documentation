import Sidebar from '@/components/Sidebar';
import DocumentationContent from '@/components/DocumentationContent';
import LiveDemo from '@/components/LiveDemo';

export default function Home() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="ml-72 flex-1 p-12 lg:p-20 max-w-5xl mx-auto">
        <DocumentationContent />
        <LiveDemo />
      </main>
    </div>
  );
}
