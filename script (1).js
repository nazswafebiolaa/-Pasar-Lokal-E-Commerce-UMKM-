var rp=function(n){return "Rp"+Math.round(n).toLocaleString("id-ID")};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var JENIS=["Bahan baku","Kemasan","Pengiriman","Gaji karyawan","Listrik & air","Sewa tempat","Pemasaran","Peralatan","Lainnya"];
var newImg="";
var colors=["#1f3a5f","#8a5a14","#2f7d5b","#8b3a62","#4b5fa8","#a5532a"];
var seed={products:[
{id:1,name:"Keripik Tempe Renyah",price:18000,cost:11000,stock:40},
{id:2,name:"Kopi Robusta Gayo 250 g",price:55000,cost:36000,stock:25},
{id:3,name:"Batik Tulis Sapu Tangan",price:75000,cost:48000,stock:12},
{id:4,name:"Sambal Roa Botol",price:32000,cost:20000,stock:4},
{id:5,name:"Tas Anyaman Pandan",price:95000,cost:60000,stock:8}],
tx:[{id:1,date:"2026-11-10",type:"sale",desc:"Penjualan awal",amount:180000,hpp:110000,awal:true,items:[{id:1,n:"Keripik Tempe Renyah",q:10,p:18000,c:11000}]},
{id:2,date:"2026-11-12",type:"exp",desc:"Biaya kemasan",jenis:"Kemasan",vendor:"Toko Plastik Maju",metode:"Tunai",nota:"NT-001",qty:3,unit:15000,note:"Plastik klip ukuran sedang",amount:45000},
{id:3,date:"2026-11-15",type:"sale",desc:"Penjualan online",amount:330000,hpp:208000,awal:true,items:[{id:3,n:"Batik Tulis Sapu Tangan",q:1,p:75000,c:48000},{id:4,n:"Sambal Roa Botol",q:5,p:32000,c:20000},{id:5,n:"Tas Anyaman Pandan",q:1,p:95000,c:60000}]}]};
function svg(s){return "data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'>"+s+"</svg>")}
var IMG={
1:svg("<rect width='400' height='300' fill='#f4e2b8'/><ellipse cx='200' cy='190' rx='150' ry='60' fill='#fff'/><ellipse cx='200' cy='185' rx='120' ry='44' fill='#f1ede4'/><g fill='#c98b3c' stroke='#8a5a1c' stroke-width='3'><rect x='120' y='120' width='70' height='46' rx='10' transform='rotate(-18 155 143)'/><rect x='190' y='105' width='76' height='48' rx='10' transform='rotate(12 228 129)'/><rect x='150' y='150' width='80' height='48' rx='10' transform='rotate(4 190 174)'/><rect x='235' y='150' width='64' height='42' rx='10' transform='rotate(-14 267 171)'/></g><g fill='#7a4a14'><circle cx='140' cy='135' r='4'/><circle cx='168' cy='150' r='3'/><circle cx='220' cy='125' r='4'/><circle cx='250' cy='138' r='3'/><circle cx='180' cy='168' r='4'/><circle cx='275' cy='165' r='3'/></g>"),
2:svg("<rect width='400' height='300' fill='#d8c3a5'/><path d='M140 60h120l16 30v170a14 14 0 0 1-14 14H138a14 14 0 0 1-14-14V90z' fill='#4a2f22'/><rect x='124' y='56' width='152' height='18' rx='4' fill='#33201a'/><rect x='146' y='130' width='108' height='86' rx='8' fill='#f3e7d3'/><text x='200' y='166' font-size='20' font-weight='700' text-anchor='middle' fill='#4a2f22' font-family='sans-serif'>GAYO</text><text x='200' y='194' font-size='13' text-anchor='middle' fill='#4a2f22' font-family='sans-serif'>Robusta 250 g</text><g fill='#6b4330' stroke='#33201a' stroke-width='2'><ellipse cx='82' cy='240' rx='20' ry='13' transform='rotate(-25 82 240)'/><ellipse cx='320' cy='248' rx='20' ry='13' transform='rotate(20 320 248)'/><ellipse cx='345' cy='215' rx='20' ry='13' transform='rotate(-40 345 215)'/><ellipse cx='55' cy='205' rx='20' ry='13' transform='rotate(35 55 205)'/></g>"),
3:svg("<rect width='400' height='300' fill='#d9dfea'/><g transform='rotate(-8 200 150)'><rect x='100' y='50' width='200' height='200' rx='6' fill='#1f3a5f'/><rect x='112' y='62' width='176' height='176' fill='none' stroke='#e0a526' stroke-width='3'/><g fill='none' stroke='#e0a526' stroke-width='3'><circle cx='200' cy='150' r='46'/><circle cx='200' cy='150' r='26'/><path d='M200 104v-30M200 196v30M154 150h-30M246 150h30'/></g><g fill='#e0a526'><circle cx='140' cy='100' r='7'/><circle cx='260' cy='100' r='7'/><circle cx='140' cy='200' r='7'/><circle cx='260' cy='200' r='7'/><circle cx='200' cy='150' r='8'/></g></g>"),
4:svg("<rect width='400' height='300' fill='#f0d2c6'/><rect x='150' y='50' width='100' height='34' rx='6' fill='#2b2b2b'/><path d='M144 84h112v14q16 12 16 34v100a20 20 0 0 1-20 20H148a20 20 0 0 1-20-20V132q0-22 16-34z' fill='#b3261e'/><path d='M144 84h112v14q16 12 16 34v6H128v-6q0-22 16-34z' fill='#d9d3c7' opacity='.55'/><rect x='146' y='160' width='108' height='64' rx='6' fill='#f7efe0'/><text x='200' y='190' font-size='18' font-weight='700' text-anchor='middle' fill='#8c1d17' font-family='sans-serif'>SAMBAL</text><text x='200' y='212' font-size='18' font-weight='700' text-anchor='middle' fill='#8c1d17' font-family='sans-serif'>ROA</text><g fill='#e0a526'><circle cx='170' cy='130' r='4'/><circle cx='215' cy='140' r='3'/><circle cx='235' cy='126' r='4'/></g>"),
5:svg("<rect width='400' height='300' fill='#d6e4d3'/><path d='M140 120q0-80 60-80t60 80' fill='none' stroke='#8a6a2c' stroke-width='12' stroke-linecap='round'/><path d='M100 120h200l-18 140a14 14 0 0 1-14 12H132a14 14 0 0 1-14-12z' fill='#d1ad62'/><g stroke='#a8863f' stroke-width='4'><path d='M120 150h160M116 180h168M121 210h158M124 240h152'/><path d='M140 120l-6 150M170 120l-4 150M200 120v150M230 120l4 150M260 120l6 150'/></g><rect x='100' y='120' width='200' height='14' rx='4' fill='#8a6a2c'/>")};
seed.products.forEach(function(p){p.img=IMG[p.id]});
var S;
try{S=JSON.parse(localStorage.getItem("umkm-state"))}catch(e){S=null}
if(!S||!S.products)S=JSON.parse(JSON.stringify(seed));
S.products.forEach(function(p){var o=seed.products.find(function(x){return x.id==p.id});if(!p.img&&o&&o.name==p.name)p.img=IMG[p.id]});
function fixTx(t){
 if(t.type!="sale"||t.items)return;
 var sd=seed.tx.find(function(x){return x.id==t.id&&x.amount==t.amount&&x.hpp==t.hpp&&x.items});
 if(sd){t.items=JSON.parse(JSON.stringify(sd.items));t.awal=true;return}
 var m=/^Pesanan online: (.+)$/.exec(t.desc||"");if(!m)return;
 var its=[],ok=true;
 m[1].split(", ").forEach(function(s){var x=/^(.+) ×(\d+)$/.exec(s),p=x&&S.products.find(function(q){return q.name==x[1]});if(!p){ok=false;return}its.push({id:p.id,n:p.name,q:+x[2],p:p.price,c:p.cost})});
 var a=its.reduce(function(s,i){return s+i.p*i.q},0),h=its.reduce(function(s,i){return s+i.c*i.q},0);
 if(ok&&its.length&&a==t.amount&&h==t.hpp)t.items=its}
