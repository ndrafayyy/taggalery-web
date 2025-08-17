import React from 'react';

// Data tim lengkap berdasarkan gambar, digabungkan menjadi satu array.
const teamData = [
  { name: 'Triwanda Tirta Aditya', role: 'Founder & CEO', image: '/assets/AA-01.jpg' },
  { name: 'Gitta', role: 'Project Manager', image: '/images/gitta.jpg' },
  { name: 'Rizky', role: 'Videographer', image: '/images/rizky.jpg' },
  { name: 'Ghana', role: 'Sosmed Spesialist', image: '/images/ghana.jpg' },
  { name: 'Jimmy', role: 'Photographer', image: '/images/jimmy.jpg' },
  { name: 'Afiz', role: 'Videographer', image: '/images/afiz.jpg' },
  { name: 'Dwiki', role: 'Sosmed Spesialist', image: '/images/dwiki.jpg' },
  { name: 'Dyah', role: 'Finance Officer', image: '/images/dyah.jpg' },
  { name: 'Irfan', role: 'Videographer', image: '/images/irfan.jpg' },
  { name: 'Sony', role: 'Graphic Designer', image: '/images/sony.jpg' },
  { name: 'Sstu', role: 'Editor', image: '/images/sstu.jpg' },
  { name: 'Santika', role: 'Copywriter', image: '/images/santika.jpg' },
  { name: 'Dimas', role: 'Photographer', image: '/images/dimas.jpg' },
];

const TeamSection = () => {
  // Memisahkan data CEO dari anggota tim lainnya
  const ceo = teamData[0];
  const members = teamData.slice(1);

  return (
    // ===== PERUBAHAN DI SINI =====
    <div className="relative z-10 text-white py-20 px-4 md:px-12">
      <div className="flex flex-col items-center">
        
        {/* KARTU CEO DI TENGAH ATAS */}
        <div className="w-48.5 h-64 mb-4 p-6 bg-[#650000] rounded-lg text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl">
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 border-4 border-white">
            <img src={ceo.image} alt={ceo.name} className="w-full h-full object-cover" />
          </div>
          <h3 className="text-base font-bold">{ceo.name}</h3>
          <p className="text-sm">{ceo.role}</p>
        </div>

        {/* GRID UNTUK SEMUA ANGGOTA TIM LAINNYA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4 max-w-4xl">
          {members.map((member, index) => (
            <div key={index} className="bg-[#650000] p-6 rounded-lg text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl flex flex-col items-center justify-center h-65">
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 border-4 border-white">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold">{member.name}</h3>
              <p className="text-sm">{member.role}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default TeamSection;

// <div key={index} className="bg-red-600 p-6 rounded-lg text-center">
                //   <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 border-4 border-white">
                //     <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                //   </div>
                //   <h3 className="text-lg font-bold">{member.name}</h3>
                //   <p className="text-sm">{member.role}</p>
                //   {/* Social media icons */}
                // </div>