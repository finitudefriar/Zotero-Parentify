/* Pure identifier, candidate and evidence functions. No Zotero writes. */
var PBCore = (() => {
 const clean = x => String(x ?? '').trim().replace(/\s+/g,' ');
 const norm = x => clean(x).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const doi = x => {let m=String(x??'').match(/10\.\d{4,9}\/[\w.\-;()/:+%<>]+/i); if(!m)return '';let s=m[0].replace(/[.,;:]+$/,'');while(s.endsWith(')')&&(s.match(/\)/g)||[]).length>(s.match(/\(/g)||[]).length)s=s.slice(0,-1);return s.toLowerCase();};
 function isbn(x){let s=String(x).replace(/[^0-9X]/gi,'').toUpperCase(); if(s.length===10&&/^\d{9}[\dX]$/.test(s)&&[...s].reduce((a,b,i)=>a+(b==='X'?10:+b)*(10-i),0)%11===0)return s;if(/^97[89]\d{10}$/.test(s)&&[...s].reduce((a,b,i)=>a+Number(b)*(i%2?3:1),0)%10===0)return s;return '';}
 function isbn13(x){let s=isbn(x);if(s.length!==10)return s;let a='978'+s.slice(0,9);return a+(10-[...a].reduce((v,b,i)=>v+Number(b)*(i%2?3:1),0)%10)%10;}
 const registry=[
 ['jstor', /(?:jstor\s*:\s*|jstor\.org\/(?:stable\/pdf|stable)\/)([a-z0-9.\-]+)(?=[\s/?#.,;)]|$)/i, v=>`https://www.jstor.org/stable/${v.replace(/\.pdf$/i,'')}`],
 ['arxiv', /(?:arxiv\s*:\s*|arxiv\.org\/(?:abs|pdf|html)\/)(\d{4}\.\d{4,5}(?:v\d+)?|[a-z][a-z.\-]+\/\d{7}(?:v\d+)?)/i, v=>`https://arxiv.org/abs/${v}`],
 ['nber', /(?:nber\s*:\s*|nber\.org\/(?:papers|working-papers)\/)(w\d{3,7})\b/i, v=>`https://www.nber.org/papers/${v}`],
 ['ssrn', /(?:ssrn\s*:\s*|(?:abstract_id|abstract)=)(\d{4,10})\b/i, v=>`https://papers.ssrn.com/sol3/papers.cfm?abstract_id=${v}`],
 ['pmcid', /\bPMC\d{4,12}\b/i, v=>`https://pmc.ncbi.nlm.nih.gov/articles/${v.toUpperCase()}/`],
 ['pmid', /(?:PMID\s*:?\s*|pubmed\.ncbi\.nlm\.nih\.gov\/)(\d{4,10})\b/i, v=>`https://pubmed.ncbi.nlm.nih.gov/${v}/`],
 ['repec', /\b(RePEc:[a-z0-9:_.\-]+(?:\/[a-z0-9_.\-]+)*)/i, v=>`https://ideas.repec.org/cgi-bin/htsearch?q=${encodeURIComponent(v)}`],
 ['handle', /(?:hdl\.handle\.net\/|handle\s*:\s*)(\d+(?:\.\d+)*\/[a-z0-9_.\-]+)/i, v=>`https://hdl.handle.net/${v}`],
 ['ads', /(?:ADS\s*:\s*|ui\.adsabs\.harvard\.edu\/abs\/)(\d{4}[a-z0-9.&]{15})/i, v=>`https://ui.adsabs.harvard.edu/abs/${v}/abstract`],
 ['lccn', /(?:LCCN\s*:\s*|lccn\.loc\.gov\/)([a-z]{0,3}\d{8,10})\b/i, v=>`https://lccn.loc.gov/${v}`],
 ];
 // Recognize identifiers by their source spans. URLs own their complete span;
 // only a known canonical locator may assert a typed identity within that span.
 // A DOI owns its suffix, even when that suffix happens to pass ISBN validation.
 function recognize(input){
  let t=clean(input), hits=[], spans=[];if(!t)return [];
  const overlaps=(start,end)=>spans.some(s=>start<s.end&&end>s.start);
  const occupy=(start,end)=>spans.push({start,end});
  const add=(kind,value,url,start)=>{if(value)hits.push({kind,value,url,start});};
  const fromRegistry=(kind,m,url,start)=>{let v=m[1]||m[0];if(kind==='jstor')v=v.replace(/\.pdf$/i,'');if(kind==='pmcid')v=v.toUpperCase();add(kind,v,url(v),start);};
  // Exact host and path rules prevent a generic URL or lookalike hostname from
  // asserting an identifier merely because it contains an identifier-like token.
  const canonical={
   jstor:['jstor.org',/^\/stable\/(?:pdf\/)?[a-z0-9.\-]+(?:\/|$)/i],
   arxiv:['arxiv.org',/^\/(?:abs|pdf|html)\/(?:\d{4}\.\d{4,5}(?:v\d+)?|[a-z][a-z.\-]+\/\d{7}(?:v\d+)?)(?:\.pdf)?\/?$/i],
   nber:['nber.org',/^\/(?:papers|working-papers)\//i],
   ssrn:['papers.ssrn.com',/^\/sol3\/papers\.cfm$/i],
   pmcid:['pmc.ncbi.nlm.nih.gov',/^\/articles\/PMC\d{4,12}(?:\/|$)/i],
   pmid:['pubmed.ncbi.nlm.nih.gov',/^\/\d{4,10}(?:\/|$)/],
   handle:['hdl.handle.net',/^\/\d+(?:\.\d+)*\//],
   ads:['ui.adsabs.harvard.edu',/^\/abs\//i],
   lccn:['lccn.loc.gov',/^\/[a-z]{0,3}\d{8,10}(?:\/|$)/i]
  };
  for(let m of t.matchAll(/https?:\/\/[^\s<>"']+/gi)){
   let u=m[0].replace(/[.,;]+$/,'');while(u.endsWith(')')&&(u.match(/\)/g)||[]).length>(u.match(/\(/g)||[]).length)u=u.slice(0,-1);
   occupy(m.index,m.index+m[0].length);
   try{let a=new URL(u);if(a.username||a.password||!a.hostname.includes('.')||/^(localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|0\.)/i.test(a.hostname))continue;
    let host=a.hostname.toLowerCase().replace(/^www\./,''), path=a.pathname, found=false;
    if(['doi.org','dx.doi.org'].includes(host)){let raw=path.slice(1);try{raw=decodeURIComponent(raw);}catch{}let v=/^10\.\d{4,9}\//i.test(raw)&&doi(raw);if(v&&v===raw.toLowerCase()){add('doi',v,`https://doi.org/${v}`,m.index);found=true;}}
    if(!found&&host==='openlibrary.org'){let match=path.match(/^\/isbn\/([0-9X-]+)\/?$/i),v=match&&isbn(match[1]);if(v){add('isbn',v,`https://openlibrary.org/isbn/${v}`,m.index);found=true;}}
    if(!found)for(let [kind,re,url] of registry){let rule=canonical[kind];if(!rule||host!==rule[0]||!rule[1].test(path))continue;
     // Only SSRN uses a query parameter as its canonical identifier.
     let valueText=host+path;if(kind==='ssrn'){let v=a.searchParams.get('abstract_id')||a.searchParams.get('abstract');if(!/^\d{4,10}$/.test(v||''))continue;valueText='SSRN: '+v;}
     if(kind==='jstor')valueText=valueText.replace(/\/$/,'');
     let match=valueText.match(re);if(match){fromRegistry(kind,match,url,m.index);found=true;break;}
    }
    if(!found)add('url',u,u,m.index);
   }catch{}
  }
  // Compare candidate spans before choosing interpretations. The outer token
  // wins over an embedded token; a labelled handle can therefore stay a handle.
  let typed=[];
  for(let m of t.matchAll(/10\.\d{4,9}\/[\w.\-;()/:+%<>]+/gi))typed.push({kind:'doi',m});
  for(let [kind,re,url] of registry)for(let m of t.matchAll(new RegExp(re.source,re.flags+'g')))typed.push({kind,m,url});
  for(let {kind,m,url} of typed.sort((a,b)=>a.m.index-b.m.index||b.m[0].length-a.m[0].length)){
   let end=m.index+m[0].length;if(overlaps(m.index,end))continue;
   if(kind==='doi'){let v=doi(m[0]);if(!v)continue;add(kind,v,`https://doi.org/${v}`,m.index);}else fromRegistry(kind,m,url,m.index);
   occupy(m.index,end);
  }
  if(/^\d{4}\.\d{4,5}(v\d+)?$/i.test(t)||/^[a-z][a-z.\-]+\/\d{7}(v\d+)?$/i.test(t))add('arxiv',t,`https://arxiv.org/abs/${t}`,0);
  if(/^w\d{3,7}$/i.test(t))add('nber',t.toLowerCase(),`https://www.nber.org/papers/${t.toLowerCase()}`,0);
  // Mask owned spans with non-whitespace separators so a numeric match cannot
  // consume a fragment of a DOI or URL together with a later independent ISBN.
  let remaining=t;for(let {start,end} of spans)remaining=remaining.slice(0,start)+'#'.repeat(end-start)+remaining.slice(end);
  for(let m of remaining.matchAll(/(?:ISBN(?:-1[03])?\s*:?\s*)?\b(?:97[89](?:[\s-]*\d){10}|\d(?:[\s-]*\d){8}[\s-]*[\dX])\b/gi)){
   if(overlaps(m.index,m.index+m[0].length))continue;let v=isbn(m[0].replace(/^ISBN(?:-1[03])?\s*:?\s*/i,''));if(v)add('isbn',v,`https://openlibrary.org/isbn/${v}`,m.index);
  }
  let seen=new Set(),out=[];for(let {kind,value,url} of hits.sort((a,b)=>a.start-b.start)){let k=identifierKey({kind,value});if(k&&!seen.has(k)){seen.add(k);out.push({kind,value,url});}}return out;
 }

 const year=x=>String(x??'').match(/\b(?:1[5-9]\d{2}|20\d{2}|21\d{2})\b/)?.[0]||'';
 const creatorName=c=>clean(c.name||[c.firstName,c.lastName].filter(Boolean).join(' '));
 const author=c=>{if(typeof c==='string'){let a=clean(c);if(a.includes(',')){let [lastName,...f]=a.split(',');return {firstName:clean(f.join(',')),lastName:clean(lastName),creatorType:'author'};}return {name:a,creatorType:'author'};}return c.family?{firstName:c.given||'',lastName:c.family,creatorType:'author'}:{name:clean(c.name||c.literal||''),creatorType:'author'};};
 const types={'journal-article':'journalArticle','book':'book','monograph':'book','edited-book':'book','book-chapter':'bookSection','book-section':'bookSection','proceedings-article':'conferencePaper','posted-content':'preprint','report':'report','dissertation':'thesis','reference-entry':'encyclopediaArticle','dataset':'dataset'};
 function crossref(m){let date=(m.published||m.issued||m['published-print']||m['published-online'])?.['date-parts']?.[0]?.join('-');let r={itemType:types[m.type]||'document',title:m.title?.[0],creators:[...(m.author||[]).map(author),...(m.editor||[]).map(c=>({...author(c),creatorType:'editor'}))],date,DOI:doi(m.DOI),ISBN:m.ISBN?.join(' '),ISSN:m.ISSN?.join(' '),url:m.URL,volume:m.volume,issue:m.issue,pages:m.page,publisher:m.publisher,abstractNote:m.abstract?.replace(/<[^>]*>/g,' '),language:m.language,edition:m.edition,series:m['series-title']?.[0]};if(/^10\.3386\/w\d+$/i.test(r.DOI)){r.itemType='report';r.institution='National Bureau of Economic Research';r.reportNumber=r.DOI.split('/w')[1];}if(r.itemType==='bookSection')r.bookTitle=m['container-title']?.[0];else if(r.itemType==='conferencePaper')r.proceedingsTitle=m['container-title']?.[0];else if(r.itemType==='journalArticle')r.publicationTitle=m['container-title']?.[0];return r;}
 function datacite(m){let t=m.types?.resourceTypeGeneral;let type={Text:'document',Book:'book',BookChapter:'bookSection',JournalArticle:'journalArticle',Preprint:'preprint',Report:'report',Dissertation:'thesis',Dataset:'dataset',ConferencePaper:'conferencePaper'}[t]||'document';return {itemType:type,title:m.titles?.[0]?.title,creators:(m.creators||[]).map(c=>author({family:c.familyName,given:c.givenName,name:c.name})),date:m.publicationYear,DOI:doi(m.doi),url:m.url,publisher:m.publisher,abstractNote:m.descriptions?.find(x=>x.descriptionType==='Abstract')?.description,language:m.language};}
 const fields=['title','shortTitle','date','publicationTitle','bookTitle','proceedingsTitle','publisher','place','volume','issue','pages','edition','series','seriesTitle','seriesNumber','reportNumber','reportType','institution','university','thesisType','conferenceName','archive','archiveLocation','repository','repositoryLocation','DOI','ISBN','ISSN','url','abstractNote','language','rights','extra','versionNumber','accessDate'];
 function record(raw,id,source){let r={itemType:clean(raw.itemType)||'document',creators:(raw.creators||[]).filter(c=>creatorName(c)).map(c=>{let a={creatorType:c.creatorType||'author'};if(c.name||c.fieldMode===1)a.name=clean(c.name||c.lastName);else {a.firstName=clean(c.firstName);a.lastName=clean(c.lastName);}return a;}),source,id};for(let f of fields)if(raw[f]!=null&&clean(raw[f]))r[f]=clean(raw[f]);if(!r.title||r.title.length<3||!r.creators.length&&!r.date&&!r.DOI&&!r.ISBN)return null;return r;}
 // Shared identity policy: typed bibliographic identifiers are comparable within their
 // namespace; URLs are locators, and ISBNs can identify a containing volume.
 const identityKinds=new Set(['doi','isbn',...registry.map(([kind])=>kind)]);
 function identifierKey(a){if(!a||!identityKinds.has(a.kind)&&a.kind!=='url')return '';let v=clean(a.value);if(a.kind==='doi')v=doi(v);else if(a.kind==='isbn')v=isbn13(v);else if(a.kind==='url'){try{v=new URL(v).href;}catch{return '';}}else if(!['handle','ads','jstor'].includes(a.kind))v=v.toLowerCase();return v?a.kind+':'+v:'';}
 function idKeys(r){let set=new Set(),add=a=>{let k=identifierKey(a);if(k)set.add(k);};add({kind:'doi',value:r.DOI});if(isbn13(r.ISBN||''))add({kind:'isbn',value:r.ISBN});for(let a of recognize(r.ISBN||''))if(a.kind==='isbn')add(a);for(let m of String(r.ISBN||'').matchAll(/[0-9X-]{10,17}/gi))add({kind:'isbn',value:m[0]});add(r.id);for(let a of recognize([r.url,r.extra].filter(Boolean).join(' ')))if(a.kind!=='url')add(a);return set;}
 function namespaceKeys(keys,kind){let v=[...keys].filter(k=>k.startsWith(kind+':'));if(kind==='arxiv')v=v.filter(k=>/v\d+$/.test(k)||!v.some(x=>x.replace(/v\d+$/,'')===k&&x!==k));return v;}
 function identityConflict(a,b,{checkInternal=true}={}){for(let kind of identityKinds){let x=namespaceKeys(a,kind),y=namespaceKeys(b,kind);if(x.length&&y.length&&!x.some(k=>y.includes(k)))return true;
   // A single-record namespace with incompatible values is ambiguous even if
   // one value overlaps. ISBN and handles can legitimately have multiple aliases.
   if(!['isbn','handle','repec'].includes(kind)&&(x.length>1||(checkInternal||x.length>0)&&y.length>1))return true;
  }return false;}
 function sharedIdentity(a,b,type){return [...a].some(k=>b.has(k)&&!k.startsWith('url:')&&(!k.startsWith('isbn:')||type==='book'));}
 function descriptiveSame(a,b){return !!a&&!!b&&a.itemType===b.itemType&&norm(a.title)===norm(b.title)&&!!year(a.date)&&year(a.date)===year(b.date)&&!!a.creators?.length&&!!b.creators?.length&&norm(creatorName(a.creators[0]))===norm(creatorName(b.creators[0]));}
 function same(a,b){if(!a||!b||a.itemType!==b.itemType)return false;let x=idKeys(a),y=idKeys(b);if(identityConflict(x,y))return false;if(sharedIdentity(x,y,a.itemType))return norm(a.title)===norm(b.title)||!a.title||!b.title;return descriptiveSame(a,b);}
 function merge(a,b){if(!same(a,b))return a;let c={...a};for(let f of fields)if(!c[f]&&b[f])c[f]=b[f];if(!c.creators.length)c.creators=b.creators;c.source=a.source+'; '+b.source;return c;}
 function match(r,ev){let name=norm(ev.filename), title=norm(r.title), doc=norm(ev.opening), y=year(r.date), keys=idKeys(r), fileIDs=new Set(recognize([ev.filename,ev.url].join(' ')).map(identifierKey).filter(Boolean)), exact=sharedIdentity(keys,fileIDs,r.itemType);if(identityConflict(keys,fileIDs))return {strong:false,reason:'Conflicting or ambiguous identifier evidence in record or attachment filename/URL'};let authorNames=(r.creators||[]).map(c=>norm(c.lastName||c.name)).filter(x=>x.length>=3);let openingKeys=new Set(recognize(ev.opening||'').map(identifierKey).filter(Boolean)),openingID=sharedIdentity(keys,openingKeys,r.itemType);if(!exact&&identityConflict(keys,openingKeys,{checkInternal:false}))return {strong:false,reason:'Opening text contains ambiguous comparable identifiers; verify document identity'};let named=title.length>=16&&(name.includes(title)||doc.includes(title))&&authorNames.some(a=>name.includes(a)||doc.includes(a));let dated=!!y&&(name.includes(y)||doc.includes(y));if((exact&&(named||!ev.opening&&name.length>0))||(openingID&&named))return {strong:true,reason:'Matching identifier in attachment filename, URL or corroborated opening page'};if(named&&dated&&['book','bookSection','journalArticle','report','preprint','conferencePaper'].includes(r.itemType)){if(['book','bookSection','preprint','report'].includes(r.itemType)&&!exact)return {strong:false,reason:'Title/author match; edition or manifestation needs review'};return {strong:true,reason:'Title, author and date match attachment evidence'};}return {strong:false,reason:'Insufficient independent evidence of attachment identity; selected text may be a citation'};}
 return {clean,norm,doi,isbn,isbn13,recognize,year,creatorName,author,crossref,datacite,fields,record,identifierKey,idKeys,identityConflict,sharedIdentity,descriptiveSame,same,merge,match};
})();
if(typeof module!=='undefined')module.exports=PBCore;