if(!S.log)S.log=[];
S.tx.forEach(fixTx);
var cart={},tab="toko";
function save(){try{localStorage.setItem("umkm-state",JSON.stringify(S))}catch(e){}}
function toast(m){var t=document.getElementById("toast");t.textContent=m;t.className="show";clearTimeout(toast.h);toast.h=setTimeout(function(){t.className=""},2200)}
function nid(a){return a.reduce(function(m,x){return Math.max(m,x.id)},0)+1}
function today(){return new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)}
function pic(p,i,cls){return p.img?'<img class="'+(cls||'pimg')+'" alt="'+esc(p.name)+'" src="'+p.img+'">':'<div class="'+(cls||'mark')+'" style="background:'+colors[i%6]+'">'+esc(p.name[0])+'</div>'}
function shrink(f,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(im.width,im.height),c=document.createElement("canvas");c.width=c.height=360;c.getContext("2d").drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,360,360);cb(c.toDataURL("image/jpeg",.75))};im.onerror=function(){toast("File bukan gambar yang valid")};im.src=r.result};r.readAsDataURL(f)}
var F={j:"",a:"",b:""},lastOrder=null,METODE=["Tunai","Transfer bank","QRIS / e-wallet"];
var CC=null;
function fallbackPrint(m){document.body.className=m=="ps"?"ps":"";try{window.print()}catch(e){toast("Cetak diblokir browser. Buka situs di tab sendiri lalu tekan Ctrl+P")}}
function recDoc(title,body,w){var mm=w==58?48:72;return '<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>'+esc(title)+'</title><style>@page{margin:4mm}body{font:12px/1.45 monospace;color:#000;background:#fff;width:'+mm+'mm;margin:0 auto;padding:6px}h1{font-size:15px;text-align:center;margin:0}p{margin:2px 0;text-align:center}p.h{font-weight:bold;text-align:left;margin-top:4px}.r{display:flex;justify-content:space-between;gap:6px}.r span:first-child{flex:1;word-break:break-word}.r.b{font-weight:bold}hr{border:0;border-top:1px dashed #000;margin:6px 0}</style></head><body><h1>Pasar Lokal</h1>'+body+'<hr><p>Terima kasih</p></body></html>'}
function R(l,v,b){return '<div class="r'+(b?' b':'')+'"><span>'+l+'</span><span>'+v+'</span></div>'}
function strukBody(o){
 return '<p>Struk pesanan '+o.no+'</p><p>'+o.date+'</p>'+(o.batal?'<p><b>*** DIBATALKAN ***</b></p>':'')+'<hr>'+o.items.map(function(i){return '<div>'+esc(i.n)+'</div>'+R(i.q+' × '+rp(i.p),rp(i.p*i.q))}).join("")+'<hr>'+R("TOTAL",rp(o.total),1)}
function lapBody(){
 var all=S.tx.filter(function(t){return t.type=="sale"&&inP(t)}),ok=all.filter(function(t){return !t.batal}).sort(function(a,b){return -byDateDesc(a,b)});
 var ex=S.tx.filter(function(t){return t.type=="exp"&&inP(t)}).sort(function(a,b){return -byDateDesc(a,b)});
 var rev=sm(ok,"amount"),hpp=sm(ok,"hpp"),op=sm(ex,"amount"),net=rev-hpp-op,cats={};
 ex.forEach(function(t){var j=t.jenis||"Lainnya";cats[j]=(cats[j]||0)+t.amount});
 var inv=S.products.reduce(function(s,p){return s+p.stock*p.cost},0);
 return '<p>LAPORAN KEUANGAN</p><p>Periode: '+(F.a||F.b?(F.a||"awal")+" s.d. "+(F.b||"sekarang"):"Semua tanggal")+'</p><p>Dicetak: '+today()+'</p><hr><p class="h">PEMASUKAN</p>'+
  (ok.map(function(t){return R(t.date.slice(5)+" "+(t.items?"PSN-"+String(t.id).padStart(4,"0"):esc(t.desc)),rp(t.amount))}).join("")||'<p>Belum ada penjualan</p>')+
  R("Total pemasukan ("+ok.length+" pesanan)",rp(rev),1)+R("HPP","- "+rp(hpp))+R("LABA KOTOR",rp(rev-hpp),1)+'<hr><p class="h">BIAYA OPERASIONAL</p>'+
  (ex.map(function(t){return R(t.date.slice(5)+" "+esc(t.desc)+(t.vendor?" ("+esc(t.vendor)+")":""),rp(t.amount))}).join("")||'<p>Belum ada biaya</p>')+
  (ex.length?'<p class="h">Rekap per jenis</p>'+Object.keys(cats).sort(function(a,b){return cats[b]-cats[a]}).map(function(j){return R(esc(j),rp(cats[j]))}).join(""):"")+
  R("Total biaya",rp(op),1)+'<hr>'+R("LABA BERSIH",rp(net),1)+'<hr>'+R("Pesanan dibatalkan",all.length-ok.length)+R("Nilai persediaan",rp(inv))}
var OV=null,OVW=80,OVFN=null;
function refreshPreview(){document.getElementById("ovf").srcdoc=OVFN(OVW)}
function openPreview(title,fn){
 OVFN=fn;
 if(!OV){
  OV=document.createElement("div");OV.className="ov";
  OV.innerHTML='<div class="ovbox" role="dialog" aria-modal="true" aria-labelledby="ovt"><div class="ovbar"><b id="ovt"></b><span class="ovact"><select id="ovw" aria-label="Lebar kertas"><option value="80">Kertas 80 mm</option><option value="58">Kertas 58 mm</option></select><button class="btn" id="ovp">Cetak</button><button class="btn alt" id="ovd">Unduh</button><button class="btn alt" id="ovc">Tutup</button></span></div><iframe id="ovf" title="Pratinjau cetak"></iframe><p class="muted" style="margin:0">Tekan Cetak untuk mencetak ke printer atau menyimpan sebagai PDF.</p></div>';
  document.body.appendChild(OV);
  document.getElementById("ovc").onclick=function(){OV.style.display="none"};
  OV.onclick=function(e){if(e.target===OV)OV.style.display="none"};
  document.getElementById("ovw").onchange=function(){OVW=+this.value;refreshPreview()};
  document.getElementById("ovp").onclick=function(){try{var w=document.getElementById("ovf").contentWindow;w.focus();w.print();window.focus()}catch(e){toast("Cetak diblokir browser di halaman ini. Buka situs lewat link Netlify atau tekan Ctrl+P.")}};
  document.getElementById("ovd").onclick=function(){try{var b=new Blob([OVFN(OVW)],{type:"text/html"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=(document.getElementById("ovt").textContent||"struk").replace(/[^\w-]+/g,"_")+".html";document.body.appendChild(a);a.click();document.body.removeChild(a)}catch(e){toast("Unduh diblokir browser di halaman ini.")}};
  document.addEventListener("keydown",function(e){if(e.key=="Escape"&&OV)OV.style.display="none"})}
 document.getElementById("ovt").textContent=title;document.getElementById("ovw").value=String(OVW);OV.style.display="flex";refreshPreview()}
function showOrder(o){openPreview("Struk "+o.no,function(w){return recDoc("Struk "+o.no,strukBody(o),w)})}
function doPrint(m){
 if(m=="ps"&&lastOrder){showOrder(lastOrder);return}
 if(m=="ls"){openPreview("Laporan keuangan (format struk)",function(w){return recDoc("Laporan keuangan",lapBody(),w)});return}
 fallbackPrint(m)}
function cancelOrder(tid){
 var t=S.tx.find(function(x){return x.id==tid});
 if(!t||t.batal||!t.items){toast("Pesanan ini tidak dapat dibatalkan");return}
 var no="PSN-"+String(t.id).padStart(4,"0");
 if(!t.awal)t.items.forEach(function(i){var p=S.products.find(function(x){return x.id==i.id});if(p)adjust(p,"in",i.q,"Pembatalan pesanan "+no,"")});
 t.batal=today();save();
 if(lastOrder&&lastOrder.tid==tid)lastOrder=null;
 toast("Pesanan "+no+" dibatalkan, stok dikembalikan")}
window.addEventListener("afterprint",function(){document.body.className=""});
function printTop(){return '<div class="printonly"><h2>Laporan Keuangan – Pasar Lokal</h2><p>Dicetak: '+today()+(F.a||F.b?' · Periode: '+(F.a||"awal")+' s.d. '+(F.b||"sekarang"):"")+'</p></div><div class="toolbar noprint"><span class="muted">Laporan dapat dicetak atau disimpan sebagai PDF.</span><span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-pr="lap">Cetak laporan (A4)</button><button class="btn" data-pr="ls">Cetak laporan format struk</button><button class="btn alt" data-xl="1">Ekspor Excel (.xlsx)</button></span></div>'+periodPanel()}
function strukHtml(){
 if(!lastOrder)return '';
 var o=lastOrder;
 return '<div id="strukwrap"><div class="panel struk" style="margin-bottom:16px"><h2>Struk pesanan '+o.no+'</h2><p class="muted">Pasar Lokal · '+o.date+'</p>'+o.items.map(function(i){return '<div class="row"><span>'+esc(i.n)+' <span class="muted">'+i.q+' × '+rp(i.p)+'</span></span><b>'+rp(i.p*i.q)+'</b></div>'}).join("")+'<div class="row"><b>Total</b><b>'+rp(o.total)+'</b></div><div class="noprint" style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-pr="ps">Cetak struk</button><button class="btn alt" data-cs="1">Tutup</button>'+(CC==o.tid?'<button class="btn" data-cy="'+o.tid+'">Ya, batalkan pesanan</button><button class="btn alt" data-cn="1">Tidak</button>':'<button class="btn alt" data-cx="'+o.tid+'">Batalkan pesanan</button>')+'</div></div></div>'}
function rincian(exps){
 var fx=exps.filter(function(t){return (!F.j||(t.jenis||"Lainnya")==F.j)&&(!F.a||t.date>=F.a)&&(!F.b||t.date<=F.b)});
 var sum=fx.reduce(function(s,t){return s+t.amount},0);
 var rows=fx.slice().sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:b.id-a.id}).map(function(t){return '<tr><td>'+t.date+'</td><td>'+esc(t.nota||"-")+'</td><td>'+esc(t.desc)+(t.note?'<span class="muted">'+esc(t.note)+'</span>':'')+'</td><td><span class="badge">'+esc(t.jenis||"Lainnya")+'</span></td><td>'+esc(t.vendor||"-")+'</td><td>'+esc(t.metode||"-")+'</td><td class="n">'+(t.qty?t.qty+' × '+rp(t.unit):"-")+'</td><td class="n bad">'+rp(t.amount)+'</td><td class="n">'+pct(t.amount,sum)+'%</td><td class="noprint"><button class="btn alt" data-dx="'+t.id+'" aria-label="Hapus biaya">Hapus</button></td></tr>'}).join("");
 return '<div class="panel" style="margin-top:16px"><h2>Rincian biaya operasional</h2><p class="muted" style="margin:0 0 8px">Daftar semua pengeluaran yang sudah dicatat. Satu baris = satu pembayaran. Kolom Total = jumlah × harga satuan.</p><div class="form noprint"><label>Jenis biaya<select id="fj"><option value="">Semua jenis</option>'+JENIS.map(function(j){return '<option'+(F.j==j?' selected':'')+'>'+j+'</option>'}).join("")+'</select></label></div><div class="scroll"><table class="wide"><thead><tr><th>Tanggal</th><th>No. nota / bukti</th><th>Keterangan</th><th>Jenis</th><th>Dibayar ke (penerima)</th><th>Metode bayar</th><th class="n">Jumlah × harga satuan</th><th class="n">Total</th><th class="n">% biaya</th><th class="noprint"></th></tr></thead><tbody>'+(rows||'<tr><td colspan="10" class="muted">Belum ada biaya yang cocok dengan filter.</td></tr>')+'</tbody><tfoot><tr><td colspan="7"><b>Total ('+fx.length+' catatan)</b></td><td class="n"><b>'+rp(sum)+'</b></td><td class="n"><b>100%</b></td><td class="noprint"></td></tr></tfoot></table></div></div>'}
