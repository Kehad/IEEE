import { Link } from "react-router-dom";
import { InnerPage } from "../components/InnerPage";

export function NotFoundPage() {
  return (
    <InnerPage title="Page Not Found">
      <p>The page you requested could not be found.</p>
      <Link
        className="inline-flex min-h-[42px] items-center justify-center rounded-[3px] bg-[#00629b] px-[18px] py-[10px] text-[14px] font-bold text-white"
        to="/"
      >
        Return Home
      </Link>
    </InnerPage>
  );
}
