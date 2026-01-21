import Button from "./button";

export default function Header() {
  return (
    <header className="w-full bg-transparent z-50">
      <nav className="container mx-auto py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="md:flex items-center w-1/4 hidden ">
          <div className="text-3xl font-bold">Sochil.io</div>
        </div>
        <div className="md:hidden flex justify-between items-center w-full">
          <button className={`md:hidden `}>
            <svg
              className="w-8 h-8 text-foreground opacity-80"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <div>Sochil</div>
        </div>
        <div className="items-center gap-4 w-auto md:w-1/4 justify-end md:flex hidden">
          <a href="mailto:om@sochil.io">
            <Button>Join the waitlist</Button>
          </a>
        </div>
      </nav>
    </header>
  );
}
