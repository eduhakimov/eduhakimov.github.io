// Kutubxonasiz .docx: ZIP (store) + OpenXML
const fs=require('fs'),T=new TextEncoder();
const crcT=[...Array(256)].map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0});
const crc=b=>{let c=~0;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return ~c>>>0};
function zip(f){let L=[],C=[],o=0;for(const[n,s]of Object.entries(f)){const N=T.encode(n),d=T.encode(s),h=new DataView(new ArrayBuffer(26));
 h.setUint16(0,20,1);h.setUint16(2,0x800,1);h.setUint16(8,0x21,1);h.setUint32(10,crc(d),1);h.setUint32(14,d.length,1);h.setUint32(18,d.length,1);h.setUint16(22,N.length,1);
 const H=new Uint8Array(h.buffer);L.push(Uint8Array.of(80,75,3,4),H,N,d);
 const t=new DataView(new ArrayBuffer(16));t.setUint32(12,o,1);const z=new Uint8Array(t.buffer);
 C.push(Uint8Array.of(80,75,1,2,20,0),H.slice(0,26),z.slice(0,2).fill(0),z.slice(2,4),z.slice(4,6),z.slice(6,10),z.slice(12,16),N);o+=30+N.length+d.length}
 const cl=C.reduce((a,x)=>a+x.length,0),e=new DataView(new ArrayBuffer(22)),n=Object.keys(f).length;e.setUint32(0,0x06054b50,1);e.setUint16(8,n,1);e.setUint16(10,n,1);e.setUint32(12,cl,1);e.setUint32(16,o,1);
 return Buffer.concat([...L,...C,new Uint8Array(e.buffer)].map(Buffer.from))}
const x=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),W='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"',D='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const tw=cm=>Math.round(cm*567);
const p=(t,o={})=>`<w:p><w:pPr>${o.st?`<w:pStyle w:val="${o.st}"/>`:''}</w:pPr>`+t.split('\n').map((q,i)=>`<w:r>${i?'<w:br/>':''}<w:t xml:space="preserve">${x(q)}</w:t></w:r>`).join('')+'</w:p>';
const st=(id,nm,pp,rp='')=>`<w:style w:type="paragraph" w:customStyle="1" w:styleId="${id}"><w:name w:val="${nm}"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr>${pp}</w:pPr><w:rPr>${rp}</w:rPr></w:style>`;
const styles=D+`<w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman" w:eastAsia="Times New Roman"/><w:sz w:val="28"/><w:szCs w:val="28"/><w:lang w:val="uz-Latn-UZ"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="0" w:line="360" w:lineRule="auto"/></w:pPr></w:style>`
+st('Manzil','Manzil',`<w:spacing w:line="240" w:lineRule="auto"/><w:ind w:left="${tw(8)}"/>`)+st('Nom','Hujjat nomi','<w:spacing w:before="360" w:after="240"/><w:jc w:val="center"/>','<w:b/>')+st('Matn','Asosiy matn',`<w:ind w:firstLine="${tw(1.25)}"/><w:jc w:val="both"/>`)
+st('Imzo','Imzo',`<w:tabs><w:tab w:val="right" w:pos="${tw(16.5)}"/></w:tabs><w:spacing w:before="480"/>`)+'</w:styles>';
const body=p("Zarafshon davlat universiteti\nrektori A.\u00a0B.\u00a0Karimovga\n2-kurs talabasi O\u2018g\u2018iloy G\u2018ulomovadan",{st:'Manzil'})+p('ARIZA',{st:'Nom'})+p("Oilaviy sharoitim tufayli menga 2027-yil 11-yanvardan 15-yanvargacha darslardan ruxsat berishingizni so\u2018rayman.",{st:'Matn'})
+`<w:p><w:pPr><w:pStyle w:val="Imzo"/></w:pPr><w:r><w:t>2027-yil 8-yanvar</w:t></w:r><w:r><w:tab/><w:t>O\u2018.\u00a0G\u2018ulomova</w:t></w:r></w:p>`;
const f={'[Content_Types].xml':D+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>',
'_rels/.rels':D+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
'word/_rels/document.xml.rels':D+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>','word/styles.xml':styles,
'word/document.xml':D+`<w:document ${W}><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="850" w:bottom="1134" w:left="1701" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`};
fs.writeFileSync(process.argv[2],zip(f));
