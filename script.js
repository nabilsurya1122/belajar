function tampilkanTutorial(topik) {
  const judul = document.getElementById("judul-tutorial");
  const isi = document.getElementById("isi-tutorial");

  if (topik === "html") {
    judul.innerText = "Tutorial HTML Dasar";
    isi.innerHTML = `
      <p>HTML (HyperText Markup Language) adalah bahasa standar untuk membuat halaman web.</p>
      <h3>1. Struktur Dasar HTML</h3>
      <pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;Judul Halaman&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Halo Dunia&lt;/h1&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>
      <h3>2. Heading dan Paragraf</h3>
      <pre>&lt;h1&gt;Judul&lt;/h1&gt;
&lt;p&gt;Ini paragraf.&lt;/p&gt;</pre>
    `;
  } else if (topik === "css") {
    judul.innerText = "Tutorial CSS Dasar";
    isi.innerHTML = `
      <p>CSS (Cascading Style Sheets) digunakan untuk mempercantik tampilan HTML.</p>
      <h3>1. Cara Menambahkan CSS</h3>
      <pre>&lt;style&gt;
body {
  background-color: lightblue;
}
&lt;/style&gt;</pre>
      <h3>2. Selektor dan Properti</h3>
      <pre>h1 {
  color: red;
  font-size: 24px;
}</pre>
    `;
  } else if (topik === "js") {
    judul.innerText = "Tutorial JavaScript Dasar";
    isi.innerHTML = `
      <p>JavaScript digunakan untuk membuat halaman web menjadi interaktif.</p>
      <h3>1. Menambahkan JavaScript</h3>
      <pre>&lt;script&gt;
alert("Halo dari JavaScript!");
&lt;/script&gt;</pre>
      <h3>2. Fungsi dan Event</h3>
      <pre>&lt;button onclick="alert('Tombol diklik!')"&gt;Klik Aku&lt;/button&gt;</pre>
    `;
  }

  else if (topik === "laravel") {
    judul.innerText = "Tutorial Laravel";
    isi.innerHTML = `
      <p>Laravel adalah framework PHP yang digunakan untuk membangun aplikasi web secara cepat, aman, dan terstruktur. Sebelum
      membuat Laravel harus menginstal <b>composer</b> terlebih dahulu.</p>
      <h3>1. Membuat Project</h3>
      <pre>composer create-project laravel/laravel (Nama Project)</pre>
      <h3>2. Membuat Index</h3>
        <ul>
            <li>Copy folder bootstrap ke dalam folder public.</li>
            <li>Copy codingan public 🡆 bootstrap-5.2.2-examples 🡆 dashboard 🡆 index.html</li>
            <li>Membuat folder layout yang berisi file main.blade.php</li>
            <li>Paste index.html ke file main.blade.php</li>
            <li>Ubah Bootstrap</li>
            <pre>&lt;link rel="cononical" href="https://get.bootstrap.com/5.2/examples/dashboard/"&gt;</pre>
            <pre>&lt;link href="{{url('bootstrap-5.2.2-examples/css/bootstrap.main.css')}}" rel="stylesheet"&gt;</pre>
            <br>
            <pre>&lt;link href="{{url('bootstrap-5.2.2-examples/dashboard/dashboard.css')}}" rel="stylesheet"&gt;</pre>
            <br>
            <pre>&lt;script src="{{url('bootstrap-5.2.2-examples/assets/dist/js/bootstrap.bundle.min.js')}}"&gt; &lt;/script&gt;</pre>
            <pre>&lt;script src="{{url('bootstrap-5.2.2-examples/dashboard/dashboard.js')}}"&gt; &lt;/script&gt;</pre>
        </ul>

      <h3>3. Membuat folder dengan nama tabel yang kita mau yang berisi :</h3>
      <ul>
        <li>index.blade.php</li>
        <li>create.blade.php</li>
        <li>edit.blade.php</li>
      </ul>

      <h3>4. Membuat database di phpmyadmin</h3>

      <h3>5. Menambahkan nama database di .env</h3>

      <h3>6. Membuat Migrasi</h3>
      <pre>php artisan make:migration create_guru_table</pre>
      <h3>7. Masukan migration ke database</h3>
      <pre>php artisan migrate</pre>

      <h3>8. Membuat Controller</h3>
      <pre>php artisan make:controller GuruController --resource</pre>

      <h3>9. Membuat Models</h3>
      <pre>php artisan make:model guru</pre>

      <h3>10. Mengisi Migration</h3>
      <pre>
      $table id('id_guru');
      $table string('nama_guru',10)->required();
      $table string('mapel',10)->required();</pre>

      <h3>11. Mengisi Controller</h3>
      <pre>
      &lt;?php
        use App\\Models\\guru;
        use Illuminate\\Http\\Request;
        use Illuminate\\Support\\Facades\\Session;
        use Illuminate\\Routing\\viewController;

        class GuruController extend controller
        {
            Public function index()
            {$guru = Guru :: all();
            return view('guru.index',['guru'=>$guru]);
            }

            Public function create()
            {
            return view('guru.create');
            }

            Public function store(Request $request)
            {
                $this->validate ($request,[
                    'Form_nama_guru'=>'required',
                    'Form_mapel'=>'required'
                    ]);

                $guru = Guru :: create ([
                    'nama_guru'=>$request->form_nama_guru
                    'mapel'=>$request->form_mapel
                    ]);

                    if ($guru){
                    session :: flash('create','Data Berhasil Ditambahkan!');
                    }
                    return redirect()->route('adm.guru.index');
            }
            
            Public function show (id)
            {
                //
            }
            
            Public function edit($id)
            {
                $guru = Guru :: find($id);
                return view('guru.edit,['guru'=>$guru]');
            }
            
            Public function update(Request $request,$id)
            {
                $request->validate ([
                'Form_nama_guru' =>'required',
                'Form_mapel' =>'required'
                ]);

                $guru = Guru :: where('id_guru',$id)->update ([
                'nama_guru' => $request -> Form_nama_guru,
                'mapel' => $request ->Form_mapel
                ]);
                if ($guru)
                {
                    Session :: flash('update','Data Berhasil Diubah!');
                }
                return redirect()->route('adm.guru.index');
            }
            
            Public function destroy($id)
            {
                $guru = Guru :: Find($id);
                $guru = delete();

                if($guru)
                {
                    Session :: flash ('delete', 'Data Berhasil Dihapus!');
                }
                return redirect()->route('adm.gutu.index');
            }
        }
      ?&gt;
      </pre>
      <h3>12. Mengisi Models</h3>
      <pre>
      use Has Factory;
      Protected $table = 'guru';
      Protected $PrimaryKey = 'id_guru';
      Protected $Fillable = ['nama_guru' , 'mapel'];</pre>

      <h3>13. Membuat Routes pada web.php</h3>
      <p>Bagian paling atas<p>
      <pre>use App\\Http\\Controller\\GuruController;</pre>

      <p>Route<p>
      <pre>
      Route :: get('/main', Function(){
      return view ('layout.main')
      });
      
      Route :: get('/admin/guru/index',[GuruController :: Class,'index'])->name('adm.guru.index');
      Route :: get('/admin/guru/create',[GuruController :: Class,'create'])->name('adm.guru.create');
      Route :: post('/admin/guru/store',[GuruController :: Class,'store'])->name('adm.guru.store');
      Route :: get('/admin/guru/destroy/{id}',[GuruController :: Class,'destroy'])->name('adm.guru.destroy');
      Route :: get('/admin/guru/edit/{id}',[GuruController :: Class,'edit'])->name('adm.guru.edit');
      Route :: post('/admin/guru/update/{id}',[GuruController :: Class,'update'])->name('adm.guru.update');
      </pre>

      <h3>14. Menambahkan tittle, judul, dan isi di layout pada main.blade.php</h3>
      <pre>
      tittle -> line 9 -> @yield('tittle')
      judul -> line 166 -> @yield('judul')
      isi -> line 178 -> @yield('isi')
      </pre>

    `;
  }
}
