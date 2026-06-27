import Timer from "./components/Timer";

export default async function Home() {
  const data = await fetch("https://jsonplaceholder.typicode.com/todos/2")
    .then((response) => response.json())
    .then((json) => json);

  console.log(data);
  return (
    <div className="flex min-h-screen flex-col items-center justify-between py-12">
      <Timer />
      <div>
        <h1 className="text-3xl font-bold underline">{data.title}</h1>
      </div>
    </div>
  );
}
