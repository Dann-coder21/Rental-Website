"use client";

import { useMemo, useRef, useState } from "react";
import {
  HomeModernIcon,
  PhotoIcon,
  CurrencyDollarIcon,
  MapPinIcon,
  TagIcon,
  HashtagIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

type Amenity = { id: string; name: string };

const DEFAULT_AMENITIES: Amenity[] = [
  { id: "parking", name: "Parking" },
  { id: "wifi", name: "Wi-Fi" },
  { id: "laundry", name: "Laundry" },
  { id: "security", name: "24/7 Security" },
  { id: "furnished", name: "Furnished" },
];

export default function OwnerDashboard() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState<string>("");
  const [location, setLocation] = useState("");
  const [beds, setBeds] = useState<number | "">("");
  const [baths, setBaths] = useState<number | "">("");
  const [description, setDescription] = useState("");
  const [amenities, setAmenities] = useState<string[]>(["wifi"]);
  const [images, setImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const priceKES = useMemo(() => Number(price || 0), [price]);

  const toggleAmenity = (id: string) =>
    setAmenities((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );

  function onFilesSelected(files: FileList | null) {
    if (!files || !files.length) return;
    const readers = Array.from(files)
      .slice(0, 5)
      .map(
        (f) =>
          new Promise<string>((resolve) => {
            const r = new FileReader();
            r.onload = () => resolve(String(r.result));
            r.readAsDataURL(f);
          })
      );
    Promise.all(readers).then((data) =>
      setImages((prev) => [...prev, ...data].slice(0, 5))
    );
  }

function onDrop(e: React.DragEvent<HTMLDivElement>) {
  e.preventDefault();
  setDragActive(false);
  onFilesSelected(e.dataTransfer.files);
}

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    
    setTimeout(() => {
      setSubmitting(false);
      alert("Rental saved (demo) ✅");
    }, 700);
  }

  return (
    <main className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <span className="inline-grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-sm">
            <HomeModernIcon className="w-5 h-5" />
          </span>
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">List Your Property</h1>
            <p className="text-slate-600">Add and preview your rental in a few steps.</p>
          </div>
        </div>

        {/* Quick stats (placeholder) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-slate-600">
          <Stat label="Active Listings" value="3" />
          <Stat label="Avg. Monthly Views" value="1,248" />
          <Stat label="Leads This Month" value="18" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Form Card */}
        <section className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-medium mb-1 text-neutral-900">Create a New Rental</h2>

          <p className="text-sm text-slate-500 mb-6">
            Provide the essentials—great photos and a clear description help tenants decide faster.
          </p>

          <form onSubmit={onSubmit} className="space-y-5">
            {/* Section: Basics */}
            <SectionTitle>Basics</SectionTitle>
            {/* Title */}
            <Field label="Title" hint="e.g., Modern 2BR Apartment in Kilimani">
              <div className="relative">
                <HashtagIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  type="text"
                  placeholder="Listing title"
                  className="pl-9 w-full border border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg px-3 py-2.5 text-sm text-neutral-900 placeholder-slate-400"
                />
              </div>
            </Field>

            {/* Price & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Price (KES)" hint="Monthly rent">
                <div className="relative">
                  <CurrencyDollarIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                  <input
                    required
                    inputMode="numeric"
                    value={price}
                    onChange={(e) => {
                      const v = e.target.value.replace(/[^\d]/g, "");
                      setPrice(v);
                    }}
                    placeholder="e.g., 85000"
                    className="pl-9 w-full border border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg px-3 py-2.5 text-sm text-neutral-900 placeholder-slate-400"
                  />
                  <p className="mt-1.5 text-xs text-slate-500">{priceKES ? `≈ KES ${priceKES.toLocaleString()}/mo` : "Enter monthly rent"}</p>
                </div>
              </Field>
              <Field label="Location" hint="Area or neighborhood">
                <div className="relative">
                  <MapPinIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                  <input
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    type="text"
                    placeholder="Kilimani, Nairobi"
                    className="pl-9 w-full border border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg px-3 py-2.5 text-sm text-neutral-900 placeholder-slate-400"
                  />
                </div>
              </Field>
            </div>

            {/* Section: Details */}
            <SectionTitle>Details</SectionTitle>

            {/* Beds/Baths */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Field label="Beds">
                <input
                  inputMode="numeric"
                  value={beds}
                  onChange={(e) =>
                    setBeds(e.target.value === "" ? "" : Number(e.target.value))
                  }
                  type="number"
                  min={0}
                  placeholder="2"
                  className="w-full border border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg px-3 py-2.5 text-sm text-neutral-900 placeholder-slate-400"
                />
              </Field>
              <Field label="Baths">
                <input
                  inputMode="numeric"
                  value={baths}
                  onChange={(e) =>
                    setBaths(e.target.value === "" ? "" : Number(e.target.value))
                  }
                  type="number"
                  min={0}
                  placeholder="1"
                  className="w-full border border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg px-3 py-2.5 text-sm text-neutral-900 placeholder-slate-400"
                />
              </Field>
              <Field label="Category">
                <select className="w-full border border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg px-3 py-2.5 text-sm text-neutral-900">
                  <option>Apartment</option>
                  <option>House</option>
                  <option>Studio</option>
                  <option>Commercial</option>
                </select>
              </Field>
              <Field label="Tag (optional)">
                <div className="relative">
                  <TagIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                  <input
                    type="text"
                    placeholder="Newly Renovated"
                    className="pl-9 w-full border border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg px-3 py-2.5 text-sm text-neutral-900 placeholder-slate-400"
                  />
                </div>
              </Field>
            </div>

            {/* Description */}
            <Field label="Description" hint="Key features, nearby amenities, lease terms">
              <textarea
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                placeholder="Bright, airy 2BR with balcony and city views. Walking distance to Yaya Centre..."
                className="w-full border border-slate-300 focus:border-teal-500 focus:ring-teal-500 rounded-lg px-3 py-2.5 text-sm text-neutral-900 placeholder-slate-400 resize-none"
              />
            </Field>

            {/* Section: Amenities */}
            <SectionTitle>Amenities</SectionTitle>

            {/* Amenities */}
            <div>
              <Label>Included Amenities</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {DEFAULT_AMENITIES.map((a) => {
                  const active = amenities.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => toggleAmenity(a.id)}
                      className={[
                        "px-3 py-1.5 rounded-full text-sm border transition-all",
                        active
                          ? "border-teal-600 bg-teal-50 text-teal-700 shadow-sm"
                          : "border-slate-300 hover:border-teal-300 text-slate-600 hover:text-teal-700",
                      ].join(" ")}
                      aria-pressed={active}
                    >
                      {a.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Images */}
            <div>
              <Label>Photos</Label>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={onDrop}
                className={`mt-2 rounded-xl p-6 grid place-items-center text-center transition-all border-2 border-dashed ${dragActive ? "border-teal-500 bg-teal-50/60" : "border-slate-300 hover:border-teal-400"}`}
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="inline-grid place-items-center w-12 h-12 rounded-full bg-slate-100 text-slate-500">
                    <PhotoIcon className="w-6 h-6" />
                  </span>
                  <p className="text-sm text-neutral-900">
                    Drag & drop photos here, or{" "}
                    <button
                      type="button"
                      className="text-teal-700 font-medium underline underline-offset-4"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      browse
                    </button>
                  </p>
                  <p className="text-xs text-slate-500">Up to 5 images (JPG/PNG)</p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => onFilesSelected(e.target.files)}
                />
              </div>

              {/* Thumbs */}
              {images.length > 0 && (
                <ul className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {images.map((src, i) => (
                    <li key={i} className="relative group">
                      <img
                        src={src}
                        alt={`Upload ${i + 1}`}
                        className="h-28 w-full object-cover rounded-lg border border-slate-200"
                      />
                      <button
                        type="button"
                        className="absolute top-1 right-1 bg-white/90 backdrop-blur px-2 py-1 text-xs rounded-md border border-slate-200 shadow-sm opacity-0 group-hover:opacity-100 transition"
                        onClick={() =>
                          setImages((prev) => prev.filter((_, idx) => idx !== i))
                        }
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Submit */}
            <div className="pt-2 flex items-center gap-3">
              <button
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 text-sm font-semibold shadow-sm disabled:opacity-60"
              >
                <CheckCircleIcon className="w-5 h-5" />
                {submitting ? "Saving..." : "Add Rental"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTitle("");
                  setPrice("");
                  setLocation("");
                  setBeds("");
                  setBaths("");
                  setDescription("");
                  setAmenities(["wifi"]);
                  setImages([]);
                }}
                className="text-slate-600 hover:text-slate-800 text-sm"
              >
                Reset
              </button>
            </div>
          </form>
        </section>

        {/* Live Preview Card */}
        <aside className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sticky top-6">
          <h3 className="text-lg font-medium mb-4 text-black">Live Preview</h3>
          <div className="rounded-xl overflow-hidden border border-slate-200">
            <div className="relative aspect-[16/9] bg-slate-100">
              {images[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt="Preview"
                  src={images[0]}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center text-slate-400">
                  <PhotoIcon className="w-10 h-10" />
                </div>
              )}
              <div className="absolute left-3 top-3 bg-white/90 backdrop-blur px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 shadow">
                {beds || 0} bd · {baths || 0} ba
              </div>
              <div className="absolute right-3 top-3 bg-emerald-500 text-white px-2.5 py-1.5 rounded-lg text-xs font-semibold shadow">
                {priceKES ? `KES ${priceKES.toLocaleString()}` : "KES —"}
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-semibold line-clamp-1 text-black">
                {title || "Listing title"}
              </h4>
              <p className="text-sm text-slate-500 flex items-center gap-1 mt-0.5">
                <MapPinIcon className="w-4 h-4" />
                <span className="line-clamp-1">
                  {location || "Neighborhood, City"}
                </span>
              </p>
              <p className="text-sm text-slate-600 mt-3 line-clamp-3">
                {description || "Your description will appear here…"}
              </p>
              {amenities.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {amenities.slice(0, 5).map((a) => {
                    const name = DEFAULT_AMENITIES.find((x) => x.id === a)?.name || a;
                    return (
                      <li
                        key={a}
                        className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full border border-slate-200"
                      >
                        {name}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}


function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-xs uppercase tracking-wider text-slate-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label>{label}</Label>
      {hint && <p className="text-xs text-slate-500 mt-0.5">{hint}</p>}
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-sm font-medium text-slate-800">{children}</label>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="pt-2">
      <div className="h-px bg-slate-200 my-5" />
      <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">{children}</h3>
    </div>
  );
}
