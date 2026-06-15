import { BarBibleTable, cocktails } from "@/cocktails";

export default function Home() {
  return (
    <div className="">
      <main className=" px-8 py-6">
      <BarBibleTable data={cocktails} />
      </main>
    </div>
  );
}
