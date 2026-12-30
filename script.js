const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D="Ar-Rahman|الرَّحْمَنُ|Maha Pengasih;Ar-Rahim|الرَّحِيمُ|Maha Penyayang;Al-Malik|الْمَلِكُ|Maha Merajai;Al-Quddus|الْقُدُّوسُ|Maha Suci;As-Salam|السَّلَامُ|Maha Memberi Keselamatan;Al-Mu'min|الْمُؤْمِنُ|Maha Memberi Keamanan;Al-Muhaimin|الْمُهَيْمِنُ|Maha Memelihara;Al-'Aziz|الْعَزِيزُ|Maha Perkasa;Al-Jabbar|الْجَبَّارُ|Maha Kuasa;Al-Mutakabbir|الْمُتَكَبِّرُ|Maha Megah;Al-Khaliq|الْخَالِقُ|Maha Pencipta;Al-Bari'|الْبَارِئُ|Maha Mengadakan;Al-Musawwir|الْمُصَوِّرُ|Maha Membentuk Rupa;Al-Ghaffar|الْغَفَّارُ|Maha Pengampun;Al-Qahhar|الْقَهَّارُ|Maha Memaksa;Al-Wahhab|الْوَهَّابُ|Maha Pemberi Karunia;Ar-Razzaq|الرَّزَّاقُ|Maha Pemberi Rezeki;Al-Fattah|الْفَتَّاحُ|Maha Pembuka;Al-'Alim|الْعَلِيمُ|Maha Mengetahui;Al-Qabid|الْقَابِضُ|Maha Menyempitkan;Al-Basit|الْبَاسِطُ|Maha Melapangkan;Al-Khafid|الْخَافِضُ|Maha Merendahkan;Ar-Rafi'|الرَّافِعُ|Maha Meninggikan;Al-Mu'izz|الْمُعِزُّ|Maha Memuliakan;Al-Muzill|الْمُذِلُّ|Maha Menghinakan;As-Sami'|السَّمِيعُ|Maha Mendengar;Al-Basir|الْبَصِيرُ|Maha Melihat;Al-Hakam|الْحَكَمُ|Maha Menetapkan;Al-'Adl|الْعَدْلُ|Maha Adil;Al-Latif|اللَّطِيفُ|Maha Lembut;Al-Khabir|الْخَبِيرُ|Maha Mengenal;Al-Halim|الْحَلِيمُ|Maha Penyantun;Al-'Azim|الْعَظِيمُ|Maha Agung;Al-Ghafur|الْغَفُورُ|Maha Memberi Ampunan;Asy-Syakur|الشَّكُورُ|Maha Mensyukuri;Al-'Aliyy|الْعَلِيُّ|Maha Tinggi;Al-Kabir|الْكَبِيرُ|Maha Besar;Al-Hafiz|الْحَفِيظُ|Maha Menjaga;Al-Muqit|الْمُقِيتُ|Maha Pemberi Kecukupan;Al-Hasib|الْحَسِيبُ|Maha Membuat Perhitungan;Al-Jalil|الْجَلِيلُ|Maha Mulia;Al-Karim|الْكَرِيمُ|Maha Pemurah;Ar-Raqib|الرَّقِيبُ|Maha Mengawasi;Al-Mujib|الْمُجِيبُ|Maha Mengabulkan;Al-Wasi'|الْوَاسِعُ|Maha Luas;Al-Hakim|الْحَكِيمُ|Maha Bijaksana;Al-Wadud|الْوَدُودُ|Maha Mengasihi;Al-Majiid|الْمَجِيدُ|Maha Mulia Lagi Terpuji;Al-Ba'its|الْبَاعِثُ|Maha Membangkitkan;Asy-Syahid|الشَّهِيدُ|Maha Menyaksikan;Al-Haqq|الْحَقُّ|Maha Benar;Al-Wakil|الْوَكِيلُ|Maha Mengurus Segala Urusan;Al-Qawiyy|الْقَوِيُّ|Maha Kuat;Al-Matin|الْمَتِينُ|Maha Kokoh;Al-Waliyy|الْوَلِيُّ|Maha Melindungi;Al-Hamid|الْحَمِيدُ|Maha Terpuji;Al-Muhsi|الْمُحْصِي|Maha Menghitung;Al-Mubdi'|الْمُبْدِئُ|Maha Memulai;Al-Mu'id|الْمُعِيدُ|Maha Mengembalikan;Al-Muhyi|الْمُحْيِي|Maha Menghidupkan;Al-Mumit|الْمُمِيتُ|Maha Mematikan;Al-Hayy|الْحَيُّ|Maha Hidup;Al-Qayyum|الْقَيُّومُ|Maha Berdiri Sendiri;Al-Wajid|الْوَاجِدُ|Maha Menemukan;Al-Maajid|الْمَاجِدُ|Maha Berkemuliaan;Al-Wahid|الْوَاحِدُ|Maha Esa;Al-Ahad|الْأَحَدُ|Maha Tunggal;As-Samad|الصَّمَدُ|Maha Dibutuhkan;Al-Qadir|الْقَادِرُ|Maha Menentukan;Al-Muqtadir|الْمُقْتَدِرُ|Maha Berkuasa;Al-Muqaddim|الْمُقَدِّمُ|Maha Mendahulukan;Al-Mu'akhkhir|الْمُؤَخِّرُ|Maha Mengakhirkan;Al-Awwal|الْأَوَّلُ|Maha Awal;Al-Akhir|الْآخِرُ|Maha Akhir;Az-Zahir|الظَّاهِرُ|Maha Nyata;Al-Batin|الْبَاطِنُ|Maha Tersembunyi;Al-Wali|الْوَالِي|Maha Memerintah;Al-Muta'ali|الْمُتَعَالِي|Maha Luhur;Al-Barr|الْبَرُّ|Maha Dermawan;At-Tawwab|التَّوَّابُ|Maha Penerima Tobat;Al-Muntaqim|الْمُنْتَقِمُ|Maha Pemberi Balasan;Al-'Afuww|الْعَفُوُّ|Maha Pemaaf;Ar-Ra'uf|الرَّءُوفُ|Maha Santun;Malikul Mulk|مَالِكُ الْمُلْكِ|Maha Penguasa Kerajaan;Dzul Jalali wal Ikram|ذُو الْجَلَالِ وَالْإِكْرَامِ|Pemilik Kebesaran dan Kemuliaan;Al-Muqsit|الْمُقْسِطُ|Maha Pemberi Keadilan;Al-Jami'|الْجَامِعُ|Maha Mengumpulkan;Al-Ghaniyy|الْغَنِيُّ|Maha Kaya;Al-Mughni|الْمُغْنِي|Maha Memberi Kekayaan;Al-Mani'|الْمَانِعُ|Maha Mencegah;Ad-Darr|الضَّارُّ|Maha Memberi Mudarat;An-Nafi'|النَّافِعُ|Maha Memberi Manfaat;An-Nur|النُّورُ|Maha Bercahaya;Al-Hadi|الْهَادِي|Maha Pemberi Petunjuk;Al-Badi'|الْبَدِيعُ|Maha Pencipta Tanpa Contoh;Al-Baqi|الْبَاقِي|Maha Kekal;Al-Warits|الْوَارِثُ|Maha Pewaris;Ar-Rasyid|الرَّشِيدُ|Maha Pandai;As-Sabur|الصَّبُورُ|Maha Sabar";
const N=D.split(';').map((x,i)=>{const a=x.split('|');return{n:i+1,l:a[0],a:a[1],i:a[2]}});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
$$('nav button').forEach(b=>b.onclick=()=>{$$('nav button').forEach(x=>x.classList.toggle('on',x===b));$$('.tab').forEach(t=>t.classList.toggle('on',t.id===b.dataset.t));scrollTo(0,0)});

