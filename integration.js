/* Parentify UI boundary: no bibliographic mutations. */
var ParentifyIntegration = function({Z,C,ID,P,get,set,run,isAttachment,log,rootURI,recover,clearHistory,configureAI,disableAI,aiStatus}){
 const paneID='parentify-preferences', action='Build Parent Item', def='Ctrl+Alt+P';
 const windows=new Map(), readerDocs=new Map(), handlers=[], menus=[], nodes=new Set(), popupCleanups=new Set();
 let stopped=false,pane=null,observer=null;
 const status={bootstrap:'initialized',readerMenu:'pending',readerPopup:'pending',readerToolbar:'pending',libraryMenu:'pending',toolsMenu:'pending',preferences:'pending',attachmentFields:'waiting for window',shortcut:'waiting for window',readerKeys:'waiting for Reader',lastReaderEvent:'none',lastFieldEvent:'none',lastDispatch:'none',lastOperation:'none'};
 function report(){return ['Parentify 1.0.3',`Zotero: ${Z.version||'unknown'}`,`Platform: ${Z.platform||'unknown'}`,`Shortcut: ${get('shortcutEnabled','true')==='false'?'disabled':get('shortcut',def)}`,...Object.entries(status).map(([k,v])=>`${k}: ${v}`)].join('\n');}
 function mark(k,v){status[k]=v;try{set('diagnostics',report());}catch{}}
 function fail(k,e){mark(k,'failed ('+(e?.name||'Error')+')');log(e);}
 function guard(k,f){try{return f();}catch(e){fail(k,e);}}
 function valid(a){return isAttachment(a)&&Z.Libraries.get(a.libraryID)?.editable!==false;}
 function dispatch(ids,text='',surface='unknown'){if(stopped)return;let a=ids.map(id=>Z.Items.get(id));if(!a.length||!a.every(valid))return;mark('lastDispatch',surface);return run(ids,String(text||'').slice(0,4000));}
 function keyString(e){if(!e||!e.key||!(/^[a-z]$/i.test(e.key))||!(e.ctrlKey||e.altKey||e.metaKey)||e.getModifierState?.('AltGraph'))return '';return [e.ctrlKey&&'Ctrl',e.altKey&&'Alt',e.shiftKey&&'Shift',e.metaKey&&'Meta',e.key.toUpperCase()].filter(Boolean).join('+');}
 function matches(e){return !e.defaultPrevented&&!e.repeat&&get('shortcutEnabled','true')!=='false'&&keyString(e)===get('shortcut',def);}
 function consume(e){e.preventDefault();e.stopImmediatePropagation?.();e.stopPropagation();}
 function selected(node,doc,field){try{if(typeof node?.selectionStart==='number')return node.selectionEnd>node.selectionStart?node.value.slice(node.selectionStart,node.selectionEnd):'';let sel=doc?.getSelection?.();return sel?.anchorNode&&field?.contains(sel.anchorNode)&&field?.contains(sel.focusNode)?sel.toString():'';}catch{return '';}}
 function fieldContext(event){let path=event.composedPath?.()||[event.target];let box=path.find(n=>n?.localName==='attachment-box');let f=path.find(n=>n&&['fileName','title','url'].includes(n.id));if(!box||!f||box.hidden||!valid(box.item))return null;let input=path.find(n=>typeof n?.selectionStart==='number')||f.ref||f.querySelector?.('input,textarea');let text=selected(input,f.ownerDocument,f);if(f.id==='url'&&!text)text=String(box.item.getField('url')||'');return {ids:[box.item.id],text,field:f,box,input};}
 function fieldCommand(popup,c){let doc=popup.ownerDocument, el=doc.createXULElement('menuitem');el.setAttribute('label',action);el.setAttribute('data-parentify','true');if(rootURI){el.setAttribute('class','menuitem-iconic');el.setAttribute('image',rootURI+'icons/menu.svg');el.style?.setProperty('-moz-context-properties','fill,stroke');}el.addEventListener('command',()=>dispatch(c.ids,c.text,'attachment '+c.field.id));popup.appendChild(el);nodes.add(el);let clean=()=>{el.remove();nodes.delete(el);popup.removeEventListener('popuphidden',clean);popupCleanups.delete(clean);};popupCleanups.add(clean);popup.addEventListener('popuphidden',clean);return el;}
 function fieldMenu(w,e){let c=fieldContext(e);if(!c)return;mark('lastFieldEvent',c.field.id+' received');let doc=w.document;
  // URL already owns a native popup; append to that exact popup before native handler opens it.
  if(c.field.id==='url'){let popup=c.box.querySelector('#url-menu');if(!popup)return;popup.querySelector('[data-parentify]')?.remove();fieldCommand(popup,c);mark('lastFieldEvent','url command appended');return;}
  // For editable-text, reuse Zotero's own edit menu builder in a scoped popup.
  // Only suppress the original event after the native commands and our entry are ready.
  let helper=Z.Utilities?.Internal?.updateEditContextMenu;if(!helper)return;
  let popup=doc.createXULElement('menupopup');popup.setAttribute('data-parentify-popup','true');let parent=doc.querySelector('popupset')||doc.documentElement;parent.appendChild(popup);nodes.add(popup);
  const cleanup=()=>{popup.remove();nodes.delete(popup);};
  try{let el=fieldCommand(popup,c);helper.call(Z.Utilities.Internal,popup,c.input||c.field);if(!popup.querySelector('[data-edit-menu-item]'))throw Error('Native edit menu unavailable');popup.addEventListener('popuphidden',cleanup,{once:true});popup.openPopupAtScreen(e.screenX+1,e.screenY+1,true);e.preventDefault();e.stopImmediatePropagation();mark('lastFieldEvent',c.field.id+' command appended');}catch(err){cleanup();fail('lastFieldEvent',err);}
 }
 function readerByWindow(w){try{return Z.Reader.getByTabID(w.Zotero_Tabs.selectedID);}catch{return null;}}
 function activeDoc(root){let d=root;for(let i=0;i<8;i++){try{let next=d.activeElement?.contentDocument;if(!next||next===d)break;d=next;}catch{break;}}return d;}
 function readerText(r,params={},doc=null){
  for(const read of [()=>params.annotation?.text,()=>params.selectedText,()=>params.text,()=>params.selection?.text])try{let t=read();if(typeof t==='string'&&t.trim())return t;}catch{}
  // No cached previous selections. Read the currently focused document or live selection state.
  try{let d=doc||r._iframeWindow?.document;if(d){let focused=activeDoc(d);let t=focused?.getSelection?.()?.toString();if(t?.trim())return t;}}catch{}
  try{let ir=r._internalReader, s=ir?._state;if(!s)return '';let primary=ir._lastView===ir._primaryView, secondary=ir._lastView===ir._secondaryView&&!!ir._secondaryView;let p=secondary?s.secondaryViewSelectionPopup:primary?s.primaryViewSelectionPopup:null;let t=p?.annotation?.text;if(typeof t==='string'&&t.trim())return t;let a=s.primaryViewSelectionPopup?.annotation?.text,b=s.secondaryViewSelectionPopup?.annotation?.text;if(!secondary&&!primary&&a&&!b)return a;if(!secondary&&!primary&&b&&!a)return b;let legacy=s.textSelectionPopup?.annotation?.text;return typeof legacy==='string'?legacy:'';}catch{return '';}
 }
 function readerTarget(r){try{return valid(Z.Items.get(r.itemID))&&!r._isUninitialized&&!r._isTabClosed;}catch{return false;}}
 function readerKey(r,d,e){if(!matches(e)||!readerTarget(r)||e.target?.closest?.('input,textarea,[contenteditable=true]'))return;let text=readerText(r,{},d);consume(e);dispatch([r.itemID],text,'reader shortcut');}
 function bindDoc(r,d){if(!d||readerDocs.has(d)||stopped)return;let key=e=>guard('readerKeys',()=>readerKey(r,d,e));let load=()=>guard('readerKeys',()=>bindReader(r));d.addEventListener('keydown',key,true);d.addEventListener('load',load,true);let unload=()=>unbindDoc(d);d.defaultView?.addEventListener('unload',unload,{once:true});readerDocs.set(d,{r,key,load,unload});mark('readerKeys','attached');}
 function unbindDoc(d){let h=readerDocs.get(d);if(!h)return;try{d.removeEventListener('keydown',h.key,true);d.removeEventListener('load',h.load,true);d.defaultView?.removeEventListener('unload',h.unload);}catch{}readerDocs.delete(d);}
 function bindReader(r,doc){if(!r||stopped)return;let root=doc||r._iframeWindow?.document;let visit=(d,n)=>{if(!d||n>5)return;bindDoc(r,d);for(let f of d.querySelectorAll?.('iframe')||[])try{visit(f.contentDocument,n+1);}catch{}};visit(root,0);}
 function scanReaders(){for(const [d,h] of readerDocs)if(h.r._isUninitialized||h.r._isTabClosed||!d.defaultView)unbindDoc(d);for(let r of Z.Reader?._readers||[])guard('readerKeys',()=>bindReader(r));}
 function readerMenu(e){mark('lastReaderEvent','context menu received');if(!readerTarget(e.reader))return;let id=e.reader.itemID;let t=readerText(e.reader,e.params,e.doc);e.append({label:action,disabled:false,onCommand:()=>dispatch([id],t,'reader menu')});mark('lastReaderEvent','context menu appended');guard('readerKeys',()=>bindReader(e.reader,e.doc));}
 function readerPopup(e){mark('lastReaderEvent','selection popup received');if(!readerTarget(e.reader))return;let id=e.reader.itemID,t=readerText(e.reader,e.params,e.doc);if(!t)return;let b=e.doc.createElement('button');b.textContent=action;b.title='Parentify — resolve selected identifier';b.dataset.parentify='true';b.addEventListener('click',()=>dispatch([id],t,'reader selection popup'));e.append(b);nodes.add(b);for(const n of nodes)if(!n.isConnected&&n!==b)nodes.delete(n);mark('lastReaderEvent','selection popup appended');}
 function mainKey(w,e){if(!matches(e))return;let c=fieldContext(e);if(c){consume(e);return dispatch(c.ids,c.text,'attachment shortcut');}let r=readerByWindow(w);if(r&&readerTarget(r)){consume(e);return dispatch([r.itemID],readerText(r),'reader shortcut');}let target=e.target;if(target?.closest?.('input,textarea,editable-text,[contenteditable=true]'))return;let a=w.ZoteroPane?.getSelectedItems?.()||[];if(a.length&&a.every(valid)){consume(e);return dispatch(a.map(i=>i.id),'','library shortcut');}}
 function attach(w){if(stopped||!w?.ZoteroPane||windows.has(w))return;let context=e=>guard('lastFieldEvent',()=>fieldMenu(w,e));let key=e=>guard('shortcut',()=>mainKey(w,e));w.addEventListener('contextmenu',context,true);w.addEventListener('keydown',key,true);windows.set(w,{context,key});mark('attachmentFields','attached');mark('shortcut','attached');guard('readerKeys',scanReaders);}
 function detach(w){let h=windows.get(w);if(!h)return;w.removeEventListener('contextmenu',h.context,true);w.removeEventListener('keydown',h.key,true);windows.delete(w);}
 function regReader(type,k,fn){guard(k,()=>{let wrapped=e=>{if(!stopped)guard(k,()=>fn(e));};Z.Reader.registerEventListener(type,wrapped,ID);handlers.push([type,wrapped]);mark(k,'registered');});}
 function regMenu(target,k,label,fn,visible){guard(k,()=>{let id=Z.MenuManager.registerMenu({menuID:'parentify-'+k,pluginID:ID,target,menus:[{menuType:'menuitem',...(rootURI?{icon:rootURI+'icons/menu.svg'}:{}),onShowing:(e,c)=>{c.menuElem?.setAttribute('label',label);if(visible)c.setVisible(!!visible(c));},onCommand:fn}]});menus.push(id);mark(k,'registered');});}
 function settings(){return Z.Utilities.Internal.openPreferences(paneID);}
 async function start(){mark('bootstrap','initialized');
  regReader('createViewContextMenu','readerMenu',readerMenu);regReader('renderTextSelectionPopup','readerPopup',readerPopup);regReader('renderToolbar','readerToolbar',e=>bindReader(e.reader,e.doc));
  regMenu('main/library/item','libraryMenu',action,(e,c)=>dispatch((c.items||[]).map(i=>i.id),'','library menu'),c=>c.items?.length&&c.items.every(valid));regMenu('main/menubar/tools','toolsMenu','Parentify Settings',settings);
  guard('readerKeys',()=>{if(Z.Notifier){observer=Z.Notifier.registerObserver({notify:()=>guard('readerKeys',scanReaders)},['tab'],'parentify-reader');}scanReaders();});
  // Small, read-only bridge for the independently sandboxed native preferences pane.
  for(let w of Z.getMainWindows?.()||[])guard('attachmentFields',()=>attach(w));
  const configurable=new Set(['shortcut','shortcutEnabled','filename']);
  Z.Parentify={get:(k,d)=>configurable.has(k)?get(k,d):d,set:(k,v)=>{if(configurable.has(k))set(k,v);},report,keyString,recover,clearHistory,configureAI,disableAI,aiStatus};
  try{pane=await Z.PreferencePanes.register({pluginID:ID,id:paneID,label:'Parentify',src:rootURI+'preferences.xhtml',scripts:[rootURI+'preferences.js'],stylesheets:[rootURI+'preferences.css'],image:rootURI+'icons/parentify.svg'});if(stopped){Z.PreferencePanes.unregister(pane);pane=null;}else mark('preferences','registered');}catch(e){fail('preferences',e);}
 }
 function stop(){stopped=true;for(let [w] of windows)detach(w);for(let [d] of readerDocs)unbindDoc(d);for(let [type,fn] of handlers)try{Z.Reader.unregisterEventListener(type,fn);}catch{}for(let id of menus)try{Z.MenuManager.unregisterMenu(id);}catch{}if(observer!==null)try{Z.Notifier.unregisterObserver(observer);}catch{}if(pane)try{Z.PreferencePanes.unregister(pane);}catch{}for(let clean of popupCleanups)try{clean();}catch{}popupCleanups.clear();for(let n of nodes)try{n.remove();}catch{}nodes.clear();handlers.length=menus.length=0;delete Z.Parentify;mark('bootstrap','stopped');}
 return {start,stop,attach,detach,operation:s=>mark('lastOperation',s)};
};
