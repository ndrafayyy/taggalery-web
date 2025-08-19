import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Toaster, toast } from 'react-hot-toast';

const Contact = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const [formData, setFormData] = useState({
    nama_lengkap: '',
    alamat_email: '',
    no_telp: '',
    pesan: '',
  })
  const [isSending, setIsSending] = useState(false);

  const faqs = [
    {
      question: "Pertanyaan 1",
      answer: "Jawaban ",
    },
    {
      question: "Pertanyaan 2",
      answer: "Jawaban ",
    },
    {
      question: "Pertanyaan 3",
      answer: "Jawaban",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Fungsi handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  //Fungsi submit send email
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs.send(
      'service_a9134bz',      // <-- Service ID 
      'template_q78g9fh',     // <-- Template ID 
      formData,
      '2K8Ao7WOBPjHA8AYH'       // <-- Public Key 
    )
    .then((result) => {
        console.log(result.text);
        toast.success('Pesan berhasil terkirim!');
        setFormData({ nama_lengkap: '', alamat_email: '', no_telp: '', pesan: '' });
    }, (error) => {
        console.log(error.text);
        toast.error('Gagal mengirim pesan, coba lagi.');
    })
    .finally(() => {
        setIsSending(false);
    });
  };

  return (
    <div>
      <Toaster position="top-center" /> {/*Toaster notifikasi */}
      <div>
        {/* Section 1 FAQ */}
        <div 
          className="w-full h-screen text-white bg-cover bg-center"
          style={{ backgroundImage: "url('/assets/bg-page/bg-5-home.png')" }}
        >
          <div className="w-full max-w-[1200px] h-full mx-auto flex items-center justify-center px-4">
            <div className='my-auto'>
            <h1 className='text-[48px] font-bold mb-4'>Frequently Asked Questions</h1>
            <div className="flex flex-col gap-10 w-full  mx-auto">
              {faqs.map((faq, index) => (
                <div key={index}>
                  {/* Pertanyaan */}
                  <div
                    className="bg-[#FF0000] rounded-md px-6 py-2 font-semibold text-lg cursor-pointer hover:bg-red-700 transition-colors"
                    onClick={() => toggleFAQ(index)}
                  >
                    {faq.question}
                  </div>

                  {/* Jawaban */}
                  {openIndex === index && (
                    <div className="bg-[#C94B4B] rounded-md px-6 py-5 font-medium text-base mt-0">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
            </div>
          </div>
        </div>
        {/* End Section 1 FAQ */}
      </div>
       
      <div
        style={{
          backgroundImage: "url('/assets/foto-ContactPage/bg-page.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
        className="relative max-w-[1440px] mx-auto text-white p-10 min-h-screen pt-18 overflow-hidden"
      >
        {/* Elemen dekoratif kanan atas */}
        <div className="absolute -top-10 -right-17 z-0 w-[300px] h-[480px] pointer-events-none">
          <img
            src="/assets/foto-ContactPage/bg-kanan-atas.png"
            alt="Dekoratif kanan atas"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Elemen dekoratif kiri bawah */}
        <div className="absolute -bottom-14 -left-12 z-0 w-[300px] h-[480px] pointer-events-none">
          <img
            src="/assets/foto-ContactPage/bg-kiri-bawah.png"
            alt="Dekoratif kiri bawah"
            className="w-full h-full object-contain"
          />
        </div>
        
        {/* Section 2 Konten utama */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 ">
          {/* Section Kiri: Formulir Kontak */}
          <div className='col-span-1 p-4 w-100'>
            <h1 className='text-lg font-semibold mb-2'>Nama Lengkap</h1>

            {/*Hubungkan fungsi handelSubmit ke form */}
            <form className='space-y-4' onSubmit={handleSubmit}>
              <div>
                <input 
                  type='text' 
                  placeholder='Nama lengkap kamu?' 
                  className='w-full p-2 rounded-lg bg-opacity-10 border border-white focus:outline-none focus:ring-2 focus:ring-white' 

                  name='nama_lengkap'
                  value={formData.nama_lengkap}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div>
                  <h1 className='text-lg font-semibold mb-2'>Alamat Email</h1>
                  <input 
                    type='email' 
                    placeholder='Alamat email aktif' 
                    className='w-full p-2 rounded-lg bg-opacity-10 border border-white focus:outline-none focus:ring-2 focus:ring-white' 

                    name='alamat_email'
                    value={formData.alamat_email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <h1 className='text-lg font-semibold mb-2'>No. Telp.</h1>
                  <input 
                    type='tel' 
                    placeholder='Nomor telepon aktif' 
                    className='w-full p-2 rounded-lg bg-opacity-10 border border-white focus:outline-none focus:ring-2 focus:ring-white' 

                    name='no_telp'
                    value={formData.no_telp}
                    onChange={handleChange}
                    required
                  />
                  <p className='text-xs mt-1'>*terhubung dengan whatsapp</p>
                </div>
              </div>
              <div>
                <h1 className='text-lg font-semibold mb-2'>Pesan</h1>
                <textarea 
                  rows='4' 
                  placeholder='Tuliskan pesan kamu disini....' 
                  className='w-full p-2 rounded-lg bg-opacity-10 border border-white focus:outline-none focus:ring-2 focus:ring-white'
                  
                  name='pesan'
                  value={formData.pesan}
                  onChange={handleChange}
                  required
                  >
                </textarea>
              </div>
              <button 
                type='submit' 
                disabled={isSending}
                className='bg-red-700 hover:bg-red-800 text-white font-bold py-2 px-6 rounded-lg mt-4 disabled:bg-red-400'
                >
                  {isSending ? 'Mengirim...' : 'Submit'}
              </button>
            </form>
          </div>

          {/* Section Tengah: Live Chat dan Social Media */}
          <div className='flex flex-col space-y-3.5 pt-7 mx-18'>
            {/* Live chat with us */}
            <div className='flex flex-col'>
              <i className='ri-whatsapp-line text-4xl'></i>
              <h2 className='text-lg font-semibold'>Live chat with us</h2>
              <a 
                href='#' 
                className='bg-[#bd7d71] hover:bg-[#977069] text-white py-1 p-3 px-19 rounded-full text-base font-medium mt-4 w-fit'>
                Chat now
              </a>
            </div>
            
            {/* Send us an email */}
            <div className='flex flex-col'>
              <i className='ri-mail-line text-4xl'></i>
              <h2 className='text-lg font-semibold'>Send us an email</h2>
              <a 
                href='#' 
                className='bg-[#bd7d71] hover:bg-[#977069] text-white py-1 px-19 rounded-full text-base font-medium mt-4 w-fit'>
                Contact us
              </a>
            </div>
            
            {/* Follow us on */}
            <div className='flex flex-col'>
              <h2 className='text-2xl font-semibold'>Follow us on :</h2>
              <div className='space-y-4'>
                <div className='flex items-center gap-4'>
                  <i className='ri-instagram-line text-3xl'></i>
                  <p className='text-lg'>@taggalleryagency</p>
                </div>
                <div className='flex items-center gap-4'>
                  <i className='ri-youtube-line text-3xl'></i>
                  <p className='text-lg'>@taggallery5513</p>
                </div>
                <div className='flex items-center gap-4'>
                  <i className='ri-tiktok-line text-3xl'></i>
                  <p className='text-lg'>@taggallery</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section Kanan: Get in touch */}
          <div className='col-span-1 p-0 flex overflow-hidden items-center w-full z-11 '>
            <img 
              src='/assets/foto-ContactPage/foto-bgCC.jpg' 
              className='absolute w-110 h-95 object-cover rounded-lg -mr-11 brightness-60 ' 
              alt='background' 
              style={{ right: 0 }}
            />
            <div className='relative z-10 text-left ml-6'>
              <h1 className='text-4xl font-bold'>Get in touch</h1>
              <p className='text-lg mt-4'>
                Jangan sungkan untuk <br />menghubungi kami kapan saja.<br />
                Anda bisa berkonsultasi gratis<br />
                dengan tim ahli kami yang siap<br />
                membantu anda
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
