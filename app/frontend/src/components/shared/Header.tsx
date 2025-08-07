import UserStatus from "@/components/shared/userStatus";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-blue-500 py-2">

      <div className="flex flex-row  px-2  mx-auto container items-center justify-between text-white">
        <div className="text-2xl font-bold">
          Produtos
        </div>
        <div>
          <UserStatus />
        </div>
      </div>
    </header>
  )
}