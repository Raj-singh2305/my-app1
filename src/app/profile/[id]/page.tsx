export default async function UserProfile({ params }: any) {
  const { id } = await params;
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p className="text-4xl">Profile Page </p>
      <span className="p-2 rounded-lg text-black font-bold text-2xl bg-orange-500">
        {id}
      </span>
    </div>
  );
}
