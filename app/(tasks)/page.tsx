import Link from "next/link";
import TaskList from "./components/list";

const Tasks = () => {
  return (
    <section className="mt-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Tasks</h1>
        <Link href="/create" className="rounded-xl bg-blue-500 px-4 py-2 text-white hover:brightness-95">Create</Link>
      </div>
      <TaskList />
    </section>
  );
}

export default Tasks;