import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Coffee,
  ExternalLink,
  Facebook,
  Instagram,
  Loader2,
  MapPin,
  Menu,
  Phone,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { useActor } from "./hooks/useActor";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

const galleryImages = [
  {
    src: "/assets/generated/cafe-coffee.dim_600x400.jpg",
    label: "Crafted Coffee",
  },
  {
    src: "/assets/generated/cafe-seating.dim_600x400.jpg",
    label: "Cozy Seating",
  },
  {
    src: "/assets/generated/cafe-food.dim_600x400.jpg",
    label: "Delicious Food",
  },
  { src: "/assets/generated/cafe-bar.dim_600x400.jpg", label: "Our Bar" },
];

export default function App() {
  const { actor } = useActor();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Reservation form state
  const [resName, setResName] = useState("");
  const [resPhone, setResPhone] = useState("");
  const [resDate, setResDate] = useState("");
  const [resTime, setResTime] = useState("");
  const [resGuests, setResGuests] = useState("");
  const [resStatus, setResStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [resError, setResError] = useState("");

  const heroRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const orderRef = useRef<HTMLDivElement>(null);
  const reservationsRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const handleReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setResStatus("loading");
    setResError("");
    try {
      await actor.makeReservation(
        resName,
        resPhone,
        resDate,
        resTime,
        BigInt(resGuests),
      );
      setResStatus("success");
      setResName("");
      setResPhone("");
      setResDate("");
      setResTime("");
      setResGuests("");
    } catch (_err) {
      setResStatus("error");
      setResError(
        "Something went wrong. Please try again or call us directly.",
      );
    }
  };

  const navLinks = [
    { label: "Home", ref: heroRef, ocid: "nav.home.link" },
    { label: "Gallery", ref: galleryRef, ocid: "nav.gallery.link" },
    { label: "Order Online", ref: orderRef, ocid: "nav.order.link" },
    {
      label: "Reservations",
      ref: reservationsRef,
      ocid: "nav.reservations.link",
    },
    { label: "Location", ref: locationRef, ocid: "nav.location.link" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <Toaster />

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-xs">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollTo(heroRef)}
            className="flex items-center gap-2 group"
          >
            <Coffee className="w-6 h-6 text-primary" />
            <span className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
              Arcoz Cafe
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                data-ocid={link.ocid}
                onClick={() => scrollTo(link.ref)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => scrollTo(reservationsRef)}
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Book a Table
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border bg-background/98"
            >
              <nav className="flex flex-col px-4 py-4 gap-3">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.label}
                    data-ocid={link.ocid}
                    onClick={() => scrollTo(link.ref)}
                    className="text-left text-sm font-medium py-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/cafe-hero.dim_1200x600.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-foreground/80" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="mb-4">
              <span className="inline-flex items-center gap-2 text-accent text-sm font-medium tracking-widest uppercase">
                <Coffee className="w-4 h-4" />
                Welcome to
              </span>
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="font-display text-6xl md:text-8xl font-bold text-white mb-4 leading-tight"
            >
              Arcoz Cafe
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="font-display text-xl md:text-2xl text-white/80 italic mb-10"
            >
              Where Every Sip Tells a Story
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 justify-center"
            >
              <Button
                data-ocid="hero.book_table.primary_button"
                size="lg"
                onClick={() => scrollTo(reservationsRef)}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book a Table
              </Button>
              <Button
                data-ocid="hero.order_online.secondary_button"
                size="lg"
                variant="outline"
                onClick={() => scrollTo(orderRef)}
                className="border-white text-white bg-white/10 hover:bg-white/20 text-base px-8 py-6"
              >
                Order Online
                <ChevronDown className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          >
            <ChevronDown className="w-6 h-6 text-white/60" />
          </motion.div>
        </div>
      </section>

      {/* GALLERY */}
      <section
        ref={galleryRef}
        id="gallery"
        className="section-padding bg-muted/40"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Explore
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold mt-2 text-foreground">
              A Glimpse Inside
            </h2>
            <p className="text-muted-foreground mt-3 max-w-md mx-auto">
              Step into Arcoz Cafe — where warm ambiance meets exceptional
              flavors.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {galleryImages.map((img) => (
              <motion.div
                key={img.label}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-xl shadow-warm"
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <span className="text-white font-display font-medium text-lg p-4">
                    {img.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ORDER ONLINE */}
      <section
        ref={orderRef}
        id="order"
        className="section-padding bg-background"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Order Online
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold mt-2 text-foreground">
              Craving Arcoz?
            </h2>
            <p className="text-muted-foreground mt-3">
              Order from the comfort of your home — delivered fresh to your
              door.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Swiggy */}
            <motion.a
              variants={itemVariants}
              href="https://www.swiggy.com"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="order.swiggy.primary_button"
              className="group flex flex-col items-center justify-center gap-4 p-10 rounded-2xl border-2 border-border bg-card hover:border-orange-400 hover:shadow-warm-lg transition-all duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center text-white text-2xl font-bold shadow-warm group-hover:scale-110 transition-transform">
                S
              </div>
              <div className="text-center">
                <h3 className="font-display text-2xl font-semibold text-foreground">
                  Swiggy
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Fast delivery at your doorstep
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-orange-500 font-medium text-sm">
                Order Now <ExternalLink className="w-4 h-4" />
              </span>
            </motion.a>

            {/* Zomato */}
            <motion.a
              variants={itemVariants}
              href="https://www.zomato.com"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="order.zomato.primary_button"
              className="group flex flex-col items-center justify-center gap-4 p-10 rounded-2xl border-2 border-border bg-card hover:border-red-400 hover:shadow-warm-lg transition-all duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center text-white text-2xl font-bold shadow-warm group-hover:scale-110 transition-transform">
                Z
              </div>
              <div className="text-center">
                <h3 className="font-display text-2xl font-semibold text-foreground">
                  Zomato
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Discover & order your favourites
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-red-500 font-medium text-sm">
                Order Now <ExternalLink className="w-4 h-4" />
              </span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* RESERVATIONS */}
      <section
        ref={reservationsRef}
        id="reservations"
        className="section-padding bg-muted/40"
      >
        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Reserve
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold mt-2 text-foreground">
              Book Your Table
            </h2>
            <p className="text-muted-foreground mt-3">
              Reserve your spot and we'll have everything ready for you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-card rounded-2xl p-8 shadow-warm-lg border border-border"
          >
            <AnimatePresence mode="wait">
              {resStatus === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  data-ocid="reservation.success_state"
                  className="text-center py-10"
                >
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
                    Reservation Confirmed!
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    We've received your booking. See you soon at Arcoz Cafe!
                  </p>
                  <Button
                    onClick={() => setResStatus("idle")}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Make Another Reservation
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleReservation}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="res-name" className="text-sm font-medium">
                        Full Name
                      </Label>
                      <Input
                        id="res-name"
                        data-ocid="reservation.name.input"
                        placeholder="Your name"
                        value={resName}
                        onChange={(e) => setResName(e.target.value)}
                        required
                        className="bg-background"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="res-phone"
                        className="text-sm font-medium"
                      >
                        Phone Number
                      </Label>
                      <Input
                        id="res-phone"
                        data-ocid="reservation.phone.input"
                        placeholder="+91 XXXXX XXXXX"
                        value={resPhone}
                        onChange={(e) => setResPhone(e.target.value)}
                        required
                        type="tel"
                        className="bg-background"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="res-date" className="text-sm font-medium">
                      Date
                    </Label>
                    <Input
                      id="res-date"
                      data-ocid="reservation.date.input"
                      type="date"
                      value={resDate}
                      onChange={(e) => setResDate(e.target.value)}
                      required
                      min={new Date().toISOString().split("T")[0]}
                      className="bg-background"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">Time Slot</Label>
                      <Select
                        value={resTime}
                        onValueChange={setResTime}
                        required
                      >
                        <SelectTrigger
                          data-ocid="reservation.time.select"
                          className="bg-background"
                        >
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Morning 9-12">
                            Morning (9am – 12pm)
                          </SelectItem>
                          <SelectItem value="Afternoon 12-4">
                            Afternoon (12pm – 4pm)
                          </SelectItem>
                          <SelectItem value="Evening 4-8">
                            Evening (4pm – 8pm)
                          </SelectItem>
                          <SelectItem value="Night 8-11">
                            Night (8pm – 11pm)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">Guests</Label>
                      <Select
                        value={resGuests}
                        onValueChange={setResGuests}
                        required
                      >
                        <SelectTrigger
                          data-ocid="reservation.guests.select"
                          className="bg-background"
                        >
                          <SelectValue placeholder="No. of guests" />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                            <SelectItem key={n} value={String(n)}>
                              <span className="flex items-center gap-2">
                                <Users className="w-3.5 h-3.5" /> {n}{" "}
                                {n === 1 ? "Guest" : "Guests"}
                              </span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {resStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      data-ocid="reservation.error_state"
                      className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm"
                    >
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      {resError}
                    </motion.div>
                  )}

                  <Button
                    data-ocid="reservation.submit_button"
                    type="submit"
                    disabled={resStatus === "loading"}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-base font-semibold"
                  >
                    {resStatus === "loading" ? (
                      <>
                        <Loader2
                          data-ocid="reservation.loading_state"
                          className="w-5 h-5 mr-2 animate-spin"
                        />
                        Confirming...
                      </>
                    ) : (
                      <>
                        <Calendar className="w-5 h-5 mr-2" />
                        Confirm Reservation
                      </>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* LOCATION */}
      <section
        ref={locationRef}
        id="location"
        className="section-padding bg-background"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Find Us
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold mt-2 text-foreground">
              Our Location
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-card rounded-2xl p-8 shadow-warm border border-border space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-foreground">
                      Address
                    </h3>
                    <p className="text-muted-foreground mt-1 leading-relaxed">
                      Shop No. 75-76, HUDA Sector 11
                      <br />
                      Panipat, Opp. R.P. Stone Clinic
                      <br />
                      Panipat, Haryana
                    </p>
                  </div>
                </div>

                <div className="h-px bg-border" />

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-foreground">
                      Contact
                    </h3>
                    <a
                      href="tel:7404114675"
                      className="text-muted-foreground hover:text-primary transition-colors mt-1 block"
                    >
                      +91 74041 14675
                    </a>
                  </div>
                </div>

                <div className="h-px bg-border" />

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-foreground">
                      Hours
                    </h3>
                    <div className="text-muted-foreground mt-1 space-y-1 text-sm">
                      <div className="flex justify-between gap-8">
                        <span>Monday – Friday</span>
                        <span className="font-medium text-foreground">
                          9:00 AM – 11:00 PM
                        </span>
                      </div>
                      <div className="flex justify-between gap-8">
                        <span>Saturday – Sunday</span>
                        <span className="font-medium text-foreground">
                          8:00 AM – 11:00 PM
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              data-ocid="location.map_marker"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-warm-lg border border-border h-80 lg:h-full min-h-64"
            >
              <iframe
                title="Arcoz Cafe Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3487.5!2d76.97!3d29.39!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sHUDA+Sector+11+Panipat!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "320px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT / SOCIAL */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-semibold">
              Stay Connected
            </h2>
            <p className="mt-3 text-primary-foreground/70">
              Follow us for daily specials, events, and behind-the-scenes
              moments.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
            >
              <Instagram className="w-5 h-5" />
              <span className="font-medium">Instagram</span>
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
            >
              <Facebook className="w-5 h-5" />
              <span className="font-medium">Facebook</span>
            </a>
            <a
              href="tel:7404114675"
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span className="font-medium">+91 74041 14675</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-background/70 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Coffee className="w-5 h-5 text-accent" />
              <span className="font-display text-lg font-semibold text-background">
                Arcoz Cafe
              </span>
            </div>
            <nav className="flex flex-wrap gap-4 text-sm justify-center">
              <button
                type="button"
                onClick={() => scrollTo(heroRef)}
                className="hover:text-accent transition-colors"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => scrollTo(galleryRef)}
                className="hover:text-accent transition-colors"
              >
                Gallery
              </button>
              <button
                type="button"
                onClick={() => scrollTo(orderRef)}
                className="hover:text-accent transition-colors"
              >
                Order Online
              </button>
              <button
                type="button"
                onClick={() => scrollTo(reservationsRef)}
                className="hover:text-accent transition-colors"
              >
                Reservations
              </button>
              <button
                type="button"
                onClick={() => scrollTo(locationRef)}
                className="hover:text-accent transition-colors"
              >
                Location
              </button>
            </nav>
          </div>
          <div className="mt-8 pt-6 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
            <p>
              &copy; {new Date().getFullYear()} Arcoz Cafe. All rights reserved.
            </p>
            <p>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
