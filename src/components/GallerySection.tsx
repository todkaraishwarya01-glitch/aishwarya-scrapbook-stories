import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { BookOpen, Plus, Trash2, Upload, X } from "lucide-react";
import {
  DEFAULT_GALLERY_PHOTOS,
  DEFAULT_WRITINGS,
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryPhoto,
  type WritingEntry,
} from "@/data/portfolio";

const PHOTOS_KEY = "aishwarya_gallery_photos_v2";
const WRITINGS_KEY = "aishwarya_gallery_writings_v3";

export function GallerySection() {
  const [activeCat, setActiveCat] = useState<GalleryCategory | "all">("all");
  const [photos, setPhotos] = useState<GalleryPhoto[]>(DEFAULT_GALLERY_PHOTOS);
  const [writings, setWritings] = useState<WritingEntry[]>(DEFAULT_WRITINGS);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const [showAddPhoto, setShowAddPhoto] = useState(false);
  const [showAddWriting, setShowAddWriting] = useState(false);

  // Photo form state
  const [photoCategory, setPhotoCategory] = useState<Exclude<GalleryCategory, "writing">>("trekking");
  const [photoSrc, setPhotoSrc] = useState("");
  const [photoCaption, setPhotoCaption] = useState("");
  const [photoNote, setPhotoNote] = useState("");
  const [photoError, setPhotoError] = useState("");

  // Writing form state
  const [writingKind, setWritingKind] = useState<"Original Writing" | "Favourite Book">("Original Writing");
  const [writingTitle, setWritingTitle] = useState("");
  const [writingExcerpt, setWritingExcerpt] = useState("");
  const [writingNote, setWritingNote] = useState("");

  useEffect(() => {
    try {
      const savedPhotos = localStorage.getItem(PHOTOS_KEY);
      if (savedPhotos !== null) setPhotos(JSON.parse(savedPhotos) as GalleryPhoto[]);
      const savedWritings = localStorage.getItem(WRITINGS_KEY);
      if (savedWritings !== null) setWritings(JSON.parse(savedWritings) as WritingEntry[]);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const persistPhotos = (next: GalleryPhoto[]) => {
    setPhotos(next);
    try {
      localStorage.setItem(PHOTOS_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  const persistWritings = (next: WritingEntry[]) => {
    setWritings(next);
    try {
      localStorage.setItem(WRITINGS_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError("Please select an image file.");
      return;
    }
    setPhotoError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setPhotoSrc(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAddPhoto = (e: FormEvent) => {
    e.preventDefault();
    if (!photoSrc.trim() || !photoCaption.trim()) {
      setPhotoError("Please upload a photo (or paste an image URL) and add a caption.");
      return;
    }
    const item: GalleryPhoto = {
      id: `photo-${Date.now()}`,
      category: photoCategory,
      src: photoSrc.trim(),
      caption: photoCaption.trim(),
      ...(photoNote.trim() ? { note: photoNote.trim() } : {}),
      custom: true,
    };
    persistPhotos([item, ...photos]);
    setPhotoSrc("");
    setPhotoCaption("");
    setPhotoNote("");
    setPhotoError("");
    setShowAddPhoto(false);
  };

  const handleAddWriting = (e: FormEvent) => {
    e.preventDefault();
    if (!writingTitle.trim() || !writingExcerpt.trim()) return;
    const entry: WritingEntry = {
      id: `writing-${Date.now()}`,
      kind: writingKind,
      title: writingTitle.trim(),
      excerpt: writingExcerpt.trim(),
      ...(writingNote.trim() ? { note: writingNote.trim() } : {}),
      custom: true,
    };
    persistWritings([entry, ...writings]);
    setWritingTitle("");
    setWritingExcerpt("");
    setWritingNote("");
    setShowAddWriting(false);
  };

  const visiblePhotos =
    activeCat === "all"
      ? photos
      : activeCat === "writing"
        ? []
        : photos.filter((p) => p.category === activeCat);

  const showWritings = activeCat === "all" || activeCat === "writing";

  return (
    <section id="gallery" className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Personal Photo Gallery &amp; Journal
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
              MY WORLD<span className="text-primary">.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (activeCat !== "all" && activeCat !== "writing") setPhotoCategory(activeCat);
                setShowAddPhoto((v) => !v);
                setShowAddWriting(false);
              }}
              className="inline-flex items-center gap-1.5 bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-ink"
            >
              <Plus className="h-4 w-4" /> Add Photo / Art
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAddWriting((v) => !v);
                setShowAddPhoto(false);
              }}
              className="inline-flex items-center gap-1.5 border-2 border-foreground px-4 py-2 text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:bg-ink hover:text-ink-foreground"
            >
              <BookOpen className="h-4 w-4" /> Add Writing
            </button>
          </div>
        </div>

        {/* Category tabs */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-foreground/15 pb-4">
          <button
            type="button"
            onClick={() => setActiveCat("all")}
            className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
              activeCat === "all"
                ? "bg-ink text-ink-foreground"
                : "bg-secondary text-foreground hover:bg-primary/15"
            }`}
          >
            All
          </button>
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                activeCat === cat.id
                  ? "bg-ink text-ink-foreground"
                  : "bg-secondary text-foreground hover:bg-primary/15"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Add Photo / Artwork inline drawer */}
        {showAddPhoto && (
          <form onSubmit={handleAddPhoto} className="mb-8 border-2 border-primary bg-background p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-xl font-extrabold text-foreground">
                Add a Photograph or Sketch
              </h3>
              <button type="button" onClick={() => setShowAddPhoto(false)} aria-label="Close form">
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-foreground">
                Category
                <select
                  value={photoCategory}
                  onChange={(e) => setPhotoCategory(e.target.value as Exclude<GalleryCategory, "writing">)}
                  className="mt-1 w-full border border-foreground/25 bg-paper px-3 py-2 text-sm"
                >
                  <option value="trekking">Trekking &amp; Travel</option>
                  <option value="school">School Days</option>
                  <option value="judo">Judo</option>
                  <option value="sketches">Sketches &amp; Art</option>
                </select>
              </label>
              <label className="block text-sm font-medium text-foreground">
                Upload Image
                <span className="mt-1 flex cursor-pointer items-center gap-2 border border-dashed border-foreground/35 bg-paper px-3 py-2 text-sm text-muted-foreground hover:border-primary">
                  <Upload className="h-4 w-4 text-primary" />
                  {photoSrc ? "Image selected ✓" : "Choose photo from device"}
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </span>
              </label>
              <label className="block text-sm font-medium text-foreground sm:col-span-2">
                Caption *
                <input
                  type="text"
                  value={photoCaption}
                  onChange={(e) => setPhotoCaption(e.target.value)}
                  placeholder="Describe the memory, trek, event, or sketch..."
                  className="mt-1 w-full border border-foreground/25 bg-paper px-3 py-2 text-sm"
                  required
                />
              </label>
              <label className="block text-sm font-medium text-foreground">
                Short Note / Location (optional)
                <input
                  type="text"
                  value={photoNote}
                  onChange={(e) => setPhotoNote(e.target.value)}
                  placeholder="e.g. Rajmachi Trek, Pencil on A4"
                  className="mt-1 w-full border border-foreground/25 bg-paper px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-sm font-medium text-foreground">
                Or Image URL (optional)
                <input
                  type="url"
                  value={photoSrc.startsWith("data:") ? "" : photoSrc}
                  onChange={(e) => setPhotoSrc(e.target.value)}
                  placeholder="https://..."
                  className="mt-1 w-full border border-foreground/25 bg-paper px-3 py-2 text-sm"
                />
              </label>
            </div>
            {photoError && <p className="mt-3 text-sm text-destructive">{photoError}</p>}
            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="bg-ink px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-ink-foreground hover:bg-primary"
              >
                Save to Gallery
              </button>
            </div>
          </form>
        )}

        {/* Add Writing / Book Note inline drawer */}
        {showAddWriting && (
          <form onSubmit={handleAddWriting} className="mb-8 border-2 border-foreground bg-background p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-xl font-extrabold text-foreground">
                Add Original Writing or Book Note
              </h3>
              <button type="button" onClick={() => setShowAddWriting(false)} aria-label="Close form">
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-foreground">
                Type
                <select
                  value={writingKind}
                  onChange={(e) =>
                    setWritingKind(e.target.value as "Original Writing" | "Favourite Book")
                  }
                  className="mt-1 w-full border border-foreground/25 bg-paper px-3 py-2 text-sm"
                >
                  <option value="Original Writing">Original Writing</option>
                  <option value="Favourite Book">Favourite Book</option>
                </select>
              </label>
              <label className="block text-sm font-medium text-foreground">
                Title *
                <input
                  type="text"
                  value={writingTitle}
                  onChange={(e) => setWritingTitle(e.target.value)}
                  placeholder="Piece title or book name"
                  className="mt-1 w-full border border-foreground/25 bg-paper px-3 py-2 text-sm"
                  required
                />
              </label>
              <label className="block text-sm font-medium text-foreground sm:col-span-2">
                Excerpt or Reflection *
                <textarea
                  rows={3}
                  value={writingExcerpt}
                  onChange={(e) => setWritingExcerpt(e.target.value)}
                  placeholder="Write a short excerpt or why this book stayed with you..."
                  className="mt-1 w-full border border-foreground/25 bg-paper px-3 py-2 text-sm"
                  required
                />
              </label>
              <label className="block text-sm font-medium text-foreground sm:col-span-2">
                Margin Note (optional)
                <input
                  type="text"
                  value={writingNote}
                  onChange={(e) => setWritingNote(e.target.value)}
                  placeholder="e.g. Written on a train ride"
                  className="mt-1 w-full border border-foreground/25 bg-paper px-3 py-2 text-sm"
                />
              </label>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="bg-ink px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-ink-foreground hover:bg-primary"
              >
                Publish Entry
              </button>
            </div>
          </form>
        )}

        {/* Pinterest-style masonry photo grid */}
        {visiblePhotos.length > 0 && (
          <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {visiblePhotos.map((photo) => {
              const catLabel =
                GALLERY_CATEGORIES.find((c) => c.id === photo.category)?.label ?? photo.category;
              return (
                <figure
                  key={photo.id}
                  className="group relative break-inside-avoid border border-foreground/15 bg-background p-3 polaroid-shadow transition-transform duration-300 hover:-translate-y-1"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    className="block w-full overflow-hidden text-left"
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      loading="lazy"
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                  <figcaption className="mt-3 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
                        {catLabel}
                      </span>
                      {photo.note && (
                        <span className="font-hand text-lg text-muted-foreground">{photo.note}</span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-foreground/90">{photo.caption}</p>
                  </figcaption>
                  {photo.custom && (
                    <button
                      type="button"
                      onClick={() => persistPhotos(photos.filter((p) => p.id !== photo.id))}
                      aria-label="Remove photo"
                      className="absolute top-5 right-5 rounded-full bg-ink/80 p-1.5 text-ink-foreground opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </figure>
              );
            })}
          </div>
        )}

        {/* Writing & Reading cards */}
        {showWritings && writings.length > 0 && (
          <div className={visiblePhotos.length > 0 ? "mt-10" : ""}>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-foreground/15 pb-4">
              <h3 className="font-display text-2xl font-extrabold text-foreground">
                Writing &amp; Reading Shelf
              </h3>
              <p className="font-hand text-xl font-semibold text-primary sm:text-2xl">
                &ldquo;I can shake off everything as I write, my sorrows disappear, my courage is reborn&rdquo;
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {writings.map((entry) => (
                <article
                  key={entry.id}
                  className="group relative border-l-4 border-primary bg-background p-6 polaroid-shadow"
                >
                  <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
                    {entry.kind}
                  </span>
                  <h4 className="font-display mt-1 text-xl font-extrabold text-foreground">
                    {entry.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground/85">
                    &ldquo;{entry.excerpt}&rdquo;
                  </p>
                  {entry.note && (
                    <p className="font-hand mt-3 text-xl text-primary">— {entry.note}</p>
                  )}
                  {entry.custom && (
                    <button
                      type="button"
                      onClick={() => persistWritings(writings.filter((w) => w.id !== entry.id))}
                      aria-label="Remove writing"
                      className="absolute top-4 right-4 p-1 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-3xl overflow-hidden bg-paper p-3 sm:p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-10 bg-ink p-2 text-ink-foreground hover:bg-primary"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.caption}
              className="max-h-[72vh] w-full object-contain"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="text-sm font-medium text-foreground">{lightboxPhoto.caption}</p>
              {lightboxPhoto.note && (
                <span className="font-hand text-xl text-primary">{lightboxPhoto.note}</span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}