/* DAFTAR */
function renderList(q=''){
  q=q.toLowerCase().trim();
  const l=N.filter(x=>!q||x.l.toLowerCase().includes(q)||x.i.toLowerCase().includes(q)||String(x.n)===q);
  $('#list').innerHTML=l.length?l.map(x=>`<div class="item"><span class="no">${x.n}</span><div><b>${esc(x.l)}</b><br><small>${esc(x.i)}</small></div><span class="ar">${x.a}</span></div>`).join(''):'<p style="color:var(--mut)">Tidak ditemukan.</p>';
}
$('#cari').oninput=e=>renderList(e.target.value);
renderList();

/* HAFALAN */
let hafal=store.get('ah_hafal',{}),cur=null,tampil=false;
function berikut(){
  const sisa=N.filter(x=>!hafal[x.n]);
  if(!sisa.length){cur=null;return}
  const pool=sisa.filter(x=>!cur||x.n!==cur.n);
  cur=(pool.length?pool:sisa)[Math.floor(Math.random()*(pool.length?pool.length:sisa.length))];
  tampil=false;
}
function renderHafal(){
  const k=Object.keys(hafal).length;
  $('#hProg').textContent=`${k} dari 99 sudah hafal`;$('#hBar').style.width=k/99*100+'%';
  if(!cur){
    $('#hNo').textContent='';$('#hAr').textContent='🎉';
    $('#hIsi').innerHTML='<b>Semua nama sudah Anda hafal.</b>';
    return;
  }
  $('#hNo').textContent='Nama ke-'+cur.n;$('#hAr').textContent=cur.a;
  $('#hIsi').innerHTML=tampil?`<b>${esc(cur.l)}</b><br>${esc(cur.i)}`:'<span style="color:var(--mut)">Ucapkan dulu, lalu tekan "Lihat arti".</span>';
}
$('#hLihat').onclick=()=>{if(cur){tampil=true;renderHafal()}};
$('#hLanjut').onclick=()=>{berikut();renderHafal()};
$('#hBisa').onclick=()=>{if(cur){hafal[cur.n]=1;store.set('ah_hafal',hafal);berikut();renderHafal()}};
$('#hReset').onclick=()=>{hafal={};store.set('ah_hafal',hafal);cur=null;berikut();renderHafal()};
berikut();renderHafal();

