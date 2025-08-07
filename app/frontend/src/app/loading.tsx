export default function Loading() {
  return (
    <div className="flex justify-center bg-gray-300 items-center flex-row gap-3 h-screen">
      <div>
        <img src="/loading.gif" alt="Loading" className="w-[2em]" />
      </div>
      <div>
        <h1 className="text-2xl font-bold">Carregando...</h1>
      </div>
    </div>
  );
}
