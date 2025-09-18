export default function RentalDetailPage({ params }: { params: { id: string } }) {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Rental #{params.id}</h1>
      <p>Description: Spacious 2-bedroom apartment with parking and Wi-Fi.</p>
      <p className="mt-2">Price: KES 20,000 / month</p>
      <button className="bg-green-600 text-white px-4 py-2 mt-4 rounded">
        Contact Owner
      </button>
    </main>
  );
}