/* KUIS */
let q={i:0,s:0,list:[]};
function mulai(){q={i:0,s:0,list:shuf(N).slice(0,10)};soal()}
function soal(){
  const box=$('#kuisIsi');
  if(q.i>=10){
    box.innerHTML=`<div class="card center"><h2 style="margin-bottom:6px">Skor ${q.s} dari 10</h2><p style="color:var(--mut)">${q.s>=8?'Luar biasa!':q.s>=5?'Bagus, terus berlatih.':'Ayo ulangi, pasti bisa.'}</p><div class="btns"><button class="btn" id="ulang">Main lagi</button></div></div>`;
    $('#ulang').onclick=mulai;return;
  }
  const it=q.list[q.i],seen=new Set([it.i]),salah=[];
  for(const x of shuf(N)){if(salah.length===3)break;if(!seen.has(x.i)){seen.add(x.i);salah.push(x)}}
  const opsi=shuf([it,...salah]);
  box.innerHTML=`<div class="card"><small style="color:var(--mut)">Soal ${q.i+1} dari 10</small><div class="prog"><i style="width:${q.i*10}%"></i></div><div class="center"><div class="ar big">${it.a}</div><b>${esc(it.l)}</b></div><p style="margin-top:10px">Apa arti nama ini?</p>${opsi.map(o=>`<button class="ans" data-n="${o.n}">${esc(o.i)}</button>`).join('')}<div class="btns" id="nx" hidden><button class="btn" id="lanjut">Lanjut</button></div></div>`;
  $$('.ans').forEach(b=>b.onclick=()=>{
    const ok=+b.dataset.n===it.n;if(ok)q.s++;
    $$('.ans').forEach(x=>{x.disabled=true;if(+x.dataset.n===it.n)x.classList.add('ok')});
    if(!ok)b.classList.add('no');
    $('#nx').hidden=false;$('#lanjut').onclick=()=>{q.i++;soal()};
  });
}
mulai();

