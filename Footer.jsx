
import { useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Send,
  ShieldCheck,
  Instagram,
  MapPin,
  MessageCircle
} from "lucide-react";
import { profile } from "@/lib/portfolioData";

export default function Footer() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xnpvdobo", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        form.reset();
        setSent(true);
      } else {
        setError("Message could not be sent. Please try again.");
      }
    } catch {
      setError("Network error. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  // SUCCESS SCREEN
  if (sent) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#080d2b] px-5 py-10">
        <div className="w-full max-w-3xl rounded-[35px] border border-white/10 bg-[#1c2042] p-10 text-center shadow-2xl sm:p-16">

          <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-r from-[#62e5c3] to-[#38b9ed]">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#080d2b] text-5xl text-[#62e5c3]">
              ✓
            </div>
          </div>

          <h1 className="mt-10 text-4xl font-extrabold text-white sm:text-5xl">
            Message Sent
            <span className="mt-2 block bg-gradient-to-r from-[#62e5c3] to-[#38b9ed] bg-clip-text text-transparent">
              Successfully!
            </span>
          </h1>

          <p className="mt-8 text-base leading-8 text-gray-300 sm:text-lg">
            Thanks for reaching out. Your message has been received
            successfully. I'll get back to you as soon as possible. 🚀
          </p>

          <button
            onClick={() => {
              setSent(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="mt-10 w-full rounded-full bg-gradient-to-r from-[#62e5c3] to-[#38b9ed] px-6 py-5 font-bold text-[#10152b] transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            ← Back To Portfolio
          </button>

          <p className="mt-7 text-gray-400">
            Have a great day ❤️
          </p>

        </div>
      </section>
    );
  }

  // MAIN FOOTER
  return (
    <footer id="contact" className="relative px-5 py-16 sm:px-8 scroll-mt-20">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-6 lg:grid-cols-2">

          {/* LEFT WHITE BOX */}
          <div className="rounded-[28px] bg-[#eeedf4] p-8 text-[#17183b] shadow-xl sm:p-10">

            <div className="flex items-center gap-2 text-[#5144a0]">
              <ShieldCheck size={20} />
              <span className="text-xs font-bold uppercase tracking-widest">
                Let's Connect
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
              Let's talk about securing something?
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#29284e]">
              I'm always open to discussing new projects, creative ideas,
              cybersecurity opportunities, or collaborations.
              Let's connect and turn your ideas into something meaningful.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="mt-9 flex items-center gap-4 rounded-2xl border border-[#d5d3e0] bg-[#dedde7] p-5 transition-all hover:bg-[#d5d3e0]"
            >
              <Mail size={25} className="text-[#5144a0]" />
              <span className="break-all font-semibold">
                {profile.email}
              </span>
            </a>

           
{/* Social Links */}
<div className="mt-9 flex flex-wrap gap-4">

  {/* GitHub */}
  <a
    href={profile.github}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
    className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d5d3e0] bg-[#dedde7] hover:-translate-y-1 transition-all"
  ><img
    src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
    alt="WhatsApp"
    className="h-8 w-8 object-contain"
  />
</a>
  {/* LinkedIn */}
  <a
    href={profile.linkedin}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d5d3e0] bg-[#dedde7] text-[#0A66C2] hover:-translate-y-1 transition-all"
  ><img
    src="https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/LinkedIn_icon.svg/3840px-LinkedIn_icon.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail"
    alt="WhatsApp"
    className="h-8 w-8 object-contain"
  />
</a>
    
  {/* Instagram */}
  <a
    href="https://www.instagram.com/vilas_rajput_11/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d5d3e0] bg-[#dedde7] text-[#E4405F] hover:-translate-y-1 transition-all"
  >
    <Instagram size={23} />
  </a>

  {/* WhatsApp */}
  <a
    href="https://wa.me/919371726135"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WhatsApp"
    className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d5d3e0] bg-[#dedde7] text-[#25D366] hover:-translate-y-1 transition-all"
  ><img
    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
    alt="WhatsApp"
    className="h-8 w-8 object-contain"
  />
</a>

  {/* Google Maps */}
  <a
    href="https://www.google.com/maps/search/?api=1&query=Pune%2C+Maharashtra%2C+India"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Location"
    className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d5d3e0] bg-[#dedde7] text-[#E74C3C] hover:-translate-y-1 transition-all"
  >
    <MapPin size={23} />
  </a>
</div>

          </div>

          {/* RIGHT WHITE BOX - CONTACT FORM */}
          <div className="rounded-[28px] bg-[#eeedf4] p-8 shadow-xl sm:p-10">

            <form onSubmit={handleSubmit} className="flex h-full flex-col gap-6">

              <div className="grid gap-5 sm:grid-cols-2">

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full rounded-2xl border border-[#d5d3e0] bg-[#dedde7] px-6 py-5 text-sm text-[#17183b] outline-none placeholder:text-[#77779c] focus:border-[#5144a0]"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  className="w-full rounded-2xl border border-[#d5d3e0] bg-[#dedde7] px-6 py-5 text-sm text-[#17183b] outline-none placeholder:text-[#77779c] focus:border-[#5144a0]"
                />

              </div>

              <textarea
                name="message"
                placeholder="Write your message..."
                required
                rows={6}
                className="min-h-[220px] w-full flex-1 resize-y rounded-2xl border border-[#d5d3e0] bg-[#dedde7] px-6 py-6 text-sm text-[#17183b] outline-none placeholder:text-[#77779c] focus:border-[#5144a0]"
              />

              {error && (
                <p className="text-sm text-red-600">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#62e5c3] to-[#38b9ed] px-6 py-5 font-bold text-[#10152b] transition-all hover:-translate-y-1 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
                <Send size={19} />
              </button>

            </form>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">

          <p className="text-xs text-muted-foreground">
            © 2026 {profile.name} — All rights reserved.
          </p>

          <p className="text-xs text-muted-foreground">
            Cybersecurity Enthusiast | VAPT | Penetration Testing
          </p>

        </div>

      </div>
    </footer>
  );
}
