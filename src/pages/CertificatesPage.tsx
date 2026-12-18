import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { InnerPage } from "../components/InnerPage";

const CERTIFICATES_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRSkFM3udbBn_Er1nvehoCfa48ar-TofaO5YQWQCwIYvFTHpEqUimtWp09DwNoTBFUQORua5l1CilGz/pub?output=csv";

type CertificateRecord = {
  id: string;
  name: string;
  email: string;
  event: string;
  date: string;
  pdfUrl: string | null;
  thumbnailUrl: string | null;
};

type SearchState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "not-found" }
  | { status: "found"; records: CertificateRecord[] }
  | { status: "error" };

function parseCsv(csv: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let index = 0; index < csv.length; index += 1) {
    const character = csv[index];

    if (inQuotes) {
      if (character === '"' && csv[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        inQuotes = false;
      } else {
        field += character;
      }
    } else if (character === '"' && field.length === 0) {
      inQuotes = true;
    } else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n" || character === "\r") {
      row.push(field);
      if (row.some((value) => value.trim() !== "")) {
        rows.push(row);
      }
      row = [];
      field = "";
      if (character === "\r" && csv[index + 1] === "\n") {
        index += 1;
      }
    } else {
      field += character;
    }
  }

  if (inQuotes) {
    throw new Error("The certificate register contains an unterminated CSV field.");
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function safeHttpsUrl(value: string | undefined): string | null {
  if (!value?.trim()) {
    return null;
  }

  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function parseCertificates(csv: string): CertificateRecord[] {
  const [headerRow, ...dataRows] = parseCsv(csv);
  if (!headerRow) {
    throw new Error("The certificate register is empty.");
  }

  const headers = headerRow.map((header) =>
    header.trim().replace(/^\uFEFF/, "").toLowerCase(),
  );
  const columns = {
    id: headers.indexOf("id"),
    name: headers.indexOf("name"),
    email: headers.indexOf("email"),
    event: headers.indexOf("event"),
    date: headers.indexOf("date"),
    pdfUrl: headers.indexOf("pdf_url"),
    thumbnailUrl: headers.indexOf("thumbnail_url"),
  };

  if (Object.values(columns).slice(0, 5).some((index) => index < 0)) {
    throw new Error("The certificate register is missing required columns.");
  }

  return dataRows.map((row) => {
    const id = row[columns.id]?.trim();
    const name = row[columns.name]?.trim();
    const email = row[columns.email]?.trim();
    const event = row[columns.event]?.trim();
    const date = row[columns.date]?.trim();

    if (!id || !name || !email || !event || !date) {
      throw new Error("The certificate register contains an incomplete record.");
    }

    return {
      id,
      name,
      email,
      event,
      date,
      pdfUrl: safeHttpsUrl(row[columns.pdfUrl]),
      thumbnailUrl: safeHttpsUrl(row[columns.thumbnailUrl]),
    };
  });
}

export function CertificatesPage() {
  const [search, setSearch] = useState("");
  const [searchState, setSearchState] = useState<SearchState>({
    status: "idle",
  });

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = search.trim().toLowerCase();
    if (!query || searchState.status === "loading") {
      return;
    }

    setSearchState({ status: "loading" });

    try {
      const response = await fetch(CERTIFICATES_CSV_URL);
      if (!response.ok) {
        throw new Error(`Certificate register request failed: ${response.status}`);
      }

      const records = parseCertificates(await response.text());
      const matches = records.filter(
        (record) =>
          record.email.toLowerCase() === query ||
          record.id.toLowerCase() === query,
      );

      setSearchState(
        matches.length > 0
          ? { status: "found", records: matches }
          : { status: "not-found" },
      );
    } catch (error) {
      console.error("Certificate verification failed.", error);
      setSearchState({ status: "error" });
    }
  };

  return (
    <InnerPage title="Certificate Verification">
      <div className="max-w-[760px] border-t-4 border-[#00a0d2] bg-[#f3f7f9] p-5 sm:p-[30px]">
        <h2 className="mb-2 text-[26px] font-bold text-[#002b49] sm:text-[30px]">
          Verify Your Workshop &amp; Event Certificates
        </h2>
        <p className="leading-[1.65] text-[#526975]">
          Enter your email address or certificate ID to find your verified
          credential, open it, or share it on LinkedIn.
        </p>
        <form className="mt-7" onSubmit={submit}>
          <label
            className="mb-2 block font-bold text-[#002b49]"
            htmlFor="certificate-search"
          >
            Search by Email Address or Certificate ID
          </label>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-0">
            <input
              className="h-12 min-w-0 flex-1 border border-[#b5c5ce] bg-white px-3 text-[#263943] outline-none focus:border-[#00629b] focus:ring-2 focus:ring-[#00629b]/15"
              id="certificate-search"
              name="search"
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder="Email or certificate ID"
              required
              type="search"
              value={search}
            />
            <button
              className="h-12 rounded-[3px] bg-[#00629b] px-[18px] font-extrabold text-white transition-colors hover:bg-[#004d79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00629b] disabled:cursor-wait disabled:opacity-70 sm:rounded-l-none"
              disabled={searchState.status === "loading"}
              type="submit"
            >
              {searchState.status === "loading"
                ? "Searching..."
                : "Verify Certificate"}
            </button>
          </div>
        </form>

        <p className="mt-4 text-sm leading-[1.6] text-[#526975]">
          This search checks the publicly published certificate register. Enter
          the email address or ID associated with a record.
        </p>

        {searchState.status === "loading" && (
          <p className="mt-6 font-semibold text-[#002b49]" role="status">
            Checking the certificate register...
          </p>
        )}
        {searchState.status === "not-found" && (
          <p
            className="mt-6 border-l-4 border-amber-500 bg-amber-50 px-4 py-3 text-amber-950"
            role="status"
          >
            No certificate matched that email address or certificate ID. Check
            your entry and try again.
          </p>
        )}
        {searchState.status === "error" && (
          <p
            className="mt-6 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-red-900"
            role="alert"
          >
            The certificate register could not be reached or contains invalid
            data. Please try again later.
          </p>
        )}
        {searchState.status === "found" && (
          <div className="mt-6 space-y-4" aria-live="polite">
            <h3 className="text-lg font-bold text-[#002b49]">
              {searchState.records.length === 1
                ? "Certificate found"
                : `${searchState.records.length} certificates found`}
            </h3>
            {searchState.records.map((record) => (
              <article
                className="flex flex-col gap-4 border border-[#dbe5ea] bg-white p-4 sm:flex-row sm:items-center"
                key={record.id}
              >
                {record.thumbnailUrl && (
                  <img
                    alt={`${record.name}'s certificate preview`}
                    className="h-24 w-full object-cover sm:w-36"
                    loading="lazy"
                    src={record.thumbnailUrl}
                  />
                )}
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-[#002b49]">{record.name}</h4>
                  <p className="mt-1 text-sm text-[#526975]">{record.event}</p>
                  <p className="mt-1 text-sm text-[#526975]">
                    Certificate ID: {record.id} · {record.date}
                  </p>
                </div>
                {record.pdfUrl ? (
                  <div className="flex flex-col gap-2 sm:items-stretch">
                    <a
                      className="inline-flex min-h-11 items-center justify-center rounded-[3px] bg-[#00629b] px-4 py-2 text-sm font-bold text-white hover:bg-[#004d79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00629b]"
                      href={record.pdfUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      View certificate
                    </a>
                    <a
                      className="inline-flex min-h-11 items-center justify-center border border-[#00629b] px-4 py-2 text-sm font-bold text-[#00629b] hover:bg-[#eaf4f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00629b]"
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(record.pdfUrl)}`}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Share on LinkedIn
                    </a>
                  </div>
                ) : (
                  <p className="text-sm text-[#526975]">
                    Certificate file not available yet.{" "}
                    <Link
                      className="font-bold text-[#00629b] underline underline-offset-2"
                      to="/contact"
                    >
                      Contact the branch
                    </Link>
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </InnerPage>
  );
}
