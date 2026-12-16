// "Judul dengan *kata* di-highlight" -> kata di dalam tanda bintang berwarna brand.
export default function Rich({ text = "", className = "text-brand" }) {
  return text.split(/\*(.+?)\*/g).map((s, i) => (i % 2 ? <span key={i} className={className}>{s}</span> : s));
}
