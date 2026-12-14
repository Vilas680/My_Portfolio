export default function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`relative scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}