import Hello from "@/app/components/hello";

export default function Home() {
  console.log("Home component rendered");

  return (
    <>
      <h1>Welcome to Home component</h1>
      <Hello />
    </>
  );
}
