"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  UploadCloud,
  FileSpreadsheet,
  Download,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface ParsedRow {
  rowNumber: number;
  name: string;
  sku: string;
  category: string;
  price: number | null;
  stock: number | null;
  description: string;
  errors: string[];
}

const REQUIRED_COLUMNS_HINT = "Product Name, SKU, Category, Price, Stock, Description";

function findValue(row: Record<string, unknown>, candidates: string[]): string {
  const keys = Object.keys(row);
  for (const candidate of candidates) {
    const key = keys.find((k) => k.trim().toLowerCase() === candidate);
    if (key !== undefined && row[key] !== undefined && row[key] !== null) {
      return String(row[key]).trim();
    }
  }
  return "";
}

function parseRows(raw: Record<string, unknown>[]): ParsedRow[] {
  return raw.map((row, i) => {
    const name = findValue(row, ["product name", "name", "product"]);
    const sku = findValue(row, ["sku", "product sku"]);
    const category = findValue(row, ["category"]);
    const priceRaw = findValue(row, ["price", "price (৳)", "price(tk)"]);
    const stockRaw = findValue(row, ["stock", "stock quantity", "quantity"]);
    const description = findValue(row, ["description", "desc"]);

    const price = priceRaw === "" ? null : Number(priceRaw);
    const stock = stockRaw === "" ? null : Number(stockRaw);

    const errors: string[] = [];
    if (!name) errors.push("Missing product name");
    if (priceRaw === "" ) errors.push("Missing price");
    else if (Number.isNaN(price)) errors.push("Price must be a number");
    if (stockRaw !== "" && Number.isNaN(stock)) errors.push("Stock must be a number");

    return {
      rowNumber: i + 2,
      name,
      sku,
      category,
      price: Number.isNaN(price as number) ? null : price,
      stock: Number.isNaN(stock as number) ? null : stock,
      description,
      errors,
    };
  });
}

