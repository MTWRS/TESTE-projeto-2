import reactLogo from "@/assets/react.svg";

export default function DemoComponent() {
  return (
    <div className="w-full flex p-4 bg-green-600">
      <div className="flex items-center gap-4">
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img
            src={reactLogo}
            className="size-16 animate-react"
            alt="React logo"
          />
        </a>
        <a
          href="https://example.com/link1"
          target="_blank"
          rel="noreferrer"
          className="text-white hover:underline"
        >
          Link 1
        </a>
        <a
          href="https://example.com/link2"
          target="_blank"
          rel="noreferrer"
          className="text-white hover:underline"
        >
          Link 2
        </a>

        <a
          href="https://example.com/link3"
          target="_blank"
          rel="noreferrer"
          className="text-white hover:underline"
        >
          Link 3
        </a>
        <a
          href="https://example.com/link4"
          target="_blank"
          rel="noreferrer"
          className="text-white hover:underline"
        >
          Link 4
        </a>
      </div>
    </div>
  );
}
