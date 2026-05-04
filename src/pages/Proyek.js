function Proyek() {
  const daftarProyek = [
    {nama: 'To-Do List', desc: 'Aplikasi to-do list dengan JavaScript', link: 'https://goldharumaki-rgb.github.io/todo-app'},
    {nama: 'Kalkulator', desc: 'Kalkulator lengkap dengan HTML CSS JS', link: 'https://goldharumaki-rgb.github.io/kalkulator'},
    {nama: 'Kamus ID-JP', desc: 'Kamus Indonesia-Jepang dengan API', link: 'https://goldharumaki-rgb.github.io/kamus-indonesia-jepang'},
  ];

  return (
    <div style={{padding: '50px', maxWidth: '800px', margin: '0 auto'}}>
      <h1 style={{color: '#1D9E75', textAlign: 'center', fontSize: '48px'}}>
        Proyek Saya 💼
      </h1>
      {daftarProyek.map((p, i) => (
        <div key={i} style={{background: '#f0f4f8', padding: '20px',
          borderRadius: '12px', marginBottom: '16px'}}>
          <h3 style={{margin: '0 0 8px'}}>{p.nama}</h3>
          <p style={{margin: '0 0 12px', color: '#555'}}>{p.desc}</p>
          <a href={p.link} target="_blank" rel="noreferrer"
            style={{backgroundColor: '#1D9E75', color: 'white',
            padding: '8px 16px', borderRadius: '8px', textDecoration: 'none'}}>
            Lihat Proyek
          </a>
        </div>
      ))}
    </div>
  );
}

export default Proyek;