var ALASAN_OUT=["Barang rusak","Kadaluarsa","Hilang","Koreksi hasil hitung","Sampel / hadiah","Pemakaian sendiri"],ALASAN_IN=["Restock dari supplier","Produksi baru","Retur pembeli","Koreksi hasil hitung"];
function opts(a){return a.map(function(x){return '<option>'+x+'</option>'}).join("")}
function adjust(p,type,qty,reason,note){
 if(!(qty>0)){toast("Jumlah harus lebih dari 0");return false}
 if(type=="out"&&qty>p.stock){toast("Stok "+p.name+" hanya "+p.stock+", tidak bisa dikurangi "+qty);return false}
 p.stock+=type=="in"?qty:-qty;
 S.log.push({id:nid(S.log),date:today(),name:p.name,type:type,qty:qty,reason:reason,note:note||"",after:p.stock});save();return true}
function adjForm(){
 return '<div class="panel noprint" style="margin-top:16px"><h2>Penyesuaian stok</h2><p class="muted" style="margin:0 0 8px">Pakai form ini kalau stok berubah di luar penjualan: tambah stok (misalnya restock) atau kurangi stok (misalnya barang rusak, kadaluarsa, atau hilang).</p><div class="form"><label>Produk yang stoknya diubah<select id="sp">'+S.products.map(function(p){return '<option value="'+p.id+'">'+esc(p.name)+' (stok '+p.stock+')</option>'}).join("")+'</select></label><label>Mau ditambah atau dikurangi?<select id="st"><option value="in">Tambah stok</option><option value="out">Kurangi stok</option></select></label><label>Jumlah yang ditambah / dikurangi<input id="sq" type="number" min="1" value="1"></label><label>Alasan stok berubah<select id="sa">'+opts(ALASAN_IN)+'</select></label><label>Catatan (boleh kosong)<input id="sc" placeholder="Contoh: kemasan bocor"></label><button class="btn" id="adj">Simpan penyesuaian</button></div></div>'}
function logHtml(){
 var l=S.log.slice().reverse().slice(0,30);
 return '<div class="panel" style="margin-top:16px"><h2>Riwayat mutasi stok</h2><div class="scroll"><table><thead><tr><th>Tanggal</th><th>Produk</th><th>Jenis</th><th class="n">Jumlah</th><th>Alasan</th><th class="n">Stok akhir</th></tr></thead><tbody>'+(l.length?l.map(function(t){var o=t.type=="out";return '<tr><td>'+t.date+'</td><td>'+esc(t.name)+(t.note?'<span class="muted">'+esc(t.note)+'</span>':'')+'</td><td><span class="badge'+(o?' low':'')+'">'+(o?'Pengurangan':'Penambahan')+'</span></td><td class="n '+(o?'bad':'ok')+'">'+(o?'−':'+')+t.qty+'</td><td>'+esc(t.reason)+'</td><td class="n">'+t.after+'</td></tr>'}).join(""):'<tr><td colspan="6" class="muted">Belum ada mutasi stok.</td></tr>')+'</tbody></table></div></div>'}
function inP(t){return (!F.a||t.date>=F.a)&&(!F.b||t.date<=F.b)}
function byDateDesc(a,b){return a.date<b.date?1:a.date>b.date?-1:b.id-a.id}
function sm(a,k){return a.reduce(function(s,t){return s+(t[k]||0)},0)}
function pct(a,b){return b?Math.round(a/b*100):0}
function extraStats(){
 var all=S.tx.filter(function(t){return t.type=="sale"&&inP(t)}),ok=all.filter(function(t){return !t.batal}),bt=all.filter(function(t){return t.batal});
 var rev=sm(ok,"amount"),hpp=sm(ok,"hpp"),items=ok.reduce(function(s,t){return s+(t.items?t.items.reduce(function(a,i){return a+i.q},0):0)},0);
 var ex=S.tx.filter(function(t){return t.type=="exp"&&inP(t)}),op=sm(ex,"amount"),cats={};
 ex.forEach(function(t){var j=t.jenis||"Lainnya";cats[j]=(cats[j]||0)+t.amount});
 var top=Object.keys(cats).sort(function(a,b){return cats[b]-cats[a]})[0];
 function st(l,v,h,c){return '<div class="stat"><span class="muted">'+l+'</span><b'+(c?' class="'+c+'"':'')+'>'+v+'</b><small>'+h+'</small></div>'}
 return '<div class="stats">'+
  st("Laba kotor",rp(rev-hpp),"Pemasukan dikurangi HPP, sebelum biaya operasional","ok")+
  st("Margin laba kotor",pct(rev-hpp,rev)+"%","Dari tiap Rp100 penjualan, sekian rupiah menjadi laba kotor")+
  st("Jumlah pesanan",ok.length,"Pesanan selesai pada periode ini")+
  st("Rata-rata per pesanan",rp(ok.length?rev/ok.length:0),"Penjualan dibagi jumlah pesanan")+
  st("Item terjual",items,"Total barang yang terjual lewat checkout")+
  st("Pesanan dibatalkan",bt.length+" ("+rp(sm(bt,"amount"))+")","Tidak dihitung sebagai pemasukan, stok dikembalikan","bad")+
  st("Jumlah catatan biaya",ex.length,"Banyaknya pengeluaran yang dicatat")+
  st("Biaya terbesar",top?esc(top)+" "+rp(cats[top]):"-","Jenis biaya dengan pengeluaran paling besar")+
  st("Biaya dibanding pemasukan",pct(op,rev)+"%","Persen pemasukan yang terpakai untuk biaya operasional")+'</div>'}
function labaRugi(rev,hpp,exps,op){
 var cats={},cnt={},net=rev-hpp-op;
 exps.forEach(function(t){var j=t.jenis||"Lainnya";cats[j]=(cats[j]||0)+t.amount;cnt[j]=(cnt[j]||0)+1});
 function r(l,v,cls,ind,b){var w=b?' style="font-weight:800"':'';return '<div class="row"'+(ind?' style="padding-left:18px"':'')+'><span'+w+'>'+l+'</span><span class="'+cls+'"'+w+'>'+v+'</span></div>'}
 return '<div class="panel" style="margin-top:16px"><h2>Laporan laba rugi sederhana</h2><p class="muted" style="margin:0 0 8px">Cara menghitung laba, langkah demi langkah dari atas ke bawah.</p>'+
  r("1. Pemasukan (penjualan)",rp(rev),"ok",0,1)+r("2. Dikurangi harga pokok penjualan (HPP)","− "+rp(hpp),"bad",0,0)+r("3. Laba kotor (1 − 2)",rp(rev-hpp),"ok",0,1)+
  r("4. Dikurangi biaya operasional","− "+rp(op),"bad",0,0)+
  Object.keys(cats).sort(function(a,b){return cats[b]-cats[a]}).map(function(j){return r(esc(j)+' <span class="muted">('+cnt[j]+' catatan)</span>',"− "+rp(cats[j]),"bad",1,0)}).join("")+
  r("5. Laba bersih (3 − 4)",rp(net),net>=0?"ok":"bad",0,1)+'</div>'}
