import type { ReactNode } from "react";

export function InnerPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main>
      <section className="bg-[linear-gradient(100deg,#002b49_0%,#00629b_100%)] text-white">
        <div className="mx-auto flex min-h-[170px] w-[calc(100%-28px)] max-w-[1120px] flex-col justify-center sm:min-h-[210px]">
          <p className="mb-2 text-[13px] font-extrabold uppercase text-sky-300">
            IEEE OAU Student Branch
          </p>
          <h1 className="m-0 text-[34px] font-bold leading-[1.1] text-white sm:text-[46px]">
            {title}
          </h1>
        </div>
      </section>
      <section className="min-h-[480px] bg-white py-12 sm:py-[72px]">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1120px] sm:w-[calc(100%-32px)]">
          {children}
        </div>
      </section>
    </main>
  );
}
