import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const variants = [
  { name: 'Fuwa Chiizu', flavor: 'Keju Creamy', emoji: '🐱', color: 'border-yellow-300 bg-yellow-50' },
  { name: 'Choco Maru', flavor: 'Cokelat Lumer', emoji: '🐰', color: 'border-pink-300 bg-pink-50' },
  { name: 'Matcha Mori', flavor: 'Matcha Khas', emoji: '🐸', color: 'border-green-300 bg-green-50' },
];

export const DangumiLandingPage: React.FC = () => {
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [quantities, setQuantities] = useState([1, 1, 1]);
  const totalCups = quantities.reduce((sum, quantity) => sum + quantity, 0);
  const message = `Halo DANGUMI (だんぐみ)! Saya ingin memesan: ${variants.map((variant, index) => `${variant.name}: ${quantities[index]} cup`).join(', ')}. Total: ${totalCups} cup — Rp ${(totalCups * 10000).toLocaleString('id-ID')}`;
  const whatsappUrl = `https://api.whatsapp.com/send?phone=6281227798094&text=${encodeURIComponent(message)}`;

  const updateQuantity = (index: number, delta: number) => {
    setQuantities((current) => current.map((quantity, itemIndex) => itemIndex === index ? Math.max(0, quantity + delta) : quantity));
  };

  return (
    <div className="min-h-screen bg-[#FAF4EE] text-[#4E342E]">
      <header className="sticky top-0 z-40 border-b-2 border-[#EFE2D3] bg-[#FAF4EE]/95 px-4 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link to="/dangumi" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4E342E] text-2xl shadow-md">🍡</div>
            <div><strong className="block text-xl font-bold">DANGUMI</strong><span className="text-xs font-bold tracking-widest text-[#D84B7E]">だんぐみ</span></div>
          </Link>
          <nav className="hidden gap-6 font-semibold md:flex"><a href="#tentang">Tentang Kami</a><a href="#visi-misi">Visi & Misi</a><a href="#menu">Menu</a><a href="#kontak">Kontak</a></nav>
          <button onClick={() => setIsOrderOpen(true)} className="rounded-full bg-[#F46B9B] px-4 py-2 font-bold text-white shadow-[0_4px_0_#C23B6C]">Order Sekarang</button>
        </div>
      </header>

      <main>
        <section className="bg-[#F7EFE5] px-4 py-20 text-center" id="beranda">
          <span className="rounded-full border-2 border-pink-200 bg-white px-4 py-2 text-sm font-bold">Japanese Kawaii Dessert • 10k / Cup</span>
          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">Camilan Dango Khas Jepang dengan Sentuhan <span className="text-[#F46B9B]">Kreatif</span> & <span className="text-[#76B843]">Menggemaskan!</span></h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-relaxed">Dango lembut dan kenyal berbentuk karakter lucu dengan isian lumer aneka rasa, disajikan bersama fla creamy.</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><a href="#menu" className="rounded-full bg-[#4E342E] px-8 py-4 font-bold text-white shadow-[0_4px_0_#3E2723]">Lihat Menu Lucu Kami 🍡</a><button onClick={() => setIsOrderOpen(true)} className="rounded-full bg-[#76B843] px-8 py-4 font-bold text-white shadow-[0_4px_0_#558B2F]">Pesan via WhatsApp</button></div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16" id="tentang"><div className="rounded-[2rem] bg-white p-8 text-center shadow-lg"><h2 className="text-3xl font-bold">Tentang Dangumi (だんぐみ)</h2><p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed">Brand camilan yang menghadirkan dango khas Jepang dengan sentuhan kreatif dan modern. Rasa lezat, bentuk menarik, dan tampilan menggemaskan.</p></div></section>
        <section className="bg-[#FDE2EC] px-4 py-16" id="visi-misi"><div className="mx-auto max-w-4xl rounded-[2rem] bg-[#F46B9B] p-8 text-center text-white"><h2 className="text-3xl font-bold">VISI DAN MISI</h2><p className="mx-auto mt-5 max-w-2xl text-lg font-semibold">Menjadi pelopor dessert dango inovatif dan menggemaskan dengan kualitas rasa terbaik yang membawa keceriaan bagi setiap pelanggan.</p></div></section>
        <section className="mx-auto max-w-6xl px-4 py-16" id="menu"><h2 className="mb-10 text-center text-4xl font-bold">Dangumi Menyuu</h2><div className="grid gap-8 md:grid-cols-3">{variants.map((variant) => <article className={`rounded-[2rem] border-2 p-6 text-center shadow-lg ${variant.color}`} key={variant.name}><div className="text-7xl">{variant.emoji}</div><h3 className="mt-4 text-2xl font-bold">{variant.name}</h3><p className="mt-2 font-semibold">{variant.flavor}</p><p className="mt-4 font-bold">Rp 10.000 / cup</p><button onClick={() => setIsOrderOpen(true)} className="mt-6 rounded-2xl bg-[#4E342E] px-5 py-3 font-bold text-white">Tambah Pesanan</button></article>)}</div></section>
      </main>

      <footer className="bg-[#4E342E] px-4 py-12 text-center text-white" id="kontak"><h2 className="text-3xl font-bold">DANGUMI だんぐみ</h2><p className="mt-3">Pesan melalui WhatsApp: 081227798094</p></footer>

      {isOrderOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={(event) => event.target === event.currentTarget && setIsOrderOpen(false)}><div className="w-full max-w-md rounded-[2rem] bg-[#FAF4EE] p-6"><button className="float-right text-xl" onClick={() => setIsOrderOpen(false)}>✕</button><h2 className="mb-5 text-2xl font-bold">Pesan Dangumi 🍡</h2>{variants.map((variant, index) => <div className="mb-3 flex items-center justify-between rounded-2xl bg-white p-3" key={variant.name}><span className="font-bold">{variant.emoji} {variant.name}</span><div className="flex items-center gap-3"><button onClick={() => updateQuantity(index, -1)} className="h-8 w-8 rounded-full bg-[#EFE2D3]">−</button><span>{quantities[index]}</span><button onClick={() => updateQuantity(index, 1)} className="h-8 w-8 rounded-full bg-[#76B843] text-white">+</button></div></div>)}<div className="my-4 flex justify-between font-bold"><span>Total {totalCups} cup</span><span>Rp {(totalCups * 10000).toLocaleString('id-ID')}</span></div><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block rounded-2xl bg-[#76B843] px-4 py-4 text-center font-bold text-white">Pesan Langsung ke WhatsApp</a></div></div>}
    </div>
  );
};