export function BulkUploadProducts() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState<number>(0);
  const [rows, setRows] = useState<ParsedRow[] | null>(null);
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
      const workbook = XLSX.read(buffer, { type: "array" });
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
      { "Product Name": "Glow Serum 30ml", SKU: "GLW-SER-30", Category: "Skincare", Price: 950, Stock: 100, Description: "Vitamin C brightening serum for daily use." },
      { "Product Name": "Herbal Hair Oil 100ml", SKU: "HRB-OIL-100", Category: "Haircare", Price: 480, Stock: 60, Description: "Cold-pressed herbal oil blend for hair fall control." },
    ];
    const sheet = XLSX.utils.json_to_sheet(templateRows);
    sheet["!cols"] = [{ wch: 26 }, { wch: 16 }, { wch: 16 }, { wch: 10 }, { wch: 10 }, { wch: 40 }];
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, "Products");
    XLSX.writeFile(workbook, "product-upload-template.xlsx");
  };

  const handleImport = () => {
    setImporting(true);
    setTimeout(() => {
      setImporting(false);
      setImported(true);
      setTimeout(() => router.push("/products"), 1200);
    }, 900);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4 bg-blue-50/60 border border-blue-100 rounded-xl p-4">
        <div className="text-sm text-slate-600">
          <p className="font-semibold text-slate-800 mb-1">File format</p>
          <p>Upload an .xlsx, .xls, or .csv file with these columns: <span className="font-medium text-slate-700">{REQUIRED_COLUMNS_HINT}</span>.</p>
        </div>
        <button
          type="button"
          onClick={downloadTemplate}
          className="shrink-0 inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold px-3.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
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
          className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-2xl py-14 px-6 cursor-pointer transition-colors ${
            dragActive ? "border-blue-400 bg-blue-50/60" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/60"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <UploadCloud className="w-6 h-6" />
          </div>
          <p className="text-sm font-semibold text-slate-800">Click to browse or drag and drop</p>
          <p className="text-xs text-slate-400">XLSX, XLS, or CSV — up to 5MB</p>
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            className="hidden"
            onChange={onInputChange}
          />
        </div>
      )}

      {fileName && (
        <div className="border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-[#DCFCE7] flex items-center justify-center shrink-0">
                <FileSpreadsheet className="w-5 h-5 text-[#16A34A]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-800 truncate">{fileName}</p>
                <p className="text-xs text-slate-400">{(fileSize / 1024).toFixed(1)} KB</p>
              </div>
            </div>
            <button
              type="button"
              onClick={reset}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {parsing && (
            <div className="flex items-center gap-2 text-sm text-slate-500 mt-4">
              <Loader2 className="w-4 h-4 animate-spin" />
              Reading file...
            </div>
          )}

          {parseError && (
            <div className="flex items-start gap-2 text-sm text-[#B91C1C] bg-[#FEE2E2] rounded-lg p-3 mt-4">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              {parseError}
            </div>
          )}

          {rows && !imported && (
            <>
              <div className="flex items-center gap-4 mt-4 text-sm">
                <span className="flex items-center gap-1.5 text-[#16A34A] font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  {validCount} valid
                </span>
                {errorCount > 0 && (
                  <span className="flex items-center gap-1.5 text-[#B91C1C] font-semibold">
                    <AlertCircle className="w-4 h-4" />
                    {errorCount} with errors
                  </span>
                )}
                <span className="text-slate-400">{rows.length} rows total</span>
              </div>

              <div className="overflow-x-auto mt-3 max-h-72 overflow-y-auto border border-slate-100 rounded-lg">
                <table className="w-full text-xs">
                  <thead className="sticky top-0 bg-slate-50">
                    <tr className="text-left text-slate-400 uppercase tracking-wide">
                      <th className="px-3 py-2 font-semibold">#</th>
                      <th className="px-3 py-2 font-semibold">Product Name</th>
                      <th className="px-3 py-2 font-semibold">SKU</th>
                      <th className="px-3 py-2 font-semibold">Category</th>
                      <th className="px-3 py-2 font-semibold text-right">Price</th>
                      <th className="px-3 py-2 font-semibold text-right">Stock</th>
                      <th className="px-3 py-2 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.rowNumber} className={`border-t border-slate-50 ${r.errors.length > 0 ? "bg-[#FEE2E2]/30" : ""}`}>
                        <td className="px-3 py-2 text-slate-400">{r.rowNumber}</td>
                        <td className="px-3 py-2 text-slate-700 font-medium whitespace-nowrap">{r.name || "—"}</td>
                        <td className="px-3 py-2 text-slate-500 whitespace-nowrap">{r.sku || "—"}</td>
                        <td className="px-3 py-2 text-slate-500 whitespace-nowrap">{r.category || "—"}</td>
                        <td className="px-3 py-2 text-slate-700 text-right whitespace-nowrap">{r.price !== null ? `৳${r.price}` : "—"}</td>
                        <td className="px-3 py-2 text-slate-700 text-right whitespace-nowrap">{r.stock !== null ? r.stock : "—"}</td>
                        <td className="px-3 py-2 whitespace-nowrap">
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

              <div className="flex items-center justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={reset}
                  className="text-sm font-semibold text-slate-600 hover:text-slate-800 cursor-pointer"
                >
                  Choose Different File
                </button>
                <button
                  type="button"
                  onClick={handleImport}
                  disabled={validCount === 0 || importing}
                  className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {importing && <Loader2 className="w-4 h-4 animate-spin" />}
                  {importing ? "Importing..." : `Import ${validCount} Product${validCount === 1 ? "" : "s"}`}
                </button>
              </div>
            </>
          )}

          {imported && (
            <div className="flex items-center gap-2 text-sm font-semibold text-[#15803D] bg-[#DCFCE7] rounded-lg p-3 mt-4">
              <CheckCircle2 className="w-4 h-4" />
              {validCount} products imported successfully. Redirecting to catalog...
            </div>
          )}
        </div>
      )}
    </div>
  );
}