function caraBaca(){
 var x=[["Pemasukan","Uang yang masuk dari penjualan. Dicatat otomatis setiap pembeli checkout. Pesanan yang dibatalkan tidak dihitung."],["HPP (harga pokok penjualan)","Modal barang yang terjual: harga modal dikali jumlah terjual."],["Laba kotor","Pemasukan dikurangi HPP. Ini untung dari jualan sebelum dikurangi biaya lain."],["Biaya operasional","Pengeluaran untuk menjalankan usaha, seperti kemasan, pengiriman, dan listrik. Dicatat lewat form Catat biaya operasional."],["Laba bersih","Laba kotor dikurangi biaya operasional. Ini untung yang benar-benar tersisa."],["Nilai persediaan","Nilai barang yang masih ada di stok, dihitung dari stok dikali harga modal."],["Margin laba kotor","Persentase laba kotor dibanding penjualan. Makin besar, makin untung tiap penjualan."],["Periode laporan","Pilih tanggal dari dan sampai untuk melihat laporan pada rentang waktu tertentu."]];
 return '<details class="panel noprint" style="margin-bottom:12px"><summary>Cara membaca laporan ini</summary>'+x.map(function(a){return '<div class="row"><b>'+a[0]+'</b><span class="muted" style="text-align:right;max-width:65%">'+a[1]+'</span></div>'}).join("")+'</details>'}
function pemasukan(){
 var all=S.tx.filter(function(t){return t.type=="sale"&&inP(t)}),ok=all.filter(function(t){return !t.batal});
 var q=0,rev=0,hpp=0;
 var rows=all.slice().sort(byDateDesc).map(function(t){
  var n=t.items?t.items.reduce(function(s,i){return s+i.q},0):null,x=t.batal;
  if(!x){rev+=t.amount;hpp+=t.hpp;if(n)q+=n}
  var prod=t.items?t.items.map(function(i){return esc(i.n)+" ×"+i.q}).join(", ")+t.items.map(function(i){return '<span class="muted">'+esc(i.n)+': '+i.q+' × '+rp(i.p)+' = '+rp(i.p*i.q)+(i.c?' · modal '+i.q+' × '+rp(i.c)+' = '+rp(i.c*i.q):'')+'</span>'}).join(""):esc(t.desc);
  return '<tr'+(x?' class="void"':'')+'><td class="nw">'+t.date+'</td><td class="nw">PSN-'+String(t.id).padStart(4,"0")+'</td><td>'+prod+(t.awal?'<span class="muted">Data awal bawaan sistem (stok awal sudah tercatat)</span>':'')+'</td><td class="n">'+(n===null?"-":n)+'</td><td class="n">'+rp(t.amount)+'</td><td class="n">'+rp(t.hpp)+'</td><td class="n '+(x?"":"ok")+'">'+rp(t.amount-t.hpp)+'</td><td class="n">'+pct(t.amount-t.hpp,t.amount)+'%</td><td><span class="badge">'+(x?"Dibatalkan":"Selesai")+'</span>'+(x?'<span class="muted">pada '+t.batal+'</span>':'')+'</td></tr>'}).join("");
 return '<div class="panel" style="margin-top:16px"><h2>Rincian pemasukan</h2><p class="muted" style="margin:0 0 8px">Tercatat otomatis dari setiap checkout, tanpa input manual. Pesanan yang dibatalkan tidak dihitung. Laba kotor = penjualan − HPP.</p><div class="scroll"><table class="wide"><thead><tr><th>Tanggal</th><th>No. pesanan</th><th>Produk</th><th class="n">Item</th><th class="n">Penjualan</th><th class="n">HPP</th><th class="n">Laba kotor</th><th class="n">Margin</th><th>Status</th></tr></thead><tbody>'+(rows||'<tr><td colspan="9" class="muted">Belum ada penjualan pada periode ini.</td></tr>')+'</tbody><tfoot><tr><td colspan="3"><b>Total ('+ok.length+' pesanan)</b></td><td class="n"><b>'+q+'</b></td><td class="n"><b>'+rp(rev)+'</b></td><td class="n"><b>'+rp(hpp)+'</b></td><td class="n ok"><b>'+rp(rev-hpp)+'</b></td><td class="n"><b>'+pct(rev-hpp,rev)+'%</b></td><td></td></tr></tfoot></table></div></div>'}
function perHari(){
 var m={};
 S.tx.filter(function(t){return t.type=="sale"&&!t.batal&&inP(t)}).forEach(function(t){var k=m[t.date]||(m[t.date]={o:0,q:0,a:0,h:0});k.o++;k.a+=t.amount;k.h+=t.hpp;if(t.items)k.q+=t.items.reduce(function(s,i){return s+i.q},0)});
 var ds=Object.keys(m).sort().reverse();
 if(!ds.length)return '';
 return '<div class="panel" style="margin-top:16px"><h2>Pemasukan per hari</h2><div class="scroll"><table><thead><tr><th>Tanggal</th><th class="n">Pesanan</th><th class="n">Item</th><th class="n">Penjualan</th><th class="n">HPP</th><th class="n">Laba kotor</th></tr></thead><tbody>'+ds.map(function(d){var k=m[d];return '<tr><td>'+d+'</td><td class="n">'+k.o+'</td><td class="n">'+(k.q||"-")+'</td><td class="n">'+rp(k.a)+'</td><td class="n">'+rp(k.h)+'</td><td class="n ok">'+rp(k.a-k.h)+'</td></tr>'}).join("")+'</tbody></table></div></div>'}
function perProduk(){
 var m={},tot=0;
 S.tx.filter(function(t){return t.type=="sale"&&!t.batal&&inP(t)}).forEach(function(t){
  if(t.items)t.items.forEach(function(i){var k=m[i.n]||(m[i.n]={q:0,a:0});k.q+=i.q;k.a+=i.p*i.q;tot+=i.p*i.q});
  else{var k=m["Penjualan lain (data awal)"]||(m["Penjualan lain (data awal)"]={q:0,a:0});k.a+=t.amount;tot+=t.amount}});
 var ks=Object.keys(m).sort(function(a,b){return m[b].a-m[a].a});
 if(!ks.length)return '';
 return '<div class="panel" style="margin-top:16px"><h2>Pemasukan per produk</h2>'+ks.map(function(k){var p=pct(m[k].a,tot);return '<div class="row"><span>'+esc(k)+' <span class="muted">'+(m[k].q?m[k].q+" terjual · ":"")+p+'%</span></span><b>'+rp(m[k].a)+'</b></div><div class="meter"><i style="width:'+p+'%"></i></div>'}).join("")+'</div>'}
function rekap(title,exps,key,blank){
 if(!exps.length)return '';
 var m={},c={},tot=0;exps.forEach(function(t){var k=t[key]||blank;m[k]=(m[k]||0)+t.amount;c[k]=(c[k]||0)+1;tot+=t.amount});
 return '<div class="panel" style="margin-top:16px"><h2>'+title+'</h2>'+Object.keys(m).sort(function(a,b){return m[b]-m[a]}).map(function(k){var p=pct(m[k],tot);return '<div class="row"><span>'+esc(k)+' <span class="muted">'+c[k]+' catatan · '+p+'%</span></span><b>'+rp(m[k])+'</b></div><div class="meter"><i style="width:'+p+'%"></i></div>'}).join("")+'</div>'}
function breakdown(exps,op){
 if(!exps.length)return '';
 var m={},c={};exps.forEach(function(t){var j=t.jenis||"Lainnya";m[j]=(m[j]||0)+t.amount;c[j]=(c[j]||0)+1});
 return '<div class="panel" style="margin-top:16px"><h2>Biaya per jenis</h2>'+Object.keys(m).sort(function(a,b){return m[b]-m[a]}).map(function(j){var p=pct(m[j],op);return '<div class="row"><span>'+esc(j)+' <span class="muted">'+p+'% · '+c[j]+' catatan</span></span><b>'+rp(m[j])+'</b></div><div class="meter"><i style="width:'+p+'%"></i></div>'}).join("")+'</div>'}
