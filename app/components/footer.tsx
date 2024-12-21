export default function Footer() {
  return (
    <footer className="container mx-auto pb-12 pt-16">
      <div className="border-t border-white/10 pt-4 md:flex md:items-center md:justify-between">
        <div className="mt-8 flex items-center gap-4 text-xs font-medium leading-5 text-zinc-400 max-md:flex-col md:order-1 md:mt-0 justify-between w-full">
          <div className="order-2 md:order-1">
            <p className="">
              © 2024 <strong>Sochil Creations Private Limited</strong>.
            </p>
          </div>
          <div className="order-1 flex gap-4 md:order-2">
            <a
              className="transition-colors duration-200 hover:text-zinc-300"
              href="https://sochil.io/api/files/privacy-policy.html"
            >
              Privacy Policy
            </a>
            <a
              className="transition-colors duration-200 hover:text-zinc-300"
              href="https://sochil.io/api/files/terms.html"
            >
              Terms of Use
            </a>
          </div>
        </div>
      </div>
      <div className="mt-4 w-full text-xs leading-5 text-zinc-500 max-md:text-center md:max-w-[60%]">
        <p>
          All rights reserved. Innovating and creating impactful solutions with
          passion and precision.
        </p>
      </div>
    </footer>
  );
}
