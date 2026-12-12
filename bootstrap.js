/* Parentify 1.0.2. Zotero owns this privileged sandbox. */
var PB, alive=false;
function startup({rootURI}) {
  alive=true;
  // Zotero awaits startup while initializing. Do not await its own readiness here.
  Services.prefs.setStringPref('extensions.parentbuilder.diagnostics', 'Parentify 1.0.2\nBootstrap: waiting for initialization');
  Promise.resolve(Zotero.initializationPromise).then(async () => {
    if(!alive)return;
    Services.scriptloader.loadSubScript(rootURI+'core.js',globalThis);
    Services.scriptloader.loadSubScript(rootURI+'integration.js',globalThis);
    Services.scriptloader.loadSubScript(rootURI+'runtime.js',globalThis);
    PB=ParentBuilder;
    await PB.start(rootURI);
    if(!alive)return;
    await Zotero.uiReadyPromise;
    if(alive)for(const w of Zotero.getMainWindows())PB.attach(w);
  }).catch(e=>{
    if(!alive)return;
    Services.prefs.setStringPref('extensions.parentbuilder.diagnostics','Parentify 1.0.2\nBootstrap: failed ('+(e.name||'Error')+')');
    Zotero.logError(e);
  });
}
function onMainWindowLoad({window}){if(alive)PB?.attach(window);}
function onMainWindowUnload({window}){PB?.detach(window);}
function shutdown(){alive=false;PB?.stop();PB=null;}
function install(){}
function uninstall(){}