/* TASBIH */
const TS=[
{n:'Subhanallah',a:'سُبْحَانَ اللَّهِ',t:33},
{n:'Alhamdulillah',a:'الْحَمْدُ لِلَّهِ',t:33},
{n:'Allahu Akbar',a:'اللَّهُ أَكْبَرُ',t:33},
{n:'Tahlil',a:'لَا إِلَهَ إِلَّا اللَّهُ',t:100},
{n:'Istighfar',a:'أَسْتَغْفِرُ اللَّهَ',t:100},
{n:'Shalawat',a:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',t:100},
{n:'Hawqalah',a:'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',t:100},
{n:'Tasbih penutup',a:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',t:100},
{n:'Penyempurna 100',a:'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',t:1},
{n:'Bebas',a:'',t:0}
];
const PK=[0,1,2,8];
let T=Object.assign({c:{},h:{},tg:{},getar:1,suara:0},store.get('ah_ts',{})),ti=0,pi=-1,ac;
const hari=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const tgt=p=>T.tg[p.n]||p.t;
const simpanT=()=>store.set('ah_ts',T);
function toast(t){let e=$('#toast');if(!e){e=document.createElement('div');e.id='toast';e.setAttribute('role','status');e.style.cssText='position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);background:var(--deep);color:#fff;padding:11px 16px;border-radius:10px;max-width:90%;z-index:9';document.body.appendChild(e)}e.textContent=t;e.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.display='none',3500)}
function klik(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.value=.05;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.04)}catch{}}
function renderTs(){
  const p=TS[ti],c=T.c[p.n]||0,g=tgt(p);
  $('#tsChip').innerHTML=TS.map((x,i)=>`<button class="chip${i===ti?' on':''}" data-i="${i}">${esc(x.n)}</button>`).join('');
  $$('#tsChip .chip').forEach(b=>b.onclick=()=>{ti=+b.dataset.i;pi=-1;renderTs()});
  $('#tsAr').textContent=p.a;$('#tsTap').textContent=c;$('#tsTarget').value=T.tg[p.n]||'';
  $('#tsBar').style.width=(g?Math.min(100,c/g*100):0)+'%';
  $('#tsTgt').textContent=g?(c>=g?'Target '+g+' tercapai':'Target '+g+'x'):'Tanpa target';
  $('#tsInfo').textContent=pi>=0?`Paket setelah salat: langkah ${pi+1} dari ${PK.length}`:'';
  $('#tsGetar').textContent='Getar: '+(T.getar?'Nyala':'Mati');$('#tsSuara').textContent='Suara: '+(T.suara?'Nyala':'Mati');
  const hd=T.h[hari()]||{},ks=Object.keys(hd);
  $('#tsHari').innerHTML=ks.length?ks.map(k=>`<div class="item"><span>${esc(k)}</span><b style="margin-left:auto">${hd[k]}</b></div>`).join(''):'<p style="color:var(--mut);margin-top:6px">Belum ada hitungan hari ini.</p>';
}
$('#tsTap').onclick=()=>{
  const p=TS[ti],n=p.n;T.c[n]=(T.c[n]||0)+1;
  const d=hari();T.h[d]=T.h[d]||{};T.h[d][n]=(T.h[d][n]||0)+1;
  const g=tgt(p),done=g&&T.c[n]===g;
  if(T.getar&&navigator.vibrate)navigator.vibrate(done?[200,80,200]:15);
  if(T.suara)klik();
  if(done&&pi>=0){
    if(pi<PK.length-1){pi++;ti=PK[pi];T.c[TS[ti].n]=0;toast('Lanjut: '+TS[ti].n)}else{pi=-1;toast('Paket dzikir selesai')}
  }else if(done)toast('Target '+g+' tercapai');
  simpanT();renderTs();
};
$('#tsUndo').onclick=()=>{const n=TS[ti].n;if(T.c[n]>0){T.c[n]--;const h=T.h[hari()];if(h&&h[n]>0)h[n]--;simpanT();renderTs()}};
$('#tsReset').onclick=()=>{T.c[TS[ti].n]=0;simpanT();renderTs()};
$('#tsTarget').onchange=e=>{const v=Math.floor(+e.target.value);if(v>0)T.tg[TS[ti].n]=v;else delete T.tg[TS[ti].n];simpanT();renderTs()};
$('#tsGetar').onclick=()=>{T.getar=T.getar?0:1;simpanT();renderTs()};
$('#tsSuara').onclick=()=>{T.suara=T.suara?0:1;simpanT();renderTs();if(T.suara)klik()};
$('#tsPaket').onclick=()=>{pi=0;ti=PK[0];T.c[TS[ti].n]=0;simpanT();renderTs();toast('Mulai: '+TS[ti].n)};
renderTs();

