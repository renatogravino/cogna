import ActionsUsersButtons from "@/components/shared/actions/actions-usuarios-buttons";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ListAllUsers from "@/lib/data/list-all-users";
import UserInterface from "@/lib/interfaces/user-interface";
import Link from "next/link";

export default async function ListarUsuarios() {
  const users: UserInterface[] = await ListAllUsers();

  return (
    <div className="container px-2 md:px-0 mt-4 mx-auto">
      <div className="flex flex-row justify-between">
        <div className="font-bold text-[2rem] text-center mb-2">
          Lista de usuários
        </div>
        <div>
          <Link
            href="/novousuario"
            className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded"
          >
            Novo
          </Link>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="font-semibold">Email</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user: any) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.email}</TableCell>
              <TableCell className="text-right">
                <ActionsUsersButtons id={user.id!} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
