"use client";

import { useCallback, useRef, useState } from "react";
import {
  UploadCloud,
  FileSpreadsheet,
  Download,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface ParsedOfferRow {
  rowNumber: number;
  name: string;
  discountType: string;
  discountValue: string;
  startDate: string;
  endDate: string;
  description: string;
  errors: string[];
}

const REQUIRED_COLUMNS_HINT = "Offer Name, Discount Type, Discount Value, Start Date, End Date, Description";

function findValue(row: Record<string, unknown>, candidates: string[]): string {
  const keys = Object.keys(row);
  for (const candidate of candidates) {
    const key = keys.find((k) => k.trim().toLowerCase() === candidate);
    if (key !== undefined && row[key] !== undefined && row[key] !== null && row[key] !== "") {
      const val = row[key];
      if (val instanceof Date) {
        return val.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
      }
      return String(val).trim();
    }
  }
  return "";
}

function parseRows(raw: Record<string, unknown>[]): ParsedOfferRow[] {
  return raw.map((row, i) => {
    const name = findValue(row, ["offer name", "name", "offer"]);
    const discountType = findValue(row, ["discount type", "type"]);
    const discountValue = findValue(row, ["discount value", "discount", "value"]);
    const startDate = findValue(row, ["start date", "valid from", "from"]);
    const endDate = findValue(row, ["end date", "valid to", "to"]);
    const description = findValue(row, ["description", "desc"]);

    const errors: string[] = [];
    if (!name) errors.push("Missing offer name");
    if (!discountValue) errors.push("Missing discount value");
    if (!startDate) errors.push("Missing start date");
    if (!endDate) errors.push("Missing end date");

    return { rowNumber: i + 2, name, discountType, discountValue, startDate, endDate, description, errors };
  });
}

export function BulkUploadOffers() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState<number>(0);
  const [rows, setRows] = useState<ParsedOfferRow[] | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const [parsing, setParsing] = useState(false);
  const [importing, setImporting] = useState(false);
  const [imported, setImported] = useState(false);

  const validCount = rows?.filter((r) => r.errors.length === 0).length ?? 0;
  const errorCount = (rows?.length ?? 0) - validCount;

  const reset = () => {
    setFileName(null);
    setFileSize(0);
    setRows(null);
    setParseError(null);
    setImported(false);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleFile = useCallback(async (file: File) => {
    setParsing(true);
    setParseError(null);
    setRows(null);
    setImported(false);
    setFileName(file.name);
    setFileSize(file.size);

    try {
      const XLSX = await import("xlsx");
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: "array", cellDates: true });
      const firstSheetName = workbook.SheetNames[0];
      if (!firstSheetName) throw new Error("No sheets found in this file.");
      const sheet = workbook.Sheets[firstSheetName];
      const raw = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "" });
      if (raw.length === 0) throw new Error("This sheet doesn't contain any data rows.");
      setRows(parseRows(raw));
    } catch (err) {
      setParseError(err instanceof Error ? err.message : "Couldn't read this file. Please check the format and try again.");
    } finally {
      setParsing(false);
    }
  }, []);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const downloadTemplate = async () => {
    const XLSX = await import("xlsx");
    const templateRows = [
      { "Offer Name": "Shampoo 10% OFF", "Discount Type": "Percentage Off", "Discount Value": "10%", "Start Date": "10 May 2026", "End Date": "20 May 2026", Description: "On all shampoo products." },
      { "Offer Name": "Face Wash Buy 1 Get 1", "Discount Type": "Buy X Get Y", "Discount Value": "Buy 1 Get 1", "Start Date": "08 May 2026", "End Date": "18 May 2026", Description: "Buy any 1 face wash get 1 free." },
    ];
    const sheet = XLSX.utils.json_to_sheet(templateRows);
    sheet["!cols"] = [{ wch: 26 }, { wch: 18 }, { wch: 16 }, { wch: 14 }, { wch: 14 }, { wch: 40 }];
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, "Offers");
    XLSX.writeFile(workbook, "offer-upload-template.xlsx");
  };

  const handleImport = () => {
    setImporting(true);
    setTimeout(() => {
      setImporting(false);
      setImported(true);
      setTimeout(() => reset(), 2500);
    }, 900);
  };

  return (
    <div className="space-y-4">
      <div className="bg-purple-50/60 border border-purple-100 rounded-xl p-3.5">
        <p className="text-xs font-semibold text-slate-800 mb-1">File format</p>
        <p className="text-xs text-slate-600 mb-2.5">
          Upload .xlsx, .xls, or .csv with: <span className="font-medium text-slate-700">{REQUIRED_COLUMNS_HINT}</span>
        </p>
        <button
          type="button"
          onClick={downloadTemplate}
          className="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Download Template
        </button>
      </div>

      {!fileName && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-2xl py-10 px-4 cursor-pointer transition-colors ${
            dragActive ? "border-purple-400 bg-purple-50/60" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/60"
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center">
            <UploadCloud className="w-5 h-5" />
          </div>
          <p className="text-xs font-semibold text-slate-800 text-center">Click to browse or drag and drop</p>
          <p className="text-[11px] text-slate-400">XLSX, XLS, or CSV — up to 5MB</p>
          <input ref={inputRef} type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={onInputChange} />
        </div>
      )}

      {fileName && (
        <div className="border border-slate-200 rounded-xl p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#F3E8FF] flex items-center justify-center shrink-0">
                <FileSpreadsheet className="w-4 h-4 text-[#7C3AED]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-800 truncate">{fileName}</p>
                <p className="text-[11px] text-slate-400">{(fileSize / 1024).toFixed(1)} KB</p>
              </div>
            </div>
            <button
              type="button"
              onClick={reset}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {parsing && (
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-3">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Reading file...
            </div>
          )}

          {parseError && (
            <div className="flex items-start gap-2 text-xs text-[#B91C1C] bg-[#FEE2E2] rounded-lg p-2.5 mt-3">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              {parseError}
            </div>
          )}

          {rows && !imported && (
            <>
              <div className="flex items-center gap-3 mt-3 text-xs flex-wrap">
                <span className="flex items-center gap-1 text-[#16A34A] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {validCount} valid
                </span>
                {errorCount > 0 && (
                  <span className="flex items-center gap-1 text-[#B91C1C] font-semibold">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errorCount} with errors
                  </span>
                )}
              </div>

              <div className="overflow-x-auto mt-2.5 max-h-56 overflow-y-auto border border-slate-100 rounded-lg">
                <table className="w-full text-[11px]">
                  <thead className="sticky top-0 bg-slate-50">
                    <tr className="text-left text-slate-400 uppercase tracking-wide">
                      <th className="px-2.5 py-1.5 font-semibold">#</th>
                      <th className="px-2.5 py-1.5 font-semibold">Offer Name</th>
                      <th className="px-2.5 py-1.5 font-semibold">Discount</th>
                      <th className="px-2.5 py-1.5 font-semibold">Period</th>
                      <th className="px-2.5 py-1.5 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.rowNumber} className={`border-t border-slate-50 ${r.errors.length > 0 ? "bg-[#FEE2E2]/30" : ""}`}>
                        <td className="px-2.5 py-1.5 text-slate-400">{r.rowNumber}</td>
                        <td className="px-2.5 py-1.5 text-slate-700 font-medium whitespace-nowrap">{r.name || "—"}</td>
                        <td className="px-2.5 py-1.5 text-slate-600 whitespace-nowrap">{r.discountValue || "—"}</td>
                        <td className="px-2.5 py-1.5 text-slate-500 whitespace-nowrap">
                          {r.startDate || "—"} – {r.endDate || "—"}
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap">
                          {r.errors.length === 0 ? (
                            <span className="text-[#15803D] font-semibold">Valid</span>
                          ) : (
                            <span className="text-[#B91C1C]" title={r.errors.join(", ")}>
                              {r.errors[0]}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button type="button" onClick={reset} className="text-xs font-semibold text-slate-600 hover:text-slate-800 cursor-pointer">
                  Choose Different File
                </button>
                <button
                  type="button"
                  onClick={handleImport}
                  disabled={validCount === 0 || importing}
                  className="inline-flex items-center gap-1.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-lg shadow-purple-500/25 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {importing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {importing ? "Importing..." : `Import ${validCount} Offer${validCount === 1 ? "" : "s"}`}
                </button>
              </div>
            </>
          )}

          {imported && (
            <div className="flex items-center gap-2 text-xs font-semibold text-[#15803D] bg-[#DCFCE7] rounded-lg p-2.5 mt-3">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {validCount} offers imported successfully!
            </div>
          )}
        </div>
      )}
    </div>
  );
}