/* HADIS */
const HD=[
{k:'Niat',a:'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',i:'Sesungguhnya setiap amal tergantung niatnya, dan setiap orang mendapat sesuai apa yang ia niatkan.',s:'HR. Bukhari dan Muslim'},
{k:'Agama',a:'الدِّينُ النَّصِيحَةُ',i:'Agama itu adalah nasihat.',s:'HR. Muslim'},
{k:'Lisan',a:'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',i:'Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam.',s:'HR. Bukhari dan Muslim'},
{k:'Iman',a:'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',i:'Tidak sempurna iman salah seorang dari kalian hingga ia mencintai untuk saudaranya apa yang ia cintai untuk dirinya.',s:'HR. Bukhari dan Muslim'},
{k:'Akhlak',a:'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',i:'Muslim adalah orang yang kaum muslimin selamat dari lisan dan tangannya.',s:'HR. Bukhari dan Muslim'},
{k:'Ilmu',a:'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',i:'Sebaik-baik kalian adalah orang yang belajar Al-Qur\'an dan mengajarkannya.',s:'HR. Bukhari'},
{k:'Ilmu',a:'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ',i:'Barang siapa menempuh jalan untuk mencari ilmu, Allah mudahkan baginya jalan menuju surga.',s:'HR. Muslim'},
{k:'Sedekah',a:'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ صَدَقَةٌ',i:'Senyummu di hadapan saudaramu adalah sedekah.',s:'HR. Tirmidzi'},
{k:'Ibadah',a:'الطُّهُورُ شَطْرُ الْإِيمَانِ',i:'Bersuci adalah separuh dari iman.',s:'HR. Muslim'},
{k:'Sedekah',a:'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',i:'Kata-kata yang baik adalah sedekah.',s:'HR. Bukhari dan Muslim'},
{k:'Akhlak',a:'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',i:'Orang kuat bukanlah yang menang bergulat, tetapi yang mampu menguasai dirinya ketika marah.',s:'HR. Bukhari dan Muslim'},
{k:'Akhlak',a:'لَا تَغْضَبْ',i:'Jangan marah.',s:'HR. Bukhari'},
{k:'Akhlak',a:'مَنْ لَا يَرْحَمْ لَا يُرْحَمْ',i:'Siapa yang tidak menyayangi, ia tidak akan disayangi.',s:'HR. Bukhari dan Muslim'},
{k:'Amal',a:'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',i:'Amal yang paling dicintai Allah adalah yang terus-menerus dikerjakan, meskipun sedikit.',s:'HR. Bukhari dan Muslim'},
{k:'Persaudaraan',a:'الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا',i:'Seorang mukmin bagi mukmin lainnya bagaikan bangunan yang saling menguatkan.',s:'HR. Bukhari dan Muslim'},
{k:'Kebaikan',a:'مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ',i:'Barang siapa menunjukkan kepada kebaikan, ia mendapat pahala seperti pelakunya.',s:'HR. Muslim'},
{k:'Takwa',a:'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ',i:'Bertakwalah kepada Allah di mana pun engkau berada, iringilah keburukan dengan kebaikan yang akan menghapusnya, dan bergaullah dengan manusia dengan akhlak yang baik.',s:'HR. Tirmidzi'},
{k:'Akhlak',a:'مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ',i:'Di antara tanda baiknya keislaman seseorang adalah meninggalkan hal yang tidak bermanfaat baginya.',s:'HR. Tirmidzi'},
{k:'Tanggung jawab',a:'كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ',i:'Setiap kalian adalah pemimpin dan akan dimintai pertanggungjawaban atas yang dipimpinnya.',s:'HR. Bukhari dan Muslim'},
{k:'Akhlak',a:'الْحَيَاءُ مِنَ الْإِيمَانِ',i:'Malu adalah bagian dari iman.',s:'HR. Bukhari dan Muslim'},
{k:'Akhlak',a:'إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ',i:'Sesungguhnya Allah itu indah dan menyukai keindahan.',s:'HR. Muslim'},
{k:'Doa',a:'الدُّعَاءُ هُوَ الْعِبَادَةُ',i:'Doa adalah ibadah.',s:'HR. Tirmidzi dan Abu Dawud'},
{k:'Dzikir',a:'أَفْضَلُ الذِّكْرِ لَا إِلَهَ إِلَّا اللَّهُ',i:'Dzikir yang paling utama adalah laa ilaaha illallaah.',s:'HR. Tirmidzi dan Ibnu Majah'},
{k:'Sedekah',a:'الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى',i:'Tangan yang di atas (memberi) lebih baik daripada tangan yang di bawah (meminta).',s:'HR. Bukhari dan Muslim'}
];
let fav=store.get('ah_fav',{}),hf=false;
const kartuHd=(x,n,bintang)=>`<div class="card hd">${bintang?`<button class="star" data-n="${n}" aria-label="Tandai favorit">${fav[n]?'★':'☆'}</button>`:''}<div class="ar" style="font-size:1.6rem;margin-top:${bintang?14:0}px">${x.a}</div><p style="margin:6px 0">${esc(x.i)}</p><span class="tag">${esc(x.k)}</span> <small style="color:var(--mut)">${esc(x.s)}</small></div>`;
function renderHd(){
  const hi=Math.floor(Date.now()/864e5)%HD.length;
  $('#hHari').innerHTML='<small style="color:var(--mut)">Hadis hari ini</small>'+kartuHd(HD[hi],hi,false).replace('class="card hd"','style="margin:6px 0 0"');
  const q=$('#hCari').value.toLowerCase().trim();
  const l=HD.map((x,n)=>({x,n})).filter(o=>(!hf||fav[o.n])&&(!q||(o.x.i+o.x.k+o.x.s).toLowerCase().includes(q)));
  $('#hList').innerHTML=l.length?l.map(o=>kartuHd(o.x,o.n,true)).join(''):'<p style="color:var(--mut)">Tidak ada hadis.</p>';
  $$('#hList .star').forEach(b=>b.onclick=()=>{const n=b.dataset.n;if(fav[n])delete fav[n];else fav[n]=1;store.set('ah_fav',fav);renderHd()});
  $('#hSemua').classList.toggle('on',!hf);$('#hFav').classList.toggle('on',hf);
}
$('#hCari').oninput=renderHd;$('#hSemua').onclick=()=>{hf=false;renderHd()};$('#hFav').onclick=()=>{hf=true;renderHd()};
renderHd();