var SUB="ringkasan",MORE=false;
function sec(k,html){return '<div class="sec'+(SUB==k?' on':'')+'">'+html+'</div>'}
function subnav(){var a=[["ringkasan","Ringkasan"],["pemasukan","Pemasukan"],["pengeluaran","Pengeluaran"],["riwayat","Riwayat"]];return '<div class="subnav noprint" role="tablist">'+a.map(function(x){return '<button role="tab" data-sub="'+x[0]+'" aria-selected="'+(SUB==x[0])+'">'+x[1]+'</button>'}).join("")+'</div>'}
function moreBlock(){return '<button class="btn alt noprint" style="margin-bottom:12px" data-more="1">'+(MORE?"Sembunyikan ringkasan tambahan":"Lihat ringkasan tambahan (9 kartu)")+'</button><div class="more'+(MORE?" on":"")+'">'+extraStats()+'</div>'}
function intro(t){return '<p class="muted" style="margin:0 0 12px">'+t+'</p>'}
function crc32(u){var t=crc32.t,c,r=-1,i,n,k;if(!t){t=crc32.t=[];for(n=0;n<256;n++){c=n;for(k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}}for(i=0;i<u.length;i++)r=t[(r^u[i])&255]^(r>>>8);return(r^-1)>>>0}
function zipBlob(files){
 var enc=new TextEncoder(),parts=[],cen=[],off=0;
 files.forEach(function(f){
  var nm=enc.encode(f.name),d=enc.encode(f.data),c=crc32(d);
  var h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(12,0x21,true);h.setUint32(14,c,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nm.length,true);
  parts.push(new Uint8Array(h.buffer),nm,d);
  var e=new DataView(new ArrayBuffer(46));e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x0800,true);e.setUint16(14,0x21,true);e.setUint32(16,c,true);e.setUint32(20,d.length,true);e.setUint32(24,d.length,true);e.setUint16(28,nm.length,true);e.setUint32(42,off,true);
  cen.push(new Uint8Array(e.buffer),nm);off+=30+nm.length+d.length});
 var cs=0;cen.forEach(function(x){cs+=x.length});
 var en=new DataView(new ArrayBuffer(22));en.setUint32(0,0x06054b50,true);en.setUint16(8,files.length,true);en.setUint16(10,files.length,true);en.setUint32(12,cs,true);en.setUint32(16,off,true);
 return new Blob(parts.concat(cen,[new Uint8Array(en.buffer)]),{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}
function xe(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function col(i){var s="";i++;while(i>0){var m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s}
// sel: {v,s,f} atau string/angka; s = indeks gaya
function cellXml(c,r,ci){
 if(c===null||c===undefined)return "";
 if(typeof c!="object")c={v:c,s:3};
 var ref=col(ci)+r,s=c.s===undefined?3:c.s;
 if(c.f!==undefined)return '<c r="'+ref+'" s="'+s+'"><f>'+xe(c.f)+'</f><v>'+c.v+'</v></c>';
 if(typeof c.v=="number")return '<c r="'+ref+'" s="'+s+'"><v>'+c.v+'</v></c>';
 return '<c r="'+ref+'" s="'+s+'" t="inlineStr"><is><t xml:space="preserve">'+xe(c.v==null?"":c.v)+'</t></is></c>'}
function sheetXml(rows,widths){
 return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols>'+widths.map(function(w,i){return '<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>'}).join("")+'</cols><sheetData>'+rows.map(function(r,i){return '<row r="'+(i+1)+'">'+r.map(function(c,ci){return cellXml(c,i+1,ci)}).join("")+'</row>'}).join("")+'</sheetData></worksheet>'}
var XL_STYLES='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="&quot;Rp&quot;#,##0"/></numFmts><fonts count="5"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><i/><sz val="10"/><color rgb="FF566176"/><name val="Calibri"/></font></fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1F3A5F"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE8ECF3"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFB8C0CE"/></left><right style="thin"><color rgb="FFB8C0CE"/></right><top style="thin"><color rgb="FFB8C0CE"/></top><bottom style="thin"><color rgb="FFB8C0CE"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="13">'+
 '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'+
 '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>'+
 '<xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'+
 '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>'+
 '<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>'+
 '<xf numFmtId="3" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>'+
 '<xf numFmtId="9" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>'+
 '<xf numFmtId="0" fontId="3" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>'+
 '<xf numFmtId="164" fontId="3" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>'+
 '<xf numFmtId="3" fontId="3" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>'+
 '<xf numFmtId="9" fontId="3" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>'+
 '<xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1"/>'+
 '<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>'+
 '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
var XL_LAST=null,XO=null,XS=0;
function xlVal(c){if(c===null||c===undefined)return "";if(typeof c!="object")return c;return c.v==null?"":c.v}
function xlSty(c){return (c&&typeof c=="object"&&c.s!==undefined)?c.s:3}
function xlShow(c){var v=xlVal(c),s=xlSty(c);if(typeof v!="number")return esc(v);if(s==4||s==8)return rp(v);if(s==6||s==10)return Math.round(v*100)+"%";return String(v)}
function xlPlain(c){var v=xlVal(c),s=xlSty(c);if(typeof v!="number")return String(v).replace(/[\t\r\n]+/g," ");if(s==6||s==10)return Math.round(v*100)+"%";return String(Math.round(v))}
function xlTSV(rows){return rows.map(function(r){return r.map(xlPlain).join("\t")}).join("\n")}
function xlCSV(rows){return "sep=;\n"+rows.map(function(r){return r.map(function(c){var t=xlPlain(c);return /[;"\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t}).join(";")}).join("\n")}
function xlTable(rows){
 return '<table class="xtab">'+rows.map(function(r){
  if(!r.length)return '';
  if(r.length==1)return '<tr><td colspan="12" style="border:0;padding:6px 2px;'+(xlSty(r[0])==1?'font-size:16px;font-weight:800':'color:var(--muted)')+'">'+xlShow(r[0])+'</td></tr>';
  var h=r.length>1&&r.every(function(c){return xlSty(c)==2});
  var b=r.some(function(c){var s=xlSty(c);return s>=7&&s<=10});
  return '<tr>'+r.map(function(c){var n=typeof xlVal(c)=="number";return (h?'<th>':'<td'+(n?' class="n"':'')+(b?' style="font-weight:800"':'')+'>')+xlShow(c)+(h?'</th>':'</td>')}).join("")+'</tr>'}).join("")+'</table>'}
function xlFile(name,txt,type){try{var b=new Blob(["\ufeff"+txt],{type:type}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();document.body.removeChild(a);toast("File "+name+" diunduh")}catch(e){toast("Unduhan diblokir browser di halaman ini. Pakai tombol Salin tabel.")}}
function xlRefresh(){var s=XL_LAST[XS];document.getElementById("xa").innerHTML=xlTable(s[1])}
function xlCopy(){
 var tsv=xlTSV(XL_LAST[XS][1]),area=document.getElementById("xa");
 function pilih(){var r=document.createRange();r.selectNodeContents(area);var g=window.getSelection();g.removeAllRanges();g.addRange(r);toast("Tabel sudah dipilih. Tekan Ctrl+C, lalu tempel (Ctrl+V) di Excel.")}
 function lama(){try{var t=document.createElement("textarea");t.value=tsv;t.style.cssText="position:fixed;left:-999px;top:0";document.body.appendChild(t);t.select();var ok=document.execCommand("copy");document.body.removeChild(t);if(ok)toast("Tabel disalin. Buka Excel lalu tempel (Ctrl+V).");else pilih()}catch(e){pilih()}}
 try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(tsv).then(function(){toast("Tabel disalin. Buka Excel lalu tempel (Ctrl+V).")},lama)}else lama()}catch(e){lama()}}
function exportDialog(){
 if(!XL_LAST)return;
 if(!XO){
  XO=document.createElement("div");XO.className="ov";
  XO.innerHTML='<div class="ovbox wide" role="dialog" aria-modal="true" aria-labelledby="xt"><div class="ovbar"><b id="xt">Ekspor laporan ke Excel</b><span class="ovact"><button class="btn alt" id="xz">Tutup</button></span></div><p class="muted" style="margin:0">File .xlsx sedang diunduh. Kalau tidak terunduh (diblokir browser), pakai salah satu cara di bawah ini.</p><div class="ovact"><select id="xs" aria-label="Pilih tabel"></select><button class="btn" id="xx">Unduh .xlsx</button><button class="btn alt" id="xv">Unduh .csv</button><button class="btn alt" id="xc">Salin tabel (tempel ke Excel)</button></div><div id="xa"></div></div>';
  document.body.appendChild(XO);
  document.getElementById("xz").onclick=function(){XO.style.display="none"};
  XO.onclick=function(e){if(e.target===XO)XO.style.display="none"};
  document.getElementById("xs").onchange=function(){XS=+this.value;xlRefresh()};
  document.getElementById("xx").onclick=function(){exportExcel()};
  document.getElementById("xv").onclick=function(){xlFile("Laporan_"+XL_LAST[XS][0]+"_"+today()+".csv",xlCSV(XL_LAST[XS][1]),"text/csv;charset=utf-8")};
  document.getElementById("xc").onclick=xlCopy;
  document.addEventListener("keydown",function(e){if(e.key=="Escape"&&XO)XO.style.display="none"})}
 document.getElementById("xs").innerHTML=XL_LAST.map(function(s,i){return '<option value="'+i+'"'+(i==XS?" selected":"")+'>Tabel: '+s[0]+'</option>'}).join("");
 XO.style.display="flex";xlRefresh()}
function exportExcel(){
 try{
  var ST={tx:3,rp:4,n:5,pc:6,bt:7,br:8,bn:9,bp:10,note:11,lbl:12,title:1,h:2};
  var per=(F.a||F.b)?(F.a||"awal")+" s.d. "+(F.b||"sekarang"):"Semua tanggal";
  var info="Periode: "+per+"  |  Dicetak: "+today();
  var H=function(a){return a.map(function(x){return {v:x,s:ST.h}})};
  var sales=S.tx.filter(function(t){return t.type=="sale"&&inP(t)}).sort(function(a,b){return -byDateDesc(a,b)});
  var exps=S.tx.filter(function(t){return t.type=="exp"&&inP(t)}).sort(function(a,b){return -byDateDesc(a,b)});
  // --- Pemasukan
  var p=[[{v:"Rincian Pemasukan - Pasar Lokal",s:ST.title}],[{v:info,s:ST.note}],[],H(["Tanggal","No. Pesanan","Produk","Item","Penjualan (Rp)","HPP (Rp)","Laba Kotor (Rp)","Margin","Status"])];
  var rev=0,hpp=0,qty=0,ok=0,batal=0;
  sales.forEach(function(t,i){
   var r=5+i,n=t.items?t.items.reduce(function(s,x){return s+x.q},0):null,x=!!t.batal;
   if(!x){rev+=t.amount;hpp+=t.hpp;if(n)qty+=n;ok++}else batal++;
   p.push([{v:t.date,s:ST.tx},{v:"PSN-"+String(t.id).padStart(4,"0"),s:ST.tx},{v:t.items?t.items.map(function(i){return i.n+" x"+i.q}).join(", "):t.desc,s:ST.tx},n===null?{v:"-",s:ST.tx}:{v:n,s:ST.n},{v:t.amount,s:ST.rp},{v:t.hpp,s:ST.rp},{f:"E"+r+"-F"+r,v:t.amount-t.hpp,s:ST.rp},{f:"IF(E"+r+"=0,0,G"+r+"/E"+r+")",v:t.amount?(t.amount-t.hpp)/t.amount:0,s:ST.pc},{v:x?"Dibatalkan":"Selesai",s:ST.tx}])});
  var pn=sales.length,pl=4+pn,pt=5+pn,rg=function(c){return c+"5:"+c+pl};
  var sumIf=function(c,v){return pn?{f:'SUMIF('+rg("I")+',"Selesai",'+rg(c)+')',v:v,s:ST.br}:{v:0,s:ST.br}};
  p.push([{v:"TOTAL (pesanan selesai)",s:ST.bt},{v:"",s:ST.bt},{v:"",s:ST.bt},pn?{f:'SUMIF('+rg("I")+',"Selesai",'+rg("D")+')',v:qty,s:ST.bn}:{v:0,s:ST.bn},sumIf("E",rev),sumIf("F",hpp),pn?{f:"E"+pt+"-F"+pt,v:rev-hpp,s:ST.br}:{v:0,s:ST.br},pn?{f:"IF(E"+pt+"=0,0,G"+pt+"/E"+pt+")",v:rev?(rev-hpp)/rev:0,s:ST.bp}:{v:0,s:ST.bp},{v:"",s:ST.bt}]);
  p.push([]);p.push([{v:"Catatan: pesanan berstatus Dibatalkan tidak dihitung pada baris TOTAL.",s:ST.note}]);
  // --- Pengeluaran
  var q=[[{v:"Rincian Biaya Operasional - Pasar Lokal",s:ST.title}],[{v:info,s:ST.note}],[],H(["Tanggal","No. Nota / Bukti","Keterangan","Jenis Biaya","Penerima / Vendor","Metode Bayar","Jumlah Unit","Harga Satuan (Rp)","Total (Rp)","Catatan"])];
  var op=0;
  exps.forEach(function(t,i){var r=5+i;op+=t.amount;
   q.push([{v:t.date,s:ST.tx},{v:t.nota||"-",s:ST.tx},{v:t.desc,s:ST.tx},{v:t.jenis||"Lainnya",s:ST.tx},{v:t.vendor||"-",s:ST.tx},{v:t.metode||"-",s:ST.tx},t.qty?{v:t.qty,s:ST.n}:{v:"-",s:ST.tx},t.qty?{v:t.unit,s:ST.rp}:{v:"-",s:ST.tx},t.qty?{f:"G"+r+"*H"+r,v:t.amount,s:ST.rp}:{v:t.amount,s:ST.rp},{v:t.note||"",s:ST.tx}])});
  var en=exps.length,el=4+en;
  q.push([{v:"TOTAL BIAYA",s:ST.bt},{v:"",s:ST.bt},{v:"",s:ST.bt},{v:"",s:ST.bt},{v:"",s:ST.bt},{v:"",s:ST.bt},{v:"",s:ST.bt},{v:"",s:ST.bt},en?{f:"SUM(I5:I"+el+")",v:op,s:ST.br}:{v:0,s:ST.br},{v:"",s:ST.bt}]);
  // --- Stok saat ini
  var k=[[{v:"Stok Saat Ini - Pasar Lokal",s:ST.title}],[{v:"Dicetak: "+today(),s:ST.note}],[],H(["Produk","Harga Jual (Rp)","Harga Modal (Rp)","Stok","Nilai Persediaan (Rp)","Status"])],inv=0;
  S.products.forEach(function(pr,i){var r=5+i;inv+=pr.stock*pr.cost;k.push([{v:pr.name,s:ST.tx},{v:pr.price,s:ST.rp},{v:pr.cost,s:ST.rp},{v:pr.stock,s:ST.n},{f:"D"+r+"*C"+r,v:pr.stock*pr.cost,s:ST.rp},{v:pr.stock<=5?"Hampir habis":"Aman",s:ST.tx}])});
  var kl=4+S.products.length;
  k.push([{v:"TOTAL",s:ST.bt},{v:"",s:ST.bt},{v:"",s:ST.bt},{f:"SUM(D5:D"+kl+")",v:S.products.reduce(function(s,x){return s+x.stock},0),s:ST.bn},{f:"SUM(E5:E"+kl+")",v:inv,s:ST.br},{v:"",s:ST.bt}]);
  // --- Mutasi stok
  var m=[[{v:"Riwayat Mutasi Stok - Pasar Lokal",s:ST.title}],[{v:"Dicetak: "+today(),s:ST.note}],[],H(["Tanggal","Produk","Jenis","Jumlah","Alasan","Stok Akhir","Catatan"])];
  S.log.forEach(function(t){m.push([{v:t.date,s:ST.tx},{v:t.name,s:ST.tx},{v:t.type=="out"?"Pengurangan":"Penambahan",s:ST.tx},{v:t.qty,s:ST.n},{v:t.reason,s:ST.tx},{v:t.after,s:ST.n},{v:t.note||"",s:ST.tx}])});
  // --- Ringkasan
  var net=rev-hpp-op,pu=pn?"Pemasukan!":"";
  var g=[[{v:"Laporan Keuangan - Pasar Lokal",s:ST.title}],[{v:info,s:ST.note}],[],H(["Komponen","Nilai","Keterangan"]),
   [{v:"Pemasukan (penjualan)",s:ST.tx},pn?{f:"Pemasukan!E"+pt,v:rev,s:ST.rp}:{v:0,s:ST.rp},{v:"Total penjualan pesanan selesai",s:ST.tx}],
   [{v:"Harga pokok penjualan (HPP)",s:ST.tx},pn?{f:"Pemasukan!F"+pt,v:hpp,s:ST.rp}:{v:0,s:ST.rp},{v:"Harga modal x jumlah terjual",s:ST.tx}],
   [{v:"Laba kotor",s:ST.bt},{f:"B5-B6",v:rev-hpp,s:ST.br},{v:"Pemasukan - HPP",s:ST.bt}],
   [{v:"Biaya operasional",s:ST.tx},en?{f:"Pengeluaran!I"+(5+en),v:op,s:ST.rp}:{v:0,s:ST.rp},{v:"Total pengeluaran yang dicatat",s:ST.tx}],
   [{v:"Laba bersih",s:ST.bt},{f:"B7-B8",v:net,s:ST.br},{v:"Laba kotor - biaya operasional",s:ST.bt}],
   [{v:"Nilai persediaan",s:ST.tx},{f:"Stok!E"+(5+S.products.length),v:inv,s:ST.rp},{v:"Stok tersisa x harga modal",s:ST.tx}],
   [{v:"Margin laba kotor",s:ST.tx},{f:"IF(B5=0,0,B7/B5)",v:rev?(rev-hpp)/rev:0,s:ST.pc},{v:"Laba kotor dibanding pemasukan",s:ST.tx}],
   [{v:"Jumlah pesanan selesai",s:ST.tx},{v:ok,s:ST.n},{v:"",s:ST.tx}],
   [{v:"Pesanan dibatalkan",s:ST.tx},{v:batal,s:ST.n},{v:"Tidak dihitung sebagai pemasukan",s:ST.tx}],[],
   [{v:"Biaya per jenis",s:ST.lbl}],H(["Jenis biaya","Jumlah catatan","Total (Rp)","Persentase"])];
  var cats={},cn={};exps.forEach(function(t){var j=t.jenis||"Lainnya";cats[j]=(cats[j]||0)+t.amount;cn[j]=(cn[j]||0)+1});
  var ks=Object.keys(cats).sort(function(a,b){return cats[b]-cats[a]}),r0=g.length+1;
  ks.forEach(function(j,i){var r=r0+i;g.push([{v:j,s:ST.tx},{f:'COUNTIF(Pengeluaran!D5:D'+el+',A'+r+')',v:cn[j],s:ST.n},{f:'SUMIF(Pengeluaran!D5:D'+el+',A'+r+',Pengeluaran!I5:I'+el+')',v:cats[j],s:ST.rp},{f:"IF(B8=0,0,C"+r+"/B8)",v:op?cats[j]/op:0,s:ST.pc}])});
  if(!ks.length)g.push([{v:"Belum ada biaya",s:ST.tx},{v:0,s:ST.n},{v:0,s:ST.rp},{v:0,s:ST.pc}]);
  var sheets=[["Ringkasan",sheetXml(g,[32,20,38,14])],["Pemasukan",sheetXml(p,[13,14,44,8,16,16,16,10,14])],["Pengeluaran",sheetXml(q,[13,16,30,16,22,16,12,18,16,24])],["Stok",sheetXml(k,[32,16,16,8,20,14])],["Mutasi",sheetXml(m,[13,32,14,10,28,11,24])]];
  var X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  var files=[
   {name:"[Content_Types].xml",data:X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map(function(s,i){return '<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'}).join("")+'</Types>'},
   {name:"_rels/.rels",data:X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'},
   {name:"xl/workbook.xml",data:X+'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+sheets.map(function(s,i){return '<sheet name="'+s[0]+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>'}).join("")+'</sheets></workbook>'},
   {name:"xl/_rels/workbook.xml.rels",data:X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+sheets.map(function(s,i){return '<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>'}).join("")+'<Relationship Id="rId'+(sheets.length+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'},
   {name:"xl/styles.xml",data:XL_STYLES}
  ].concat(sheets.map(function(s,i){return {name:"xl/worksheets/sheet"+(i+1)+".xml",data:s[1]}}));
  XL_LAST=[["Ringkasan",g],["Pemasukan",p],["Pengeluaran",q],["Stok",k],["Mutasi",m]];
  var blob=zipBlob(files),a=document.createElement("a");
  a.href=URL.createObjectURL(blob);a.download="Laporan_Keuangan_Pasar_Lokal_"+today()+".xlsx";
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  toast("File Excel diunduh: "+a.download)
 }catch(e){toast("Ekspor Excel gagal atau diblokir browser di halaman ini. Coba buka lewat link Netlify.")}}
function periodPanel(){return '<div class="panel noprint" style="margin-bottom:12px"><div class="form"><label>Periode laporan: dari<input id="fa" type="date" value="'+F.a+'"></label><label>sampai<input id="fb" type="date" value="'+F.b+'"></label><button class="btn alt" data-rp="1">Reset periode</button></div></div>'}

function viewToko(){
 var items=Object.keys(cart).map(function(id){var p=S.products.find(function(x){return x.id==id});return {p:p,q:cart[id]}});
 var total=items.reduce(function(s,i){return s+i.p.price*i.q},0);
 return strukHtml()+'<div class="layout"><section class="grid">'+S.products.map(function(p,i){
  return '<article class="prod">'+pic(p,i)+'<h3>'+esc(p.name)+'</h3><span class="price">'+rp(p.price)+'</span><span class="muted">Stok: '+p.stock+'</span><button class="btn" data-add="'+p.id+'"'+(p.stock-(cart[p.id]||0)<=0?' disabled':'')+'>Tambah ke keranjang</button></article>'}).join("")+
 '</section><aside class="panel"><h2>Keranjang</h2>'+(items.length?items.map(function(i){return '<div class="row"><span>'+esc(i.p.name)+'<br><span class="muted">'+i.q+' × '+rp(i.p.price)+'</span></span><button class="btn alt" data-rm="'+i.p.id+'" aria-label="Kurangi '+esc(i.p.name)+'">−</button></div>'}).join("")+'<div class="row"><b>Total</b><b>'+rp(total)+'</b></div><button class="btn" style="width:100%;margin-top:10px" id="co">Checkout</button><button class="btn alt" style="width:100%;margin-top:8px" data-cc="1">Batalkan / kosongkan keranjang</button>':'<p class="muted">Keranjang kosong. Pilih produk untuk mulai berbelanja.</p>')+'</aside></div>'}

function viewStok(){
 return '<div class="panel"><h2>Daftar stok</h2><div class="scroll"><table><thead><tr><th>Foto</th><th>Produk</th><th class="n">Harga jual</th><th class="n">Modal</th><th class="n">Stok</th><th>Status</th><th>Restock</th></tr></thead><tbody>'+
 S.products.map(function(p,i){var low=p.stock<=5;return '<tr><td>'+pic(p,i,'thumb')+'</td><td>'+esc(p.name)+'</td><td class="n">'+rp(p.price)+'</td><td class="n">'+rp(p.cost)+'</td><td class="n">'+p.stock+'</td><td><span class="badge'+(low?' low':'')+'">'+(low?'Hampir habis':'Aman')+'</span></td><td><button class="btn alt" data-rs="'+p.id+'">+10</button> <button class="btn alt" data-mn="'+p.id+'" aria-label="Kurangi 1 stok '+esc(p.name)+'">−1</button> <label class="btn alt">Foto<input type="file" accept="image/*" data-img="'+p.id+'" hidden></label> <button class="btn alt" data-del="'+p.id+'">Hapus</button></td></tr>'}).join("")+
 '</tbody></table></div></div>'+adjForm()+logHtml()+'<div class="panel" style="margin-top:16px"><h2>Tambah produk</h2><div class="form"><input id="pn" placeholder="Nama produk"><input id="pp" type="number" min="0" placeholder="Harga jual"><input id="pc" type="number" min="0" placeholder="Harga modal"><input id="ps" type="number" min="0" placeholder="Stok awal"><label class="btn alt">Pilih foto<input type="file" accept="image/*" id="pi" hidden></label><button class="btn" id="addp">Simpan produk</button></div></div>'}

function viewUang(){
 var sales=S.tx.filter(function(t){return t.type=="sale"&&!t.batal&&inP(t)}),exps=S.tx.filter(function(t){return t.type=="exp"&&inP(t)});
 var rev=sales.reduce(function(s,t){return s+t.amount},0),hpp=sales.reduce(function(s,t){return s+t.hpp},0),op=exps.reduce(function(s,t){return s+t.amount},0),net=rev-hpp-op;
 var byDay={};sales.forEach(function(t){byDay[t.date]=(byDay[t.date]||0)+t.amount});
 var days=Object.keys(byDay).sort().slice(-7),mx=Math.max.apply(null,days.map(function(d){return byDay[d]}).concat([1]));
 var inv=S.products.reduce(function(s,p){return s+p.stock*p.cost},0);
 return printTop()+subnav()+sec("ringkasan",'<div class="stats"><div class="stat"><span class="muted">Pemasukan (penjualan)</span><b>'+rp(rev)+'</b><small>Uang masuk dari penjualan, otomatis dari checkout</small></div><div class="stat"><span class="muted">Harga pokok (HPP)</span><b>'+rp(hpp)+'</b><small>Modal barang yang terjual</small></div><div class="stat"><span class="muted">Biaya operasional</span><b>'+rp(op)+'</b><small>Total pengeluaran yang dicatat</small></div><div class="stat"><span class="muted">Laba bersih</span><b class="'+(net>=0?'ok':'bad')+'">'+rp(net)+'</b><small>Pemasukan − HPP − biaya operasional</small></div><div class="stat"><span class="muted">Nilai persediaan</span><b>'+rp(inv)+'</b><small>Stok yang tersisa dikali harga modal</small></div></div>'+labaRugi(rev,hpp,exps,op)+
 '<div class="panel"><h2>Penjualan per hari</h2><div class="bars">'+days.map(function(d){return '<div><i style="height:'+Math.round(byDay[d]/mx*90)+'%" title="'+rp(byDay[d])+'"></i>'+d.slice(5)+'</div>'}).join("")+'</div></div>'+moreBlock()+caraBaca())+
 sec("pemasukan",intro("Uang yang masuk dari penjualan. Tercatat otomatis setiap ada pesanan, tidak perlu input manual.")+pemasukan()+perHari()+perProduk())+
 sec("pengeluaran",intro("Uang yang keluar untuk biaya usaha. Catat setiap pengeluaran lewat form di bawah ini.")+'<div class="panel noprint" style="margin-top:16px"><h2>Catat biaya operasional</h2><p class="muted" style="margin:0 0 8px">Isi form ini setiap kali ada pengeluaran untuk usaha. Tanda <b class="req">*</b> wajib diisi, yang lain boleh dikosongkan. Contoh: beli plastik kemasan 3 pack seharga Rp15.000 per pack di Toko Plastik Maju, dibayar tunai. <button class="btn alt" type="button" data-ex="1">Isi contoh</button></p><div class="form formjelas"><label><span>Tanggal pengeluaran <i class="req">*</i></span><input id="ed" type="date" value="'+today()+'"><small class="hint">Tanggal uang dikeluarkan.</small></label><label>No. nota / bukti (boleh kosong)<input id="en" placeholder="Contoh: NT-002"><small class="hint">Nomor yang tertulis di nota atau struk dari penjual. Kosongkan kalau tidak ada nota.</small></label><label><span>Keterangan <i class="req">*</i></span><input id="ek" placeholder="Contoh: Beli plastik kemasan"><small class="hint">Tulis barang atau keperluan yang dibayar, supaya mudah diingat.</small></label><label><span>Jenis biaya <i class="req">*</i></span><select id="ej">'+JENIS.map(function(j){return '<option>'+j+'</option>'}).join("")+'</select><small class="hint">Kelompok biayanya. Dipakai untuk rekap Biaya per jenis.</small></label><label>Penerima / vendor (dibayar ke siapa)<input id="ev" placeholder="Contoh: Toko Plastik Maju"><small class="hint">Nama toko, supplier, atau orang yang menerima uangnya.</small></label><label>Metode bayar<select id="em">'+METODE.map(function(m){return '<option>'+m+'</option>'}).join("")+'</select><small class="hint">Cara kamu membayarnya.</small></label><label><span>Jumlah unit <i class="req">*</i></span><input id="eq" type="number" min="1" value="1"><small class="hint">Banyaknya barang atau layanan yang dibeli.</small></label><label><span>Harga satuan (Rp) <i class="req">*</i></span><input id="eh" type="number" min="0" placeholder="Contoh: 15000"><small class="hint">Harga untuk 1 unit, ditulis angka saja tanpa titik atau koma.</small></label><label>Total biaya (otomatis)<b id="et" class="tot">Rp0</b><small class="hint">Jumlah unit × harga satuan. Tidak perlu diisi.</small></label><label>Catatan (boleh kosong)<input id="ec" placeholder="Contoh: ukuran sedang"><small class="hint">Info tambahan, misalnya ukuran, warna, atau alasan membeli.</small></label><button class="btn" id="adde">Simpan biaya</button></div></div>'+
 rincian(exps)+
 rekap("Biaya per metode bayar",exps,"metode","Belum dicatat")+rekap("Biaya per penerima / vendor",exps,"vendor","Belum dicatat")+breakdown(exps,op))+
 sec("riwayat",intro("Semua transaksi, baik penjualan maupun biaya, urut dari yang terbaru.")+'<div class="panel" style="margin-top:16px"><h2>Riwayat transaksi</h2><div class="scroll"><table><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Jenis</th><th class="n">Jumlah</th><th class="noprint"></th></tr></thead><tbody>'+
 S.tx.slice().sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:b.id-a.id}).map(function(t){var s=t.type=="sale",x=t.batal;return '<tr'+(x?' class="void"':'')+'><td>'+t.date+'</td><td>'+esc(t.desc)+'</td><td><span class="badge">'+(x?"Dibatalkan":s?"Penjualan":esc(t.jenis||"Lainnya"))+'</span></td><td class="n '+(x?"":(s?"ok":"bad"))+'">'+(s?"+":"−")+rp(t.amount)+'</td><td class="noprint">'+(s&&t.items?'<button class="btn alt" data-st="'+t.id+'">Struk</button> ':"")+(s&&t.items&&!x&&!t.awal?(CC==t.id?'<span class="muted">Yakin?</span> <button class="btn" data-cy="'+t.id+'">Ya, batalkan</button> <button class="btn alt" data-cn="1">Tidak</button>':'<button class="btn alt" data-cx="'+t.id+'">Batalkan</button>'):"")+'</td></tr>'}).join("")+'</tbody></table></div></div>')}

function render(){document.getElementById("main").innerHTML={toko:viewToko,stok:viewStok,uang:viewUang}[tab]();
 Array.prototype.forEach.call(document.querySelectorAll("#tabs button"),function(b){b.setAttribute("aria-selected",b.dataset.t==tab)})}

document.getElementById("tabs").addEventListener("click",function(e){var t=e.target.dataset.t;if(t){tab=t;render()}});
document.getElementById("main").addEventListener("click",function(e){
 var d=e.target.dataset,id=+(d.add||d.rm||d.rs||d.mn||d.del||0),p=S.products.find(function(x){return x.id==id});
 if(d.add){cart[id]=(cart[id]||0)+1}
 else if(d.rm){cart[id]--;if(cart[id]<=0)delete cart[id]}
 else if(d.rs){adjust(p,"in",10,"Restock cepat (+10)");toast("Stok "+p.name+" ditambah 10")}
 else if(d.mn){if(!adjust(p,"out",1,"Koreksi cepat (−1)"))return;toast("Stok "+p.name+" dikurangi 1")}
 else if(e.target.id=="adj"){var sp=S.products.find(function(x){return x.id==document.getElementById("sp").value}),ty=document.getElementById("st").value,sq=+document.getElementById("sq").value;if(!sp||!adjust(sp,ty,sq,document.getElementById("sa").value,document.getElementById("sc").value.trim()))return;toast("Stok "+sp.name+(ty=="out"?" dikurangi ":" ditambah ")+sq)}
 else if(d.del){S.products=S.products.filter(function(x){return x.id!=id});delete cart[id];save();toast("Produk dihapus")}
 else if(d.ex){var ex={ed:today(),en:"NT-002",ek:"Beli plastik kemasan",ej:"Kemasan",ev:"Toko Plastik Maju",em:"Tunai",eq:"3",eh:"15000",ec:"Ukuran sedang"};Object.keys(ex).forEach(function(k){document.getElementById(k).value=ex[k]});document.getElementById("et").textContent=rp(45000);return}
 else if(d.sub){SUB=d.sub}
 else if(d.more){MORE=!MORE}
 else if(d.rp){F.a="";F.b=""}
 else if(d.cc){cart={};toast("Keranjang dikosongkan")}
 else if(d.cx){CC=+d.cx}
 else if(d.cn){CC=null}
 else if(d.cy){cancelOrder(+d.cy);CC=null}
 else if(d.st){var tt=S.tx.find(function(x){return x.id==d.st});if(tt)showOrder({tid:tt.id,no:"PSN-"+String(tt.id).padStart(4,"0"),date:tt.date,items:tt.items,total:tt.amount,batal:tt.batal});return}
 else if(d.xl){exportExcel();exportDialog();return}
 else if(d.pr){doPrint(d.pr);return}
 else if(d.cs){lastOrder=null}
 else if(d.dx){S.tx=S.tx.filter(function(x){return x.id!=d.dx});save();toast("Biaya dihapus")}
 else if(e.target.id=="co"){
  var rev=0,hpp=0,n=0,det=[],its=[];Object.keys(cart).forEach(function(k){var q=cart[k],pr=S.products.find(function(x){return x.id==k});pr.stock-=q;S.log.push({id:nid(S.log),date:today(),name:pr.name,type:"out",qty:q,reason:"Penjualan online",note:"",after:pr.stock});rev+=pr.price*q;hpp+=pr.cost*q;n+=q;det.push(pr.name+" ×"+q);its.push({id:pr.id,n:pr.name,q:q,p:pr.price,c:pr.cost})});
  S.tx.push({id:nid(S.tx),date:today(),type:"sale",desc:"Pesanan online: "+det.join(", "),amount:rev,hpp:hpp,items:its});lastOrder={tid:S.tx[S.tx.length-1].id,no:"PSN-"+String(S.tx[S.tx.length-1].id).padStart(4,"0"),date:today(),items:its,total:rev};cart={};save();toast("Pesanan berhasil, stok diperbarui")}
 else if(e.target.id=="addp"){
  var nm=document.getElementById("pn").value.trim(),pp=+document.getElementById("pp").value,pc=+document.getElementById("pc").value,ps=+document.getElementById("ps").value;
  if(!nm||pp<=0){toast("Isi nama dan harga jual produk");return}
  S.products.push({id:nid(S.products),name:nm,price:pp,cost:pc,stock:ps,img:newImg});newImg="";save();toast("Produk disimpan")}
 else if(e.target.id=="adde"){
  var g=function(k){return document.getElementById(k).value.trim()},dt=g("ed"),ds=g("ek"),qy=+g("eq")||0,un=+g("eh")||0;
  var kurang=!dt?"Tanggal pengeluaran belum diisi":!ds?"Keterangan belum diisi: tulis untuk apa uang dikeluarkan":qy<=0?"Jumlah unit harus lebih dari 0":un<=0?"Harga satuan belum diisi (angka saja, contoh 15000)":"";
  if(kurang){toast(kurang);return}
  S.tx.push({id:nid(S.tx),date:dt,type:"exp",desc:ds,jenis:g("ej"),nota:g("en"),vendor:g("ev"),metode:g("em"),qty:qy,unit:un,amount:qy*un,note:g("ec")});save();toast("Biaya disimpan")}
 else return;
 render()});
render();
document.getElementById("main").addEventListener("change",function(e){
 if(e.target.id=="st"){document.getElementById("sa").innerHTML=opts(e.target.value=="out"?ALASAN_OUT:ALASAN_IN);return}
 var fk={fj:"j",fa:"a",fb:"b"}[e.target.id];if(fk){F[fk]=e.target.value;render();return}
 var f=e.target.files&&e.target.files[0];if(!f)return;
 shrink(f,function(url){
  if(e.target.dataset.img){var p=S.products.find(function(x){return x.id==e.target.dataset.img});p.img=url;save();render();toast("Foto produk diperbarui")}
  else if(e.target.id=="pi"){newImg=url;toast("Foto dipilih, lanjut simpan produk")}})});
document.getElementById("main").addEventListener("input",function(e){if(e.target.id=="eq"||e.target.id=="eh"){var q=+document.getElementById("eq").value||0,h=+document.getElementById("eh").value||0;document.getElementById("et").textContent=rp(q*h)}});
