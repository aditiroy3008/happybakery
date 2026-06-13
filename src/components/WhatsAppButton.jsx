function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919155926688?text=Hi Happy Bakery, I'd like to place an order."
      target="_blank"
      rel="noreferrer"
      className="
        fixed bottom-6 right-6 z-50
        flex items-center gap-3
        bg-[#25D366]
        text-white
        px-5 py-4
        rounded-full
        shadow-[0_8px_30px_rgba(37,211,102,0.4)]
        hover:scale-105
        hover:shadow-[0_12px_40px_rgba(37,211,102,0.5)]
        transition-all duration-300
      "
    >
      <span className="text-2xl">💬</span>

      <div className="hidden sm:block">
        <div className="text-xs opacity-90">
          Order Now
        </div>

        <div className="font-semibold">
          WhatsApp Us
        </div>
      </div>
    </a>
  );
}

export default WhatsAppButton;