/* KISAH NABI (KUIS) */
const NB=[
["Siapa nabi pertama yang diciptakan Allah dari tanah?",["Nabi Adam","Nabi Nuh","Nabi Idris","Nabi Ibrahim"],0,"Nabi Adam diciptakan dari tanah dan tinggal di surga bersama Hawa. Setelah melanggar larangan Allah, ia bertobat dan diturunkan ke bumi."],
["Siapa nabi yang membuat kapal besar sebelum banjir melanda kaumnya?",["Nabi Yunus","Nabi Nuh","Nabi Hud","Nabi Luth"],1,"Nabi Nuh berdakwah sangat lama. Orang yang beriman naik ke kapal buatannya atas perintah Allah, sedangkan kaum yang ingkar ditenggelamkan."],
["Nabi manakah yang digelari Khalilullah (kekasih Allah)?",["Nabi Musa","Nabi Isa","Nabi Ibrahim","Nabi Dawud"],2,"Nabi Ibrahim teguh dalam tauhid. Ketika kaumnya membakarnya, Allah menjadikan api itu dingin dan menyelamatkannya."],
["Siapa nabi yang bersama putranya meninggikan fondasi Ka'bah?",["Nabi Ibrahim","Nabi Musa","Nabi Dawud","Nabi Yusuf"],0,"Nabi Ibrahim dan Nabi Ismail meninggikan dasar Ka'bah sambil berdoa agar amal mereka diterima Allah."],
["Nabi manakah yang dimasukkan ke dalam sumur oleh saudara-saudaranya?",["Nabi Yusuf","Nabi Yahya","Nabi Ayyub","Nabi Harun"],0,"Nabi Yusuf dibuang karena iri hati saudaranya, lalu menjadi pejabat tinggi di Mesir dan memaafkan mereka."],
["Siapa ayah Nabi Yusuf yang bersabar saat kehilangan putranya?",["Nabi Ishaq","Nabi Ya'qub","Nabi Ismail","Nabi Zakariya"],1,"Nabi Ya'qub tetap bersabar dan berharap kepada Allah hingga akhirnya bertemu kembali dengan Yusuf."],
["Nabi yang ditelan ikan besar dan berdoa dalam kegelapan adalah...",["Nabi Yunus","Nabi Nuh","Nabi Syu'aib","Nabi Idris"],0,"Di perut ikan, Nabi Yunus bertasbih dan memohon ampun kepada Allah, lalu ia diselamatkan."],
["Nabi yang terkenal sangat sabar menghadapi sakit dan kehilangan adalah...",["Nabi Sulaiman","Nabi Ayyub","Nabi Hud","Nabi Shalih"],1,"Nabi Ayyub diuji dengan sakit dan hilangnya harta, tetapi tetap bersabar dan berdoa hingga Allah menyembuhkannya."],
["Siapa nabi yang tongkatnya dapat membelah laut?",["Nabi Isa","Nabi Musa","Nabi Dawud","Nabi Yahya"],1,"Nabi Musa memimpin Bani Israil lari dari Firaun. Atas perintah Allah laut terbelah, dan Firaun beserta pasukannya tenggelam."],
["Siapa saudara Nabi Musa yang juga menjadi nabi dan membantunya berdakwah?",["Nabi Harun","Nabi Ilyas","Nabi Zakariya","Nabi Luth"],0,"Nabi Harun mendampingi Nabi Musa menghadapi Firaun dan membimbing Bani Israil."],
["Kitab Zabur diturunkan kepada nabi...",["Nabi Dawud","Nabi Musa","Nabi Isa","Nabi Muhammad"],0,"Nabi Dawud dikenal bersuara indah ketika bertasbih dan mengalahkan Jalut dalam peperangan."],
["Siapa raja yang dikalahkan Nabi Dawud dalam peperangan?",["Firaun","Jalut","Qarun","Abrahah"],1,"Dengan pertolongan Allah, Dawud yang masih muda mengalahkan Jalut, pemimpin pasukan yang kuat."],
["Nabi yang dikaruniai kemampuan memahami bahasa hewan adalah...",["Nabi Sulaiman","Nabi Yunus","Nabi Idris","Nabi Hud"],0,"Nabi Sulaiman, putra Dawud, adalah raja yang adil. Ia juga berkisah dengan Ratu Balqis dari negeri Saba."],
["Nabi manakah yang lahir tanpa ayah dan menerima kitab Injil?",["Nabi Yahya","Nabi Isa","Nabi Ayyub","Nabi Yusuf"],1,"Nabi Isa lahir dari Maryam atas kehendak Allah dan berdakwah kepada Bani Israil."],
["Mukjizat unta betina diberikan kepada kaum Tsamud melalui nabi...",["Nabi Shalih","Nabi Luth","Nabi Hud","Nabi Harun"],0,"Unta Nabi Shalih keluar dari batu. Kaumnya malah menyembelihnya, sehingga azab menimpa mereka."],
["Nabi yang kaumnya diazab karena perbuatan keji adalah...",["Nabi Luth","Nabi Ya'qub","Nabi Ishaq","Nabi Idris"],0,"Nabi Luth menasihati kaumnya agar meninggalkan perbuatan keji, tetapi mereka menolak. Luth dan pengikutnya yang beriman diselamatkan."],
["Kaum Madyan dinasihati agar tidak curang menakar dan menimbang oleh nabi...",["Nabi Syu'aib","Nabi Zakariya","Nabi Nuh","Nabi Ilyas"],0,"Nabi Syu'aib mengajak kaum Madyan berlaku jujur dalam berdagang dan beriman kepada Allah."],
["Nabi Hud diutus kepada kaum...",["'Ad","Tsamud","Madyan","Quraisy"],0,"Kaum 'Ad kuat dan membangun bangunan tinggi, tetapi menolak Nabi Hud sehingga dihancurkan angin kencang."],
["Nabi Zakariya yang berdoa memohon keturunan dikaruniai putra bernama...",["Yahya","Ismail","Harun","Yusuf"],0,"Di usia senja, Nabi Zakariya berdoa dengan lirih, lalu Allah mengaruniakan putra bernama Yahya."],
["Berapa jumlah nabi dan rasul yang disebut namanya dalam Al-Qur'an?",["25","99","12","40"],0,"Dua puluh lima nabi dan rasul disebut namanya di dalam Al-Qur'an dan wajib diimani."],
["Di manakah Nabi Muhammad pertama kali menerima wahyu?",["Gua Hira","Gua Tsur","Padang Arafah","Masjid Nabawi"],0,"Di Gua Hira beliau menerima wahyu pertama, yaitu awal surah Al-'Alaq, melalui Malaikat Jibril."],
["Di gua manakah Nabi Muhammad bersembunyi bersama Abu Bakar saat hijrah?",["Gua Hira","Gua Tsur","Gua Kahfi","Gua Uhud"],1,"Mereka bersembunyi di Gua Tsur dari kejaran kaum Quraisy sebelum melanjutkan perjalanan ke Madinah."],
["Ke kota manakah Nabi Muhammad berhijrah dari Makkah?",["Thaif","Damaskus","Madinah","Yerusalem"],2,"Di Madinah Nabi membangun masyarakat Islam bersama kaum Muhajirin dan Anshar."],
["Manakah yang termasuk rasul Ulul Azmi?",["Nabi Yunus","Nabi Zakariya","Nabi Ayyub","Nabi Musa"],3,"Ulul Azmi adalah rasul-rasul yang teguh dan sabar: Nuh, Ibrahim, Musa, Isa, dan Muhammad."],
["Nabi Idris dikenal dalam Al-Qur'an sebagai nabi yang...",["Jujur dan sabar","Ahli membuat kapal","Raja yang adil","Penafsir mimpi"],0,"Al-Qur'an menyebut Nabi Idris sebagai orang yang sangat jujur dan nabi yang diangkat ke tempat yang tinggi."]
];
let nb={i:0,s:0,l:[]};
function nbMulai(){nb={i:0,s:0,l:shuf(NB).slice(0,10)};nbSoal()}
function nbSoal(){
  const box=$('#nbIsi');
  if(nb.i>=10){
    box.innerHTML=`<div class="card center"><h2 style="margin-bottom:6px">Skor ${nb.s} dari 10</h2><p style="color:var(--mut)">${nb.s>=8?'Luar biasa!':nb.s>=5?'Bagus, terus belajar kisah para nabi.':'Ayo ulangi, pasti bisa.'}</p><div class="btns"><button class="btn" id="nbUlang">Main lagi</button></div></div>`;
    $('#nbUlang').onclick=nbMulai;return;
  }
  const it=nb.l[nb.i],ops=shuf(it[1].map((t,j)=>({t,ok:j===it[2]})));
  box.innerHTML=`<div class="card"><small style="color:var(--mut)">Soal ${nb.i+1} dari 10</small><div class="prog"><i style="width:${nb.i*10}%"></i></div><p style="font-weight:600;margin-top:6px">${esc(it[0])}</p>${ops.map((o,j)=>`<button class="ans" data-j="${j}">${esc(o.t)}</button>`).join('')}<div id="nbExp"></div><div class="btns" id="nbNx" hidden><button class="btn" id="nbLanjut">Lanjut</button></div></div>`;
  $$('#nbIsi .ans').forEach(b=>b.onclick=()=>{
    const ok=ops[+b.dataset.j].ok;if(ok)nb.s++;
    $$('#nbIsi .ans').forEach(x=>{x.disabled=true;if(ops[+x.dataset.j].ok)x.classList.add('ok')});
    if(!ok)b.classList.add('no');
    $('#nbExp').innerHTML=`<div class="exp"><b>Kisah singkat:</b> ${esc(it[3])}</div>`;
    $('#nbNx').hidden=false;$('#nbLanjut').onclick=()=>{nb.i++;nbSoal()};
  });
}
nbMulai();
