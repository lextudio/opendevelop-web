//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.

const e=()=>(async()=>{try{return new WebAssembly.Module(Uint8Array.from(atob("AGFzbQEAAAABBAFgAAADAgEAChABDgACaR9AAQMAAAsACxoL"),e=>e.codePointAt(0))),!0}catch(e){return!1}})(),o=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11])),t=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),n=Symbol.for("wasm promise_control");function r(e,o){let t=null;const r=new Promise(function(n,r){t={isDone:!1,promise:null,resolve:o=>{t.isDone||(t.isDone=!0,n(o),e&&e())},reject:e=>{t.isDone||(t.isDone=!0,r(e),o&&o())}}});t.promise=r;const s=r;return s[n]=t,{promise:s,promise_control:t}}function s(e){return e[n]}function i(e){e&&function(e){return void 0!==e[n]}(e)||We(!1,"Promise is not controllable")}const a="__mono_message__",l=["debug","log","trace","warn","info","error"],c="MONO_WASM: ";let d,u,f,m,g,p;function h(e){m=e}function b(e){if(ke.diagnosticTracing){const o="function"==typeof e?e():e;console.debug(c+o)}}function w(e,...o){console.info(c+e,...o)}function y(e,...o){console.info(e,...o)}function v(e,...o){console.warn(c+e,...o)}function _(e,...o){if(o&&o.length>0&&o[0]&&"object"==typeof o[0]){if(o[0].silent)return;if(o[0].toString)return void console.error(c+e,o[0].toString())}console.error(c+e,...o)}function A(e,o,t){return function(...n){try{let r=n[0];if(void 0===r)r="undefined";else if(null===r)r="null";else if("function"==typeof r)r=r.toString();else if("string"!=typeof r)try{r=JSON.stringify(r)}catch(e){r=r.toString()}o(t?JSON.stringify({method:e,payload:r,arguments:n.slice(1)}):[e+r,...n.slice(1)])}catch(e){f.error(`proxyConsole failed: ${e}`)}}}function x(e,o,t){u=o,m=e,f={...o};const n=`${t}/console`.replace("https://","wss://").replace("http://","ws://");d=new WebSocket(n),d.addEventListener("error",R),d.addEventListener("close",j),function(){for(const e of l)u[e]=A(`console.${e}`,E,!0)}()}function T(e){let o=30;const t=()=>{d?0==d.bufferedAmount||0==o?(e&&y(e),function(){for(const e of l)u[e]=A(`console.${e}`,f.log,!1)}(),d.removeEventListener("error",R),d.removeEventListener("close",j),d.close(1e3,e),d=void 0):(o--,globalThis.setTimeout(t,100)):e&&f&&f.log(e)};t()}function E(e){d&&d.readyState===WebSocket.OPEN?d.send(e):f.log(e)}function R(e){f.error(`[${m}] proxy console websocket error: ${e}`,e)}function j(e){f.debug(`[${m}] proxy console websocket closed: ${e}`,e)}function D(){ke.preferredIcuAsset=C(ke.config);let e="invariant"==ke.config.globalizationMode;if(!e)if(ke.preferredIcuAsset)ke.diagnosticTracing&&b("ICU data archive(s) available, disabling invariant mode");else{if("custom"===ke.config.globalizationMode||"all"===ke.config.globalizationMode||"sharded"===ke.config.globalizationMode){const e="invariant globalization mode is inactive and no ICU data archives are available";throw _(`ERROR: ${e}`),new Error(e)}ke.diagnosticTracing&&b("ICU data archive(s) not available, using invariant globalization mode"),e=!0,ke.preferredIcuAsset=null}const o="DOTNET_SYSTEM_GLOBALIZATION_INVARIANT",t=ke.config.environmentVariables;if(void 0===t[o]&&e&&(t[o]="1"),void 0===t.TZ)try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone||null;e&&(t.TZ=e)}catch(e){w("failed to detect timezone, will fallback to UTC")}}function C(e){var o;if((null===(o=e.resources)||void 0===o?void 0:o.icu)&&"invariant"!=e.globalizationMode){const o=e.applicationCulture||(Me?globalThis.navigator&&globalThis.navigator.languages&&globalThis.navigator.languages[0]:Intl.DateTimeFormat().resolvedOptions().locale);e.applicationCulture||(e.applicationCulture=o);const t=e.resources.icu;let n=null;if("custom"===e.globalizationMode){if(t.length>=1)return t[0].name}else o&&"all"!==e.globalizationMode?"sharded"===e.globalizationMode&&(n=function(e){const o=e.split("-")[0];return"en"===o||["fr","fr-FR","it","it-IT","de","de-DE","es","es-ES"].includes(e)?"icudt_EFIGS.dat":["zh","ko","ja"].includes(o)?"icudt_CJK.dat":"icudt_no_CJK.dat"}(o)):n="icudt.dat";if(n)for(let e=0;e<t.length;e++){const o=t[e];if(o.virtualPath===n)return o.name}}return e.globalizationMode="invariant",null}(new Date).valueOf();const M=class{constructor(e){this.url=e}toString(){return this.url}};async function S(e){if(Se&&"function"!=typeof globalThis.atob){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";globalThis.atob=o=>{const t=String(o).replace(/=+$/,"");let n="";for(let o=0,r=0,s=0;s<t.length;s++){const i=e.indexOf(t.charAt(s));-1!==i&&(r=o%4?64*r+i:i,o++%4&&(n+=String.fromCharCode(255&r>>(-2*o&6))))}return n}}if(Re){const e=await import(/*! webpackIgnore: true */"process"),o=14;if(e.versions.node.split(".")[0]<o)throw new Error(`NodeJS at '${e.execPath}' has too low version '${e.versions.node}', please use at least ${o}.`)}const o=/*! webpackIgnore: true */import.meta.url,t=o.indexOf("?");var n;if(t>0&&(ke.modulesUniqueQuery=o.substring(t)),ke.scriptUrl=o.replace(/\\/g,"/").replace(/[?#].*/,""),ke.scriptDirectory=(n=ke.scriptUrl).slice(0,n.lastIndexOf("/"))+"/",ke.locateFile=e=>"URL"in globalThis&&globalThis.URL!==M?new URL(e,ke.scriptDirectory).toString():I(e)?e:ke.scriptDirectory+e,ke.fetch_like=U,ke.out=console.log,ke.err=console.error,ke.onDownloadResourceProgress=e.onDownloadResourceProgress,Me&&globalThis.navigator){const e=globalThis.navigator,o=e.userAgentData&&e.userAgentData.brands;o&&o.length>0?ke.isChromium=o.some(e=>"Google Chrome"===e.brand||"Microsoft Edge"===e.brand||"Chromium"===e.brand):e.userAgent&&(ke.isChromium=e.userAgent.includes("Chrome"),ke.isFirefox=e.userAgent.includes("Firefox"))}void 0===globalThis.URL&&(globalThis.URL=M)}async function U(e,o){try{const t="function"==typeof globalThis.fetch;if(Re){const n=e.startsWith("file://");if(!n&&t)return globalThis.fetch(e,o||{credentials:"same-origin"});g||(p=await import(/*! webpackIgnore: true */"url"),g=await import(/*! webpackIgnore: true */"fs")),n&&(e=p.fileURLToPath(e));const r=await g.promises.readFile(e);return{ok:!0,headers:{length:0,get:()=>null},url:e,arrayBuffer:()=>r,json:()=>JSON.parse(r),text:()=>{throw new Error("NotImplementedException")}}}if(t)return globalThis.fetch(e,o||{credentials:"same-origin"});if("function"==typeof read)return{ok:!0,url:e,headers:{length:0,get:()=>null},arrayBuffer:()=>new Uint8Array(read(e,"binary")),json:()=>JSON.parse(read(e,"utf8")),text:()=>read(e,"utf8")}}catch(o){return{ok:!1,url:e,status:500,headers:{length:0,get:()=>null},statusText:"ERR28: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o},text:()=>{throw o}}}throw new Error("No fetch implementation available")}const P=/^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,k=/[a-zA-Z]:[\\/]/;function I(e){return Re||Se?e.startsWith("/")||e.startsWith("\\")||-1!==e.indexOf("///")||k.test(e):P.test(e)}let O,$=0;const L=[],N=[],z=new Map,F={"js-module-runtime":!0,"js-module-dotnet":!0,"js-module-native":!0,"js-module-diagnostics":!0},W={...F,"js-module-library-initializer":!0},V={...F,dotnetwasm:!0,heap:!0,manifest:!0},B={...W,manifest:!0},J={...W,dotnetwasm:!0},H={dotnetwasm:!0,symbols:!0},Q={...W,dotnetwasm:!0,symbols:!0},q={symbols:!0};function G(e){return!("icu"==e.behavior&&e.name!=ke.preferredIcuAsset)}function Z(e,o,t){null!=o||(o=[]),We(1==o.length,`Expect to have one ${t} asset in resources`);const n=o[0];return n.behavior=t,K(n),e.push(n),n}function K(e){V[e.behavior]&&z.set(e.behavior,e)}function X(e){We(V[e],`Unknown single asset behavior ${e}`);const o=z.get(e);if(o&&!o.resolvedUrl)if(o.resolvedUrl=ke.locateFile(o.name),F[o.behavior]){const e=me(o);e?("string"!=typeof e&&We(!1,"loadBootResource response for 'dotnetjs' type should be a URL string"),o.resolvedUrl=e):o.resolvedUrl=le(o.resolvedUrl,o.behavior)}else if("dotnetwasm"!==o.behavior)throw new Error(`Unknown single asset behavior ${e}`);return o}function Y(e){const o=X(e);return We(o,`Single asset for ${e} not found`),o}let ee=!1;async function oe(){if(!ee){ee=!0,ke.diagnosticTracing&&b("mono_download_assets");try{const e=[],o=[],t=(e,o)=>{!Q[e.behavior]&&G(e)&&ke.expected_instantiated_assets_count++,!J[e.behavior]&&G(e)&&(ke.expected_downloaded_assets_count++,o.push(se(e)))};for(const o of L)t(o,e);for(const e of N)t(e,o);ke.allDownloadsQueued.promise_control.resolve(),Promise.all([...e,...o]).then(()=>{ke.allDownloadsFinished.promise_control.resolve()}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e}),await ke.runtimeModuleLoaded.promise;const n=async e=>{const o=await e;if(H[o.behavior])return"symbols"===o.behavior&&(await Pe.instantiate_symbols_asset(o),ge(o)),void++ke.actual_downloaded_assets_count;if(o.buffer){if(!Q[o.behavior]){o.buffer&&"object"==typeof o.buffer||We(!1,"asset buffer must be array-like or buffer-like or promise of these"),"string"!=typeof o.resolvedUrl&&We(!1,"resolvedUrl must be string");const e=o.resolvedUrl,t=await o.buffer,n=new Uint8Array(t);ge(o),await Pe.beforeOnRuntimeInitialized.promise,await Pe.afterInstantiateWasm.promise,Pe.instantiate_asset(o,e,n)}}else o.isOptional||We(!1,"Expected asset to have the downloaded buffer"),!J[o.behavior]&&G(o)&&ke.expected_downloaded_assets_count--,!Q[o.behavior]&&G(o)&&ke.expected_instantiated_assets_count--},r=[],s=[];for(const o of e)r.push(n(o));for(const e of o)s.push(n(e));Promise.all(r).then(()=>{Ce||Pe.coreAssetsInMemory.promise_control.resolve()}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e}),Promise.all(s).then(async()=>{Ce||(await Pe.coreAssetsInMemory.promise,Pe.allAssetsInMemory.promise_control.resolve())}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e})}catch(e){throw ke.err("Error in mono_download_assets: "+e),e}}}let te=!1;function ne(){if(te)return;te=!0;const e=ke.config,o=[];if(e.assets)for(const o of e.assets)"object"!=typeof o&&We(!1,`asset must be object, it was ${typeof o} : ${o}`),"string"!=typeof o.behavior&&We(!1,"asset behavior must be known string"),"string"!=typeof o.name&&We(!1,"asset name must be string"),o.resolvedUrl&&"string"!=typeof o.resolvedUrl&&We(!1,"asset resolvedUrl could be string"),o.hash&&"string"!=typeof o.hash&&We(!1,"asset resolvedUrl could be string"),o.pendingDownload&&"object"!=typeof o.pendingDownload&&We(!1,"asset pendingDownload could be object"),o.isCore?L.push(o):N.push(o),K(o);else if(e.resources){const t=e.resources;t.wasmNative||We(!1,"resources.wasmNative must be defined"),t.jsModuleNative||We(!1,"resources.jsModuleNative must be defined"),t.jsModuleRuntime||We(!1,"resources.jsModuleRuntime must be defined"),Z(N,t.wasmNative,"dotnetwasm"),Z(o,t.jsModuleNative,"js-module-native"),Z(o,t.jsModuleRuntime,"js-module-runtime"),t.jsModuleDiagnostics&&Z(o,t.jsModuleDiagnostics,"js-module-diagnostics");const n=(e,o,t)=>{const n=e;n.behavior=o,t?(n.isCore=!0,L.push(n)):N.push(n)};if(t.coreAssembly)for(let e=0;e<t.coreAssembly.length;e++)n(t.coreAssembly[e],"assembly",!0);if(t.assembly)for(let e=0;e<t.assembly.length;e++)n(t.assembly[e],"assembly",!t.coreAssembly);if(0!=e.debugLevel&&ke.isDebuggingSupported()){if(t.corePdb)for(let e=0;e<t.corePdb.length;e++)n(t.corePdb[e],"pdb",!0);if(t.pdb)for(let e=0;e<t.pdb.length;e++)n(t.pdb[e],"pdb",!t.corePdb)}if(e.loadAllSatelliteResources&&t.satelliteResources)for(const e in t.satelliteResources)for(let o=0;o<t.satelliteResources[e].length;o++){const r=t.satelliteResources[e][o];r.culture=e,n(r,"resource",!t.coreAssembly)}if(t.coreVfs)for(let e=0;e<t.coreVfs.length;e++)n(t.coreVfs[e],"vfs",!0);if(t.vfs)for(let e=0;e<t.vfs.length;e++)n(t.vfs[e],"vfs",!t.coreVfs);const r=C(e);if(r&&t.icu)for(let e=0;e<t.icu.length;e++){const o=t.icu[e];o.name===r&&n(o,"icu",!1)}if(t.wasmSymbols)for(let e=0;e<t.wasmSymbols.length;e++)n(t.wasmSymbols[e],"symbols",!1)}if(e.appsettings)for(let o=0;o<e.appsettings.length;o++){const t=e.appsettings[o],n=pe(t);"appsettings.json"!==n&&n!==`appsettings.${e.applicationEnvironment}.json`||N.push({name:t,behavior:"vfs",cache:"no-cache",useCredentials:!0})}e.assets=[...L,...N,...o]}async function re(e){const o=await se(e);return await o.pendingDownloadInternal.response,o.buffer}async function se(e){try{return await ie(e)}catch(o){if(!ke.enableDownloadRetry)throw o;if(Se||Re)throw o;if(e.pendingDownload&&e.pendingDownloadInternal==e.pendingDownload)throw o;if(e.resolvedUrl&&-1!=e.resolvedUrl.indexOf("file://"))throw o;const t="force-cache"===e.cache;if(o&&404==o.status&&!t)throw o;t&&(e.cache="reload"),e.pendingDownloadInternal=void 0,await ke.allDownloadsQueued.promise;try{return ke.diagnosticTracing&&b(`Retrying download '${e.name}'`),await ie(e)}catch(o){if(t&&o instanceof Error&&"status"in o&&404===o.status)throw o;return e.pendingDownloadInternal=void 0,await new Promise(e=>globalThis.setTimeout(e,100)),ke.diagnosticTracing&&b(`Retrying download (2) '${e.name}' after delay`),await ie(e)}}}async function ie(e){for(;O;)await O.promise;try{++$,$==ke.maxParallelDownloads&&(ke.diagnosticTracing&&b("Throttling further parallel downloads"),O=r());const o=await async function(e){if(e.pendingDownload&&(e.pendingDownloadInternal=e.pendingDownload),e.pendingDownloadInternal&&e.pendingDownloadInternal.response)return e.pendingDownloadInternal.response;if(e.buffer){const o=await e.buffer;return e.resolvedUrl||(e.resolvedUrl="undefined://"+e.name),e.pendingDownloadInternal={url:e.resolvedUrl,name:e.name,response:Promise.resolve({ok:!0,arrayBuffer:()=>o,json:()=>JSON.parse(new TextDecoder("utf-8").decode(o)),text:()=>new TextDecoder("utf-8").decode(o),headers:{get:()=>{}}})},e.pendingDownloadInternal.response}const o=e.loadRemote&&ke.config.remoteSources?ke.config.remoteSources:[""];let t;for(let n of o){n=n.trim(),"./"===n&&(n="");const o=ae(e,n);e.name===o?ke.diagnosticTracing&&b(`Attempting to download '${o}'`):ke.diagnosticTracing&&b(`Attempting to download '${o}' for ${e.name}`);try{e.resolvedUrl=o;const n=ue(e);if(e.pendingDownloadInternal=n,t=await n.response,!t||!t.ok)continue;return t}catch(e){t||(t={ok:!1,url:o,status:0,statusText:""+e});continue}}const n=e.isOptional||e.name.match(/\.pdb$/)&&ke.config.ignorePdbLoadErrors;if(t||We(!1,`Response undefined ${e.name}`),!n){const o=new Error(`download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`);throw o.status=t.status,o}w(`optional download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`)}(e);if(!o)return e;const t=("force-cache"===e.cache||"reload"===e.cache)&&"vfs"!==e.behavior&&"symbols"!==e.behavior;if(t&&"0"===o.headers.get("Content-Length"))throw new Error(`Failed to load resource '${e.name}': empty response`);if(H[e.behavior])return e;const n=await o.arrayBuffer();if(t&&0===n.byteLength)throw new Error(`Failed to load resource '${e.name}': empty response`);return e.buffer=n,++ke.actual_downloaded_assets_count,e}finally{if(--$,O&&$==ke.maxParallelDownloads-1){ke.diagnosticTracing&&b("Resuming more parallel downloads");const e=O;O=void 0,e.promise_control.resolve()}}}function ae(e,o){let t;return null==o&&We(!1,`sourcePrefix must be provided for ${e.name}`),e.resolvedUrl?t=e.resolvedUrl:(t=""===o?"assembly"===e.behavior||"pdb"===e.behavior?e.name:"resource"===e.behavior&&e.culture&&""!==e.culture?`${e.culture}/${e.name}`:e.name:o+e.name,t=le(ke.locateFile(t),e.behavior)),t&&"string"==typeof t||We(!1,"attemptUrl need to be path or url string"),t}function le(e,o){return ke.modulesUniqueQuery&&B[o]&&(e+=ke.modulesUniqueQuery),e}const ce=new Set,de=new Set;function ue(e){try{e.resolvedUrl||We(!1,"Request's resolvedUrl must be set");const o=function(e){let o=e.resolvedUrl;if(ke.loadBootResource){const t=me(e);if(t instanceof Promise)return t;"string"==typeof t&&(o=t)}const t={};return e.cache?t.cache=e.cache:ke.config.disableNoCacheFetch||(t.cache="no-cache"),e.useCredentials?t.credentials="include":!ke.config.disableIntegrityCheck&&e.hash&&(t.integrity=e.hash),ke.fetch_like(o,t)}(e),t={name:e.name,url:e.resolvedUrl,response:o};return de.add(e.name),t.response=t.response.then(o=>{var t;return ce.has(e.name)||("assembly"==e.behavior&&ke.loadedAssemblies.push(e.name),null===(t=ke.onDownloadResourceProgress)||void 0===t||t.call(ke,ce.size+1,de.size),ce.add(e.name)),o}),t}catch(o){const t={ok:!1,url:e.resolvedUrl,status:500,statusText:"ERR29: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o}};return{name:e.name,url:e.resolvedUrl,response:Promise.resolve(t)}}}const fe={resource:"assembly",assembly:"assembly",pdb:"pdb",icu:"globalization",vfs:"configuration",manifest:"manifest",dotnetwasm:"dotnetwasm","js-module-dotnet":"dotnetjs","js-module-native":"dotnetjs","js-module-runtime":"dotnetjs"};function me(e){var o;if(ke.loadBootResource){const t=null!==(o=e.hash)&&void 0!==o?o:"",n=e.resolvedUrl,r=fe[e.behavior];if(r){const o=ke.loadBootResource(r,e.name,n,t,e.behavior);return"string"==typeof o?function(e){return"string"!=typeof e&&We(!1,"url must be a string"),!I(e)&&0!==e.indexOf("./")&&0!==e.indexOf("../")&&globalThis.URL&&globalThis.document&&globalThis.document.baseURI&&(e=new URL(e,globalThis.document.baseURI).toString()),e}(o):o}}}function ge(e){e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null}function pe(e){let o=e.lastIndexOf("/");return o>=0&&o++,e.substring(o)}async function he(e){e&&await Promise.all((null!=e?e:[]).map(e=>async function(e){try{const o=e.name;if(!e.moduleExports){const t=le(ke.locateFile(o),"js-module-library-initializer");ke.diagnosticTracing&&b(`Attempting to import '${t}' for ${e}`),e.moduleExports=await import(/*! webpackIgnore: true */t)}ke.libraryInitializers.push({scriptName:o,exports:e.moduleExports})}catch(o){v(`Failed to import library initializer '${e}': ${o}`)}}(e)))}async function be(e,o){if(!ke.libraryInitializers)return;const t=[];for(let n=0;n<ke.libraryInitializers.length;n++){const r=ke.libraryInitializers[n];r.exports[e]&&t.push(we(r.scriptName,e,()=>r.exports[e](...o)))}await Promise.all(t)}async function we(e,o,t){try{await t()}catch(t){throw v(`Failed to invoke '${o}' on library initializer '${e}': ${t}`),Xe(1,t),t}}function ye(e,o){if(e===o)return e;const t={...o};return void 0!==t.assets&&t.assets!==e.assets&&(t.assets=[...e.assets||[],...t.assets||[]]),void 0!==t.resources&&(t.resources=_e(e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[]},t.resources)),void 0!==t.environmentVariables&&(t.environmentVariables={...e.environmentVariables||{},...t.environmentVariables||{}}),void 0!==t.runtimeOptions&&t.runtimeOptions!==e.runtimeOptions&&(t.runtimeOptions=[...e.runtimeOptions||[],...t.runtimeOptions||[]]),Object.assign(e,t)}function ve(e,o){if(e===o)return e;const t={...o};return t.config&&(e.config||(e.config={}),t.config=ye(e.config,t.config)),Object.assign(e,t)}function _e(e,o){if(e===o)return e;const t={...o};return void 0!==t.coreAssembly&&(t.coreAssembly=[...e.coreAssembly||[],...t.coreAssembly||[]]),void 0!==t.assembly&&(t.assembly=[...e.assembly||[],...t.assembly||[]]),void 0!==t.lazyAssembly&&(t.lazyAssembly=[...e.lazyAssembly||[],...t.lazyAssembly||[]]),void 0!==t.corePdb&&(t.corePdb=[...e.corePdb||[],...t.corePdb||[]]),void 0!==t.pdb&&(t.pdb=[...e.pdb||[],...t.pdb||[]]),void 0!==t.jsModuleNative&&(t.jsModuleNative=[...e.jsModuleNative||[],...t.jsModuleNative||[]]),void 0!==t.jsModuleDiagnostics&&(t.jsModuleDiagnostics=[...e.jsModuleDiagnostics||[],...t.jsModuleDiagnostics||[]]),void 0!==t.jsModuleRuntime&&(t.jsModuleRuntime=[...e.jsModuleRuntime||[],...t.jsModuleRuntime||[]]),void 0!==t.wasmSymbols&&(t.wasmSymbols=[...e.wasmSymbols||[],...t.wasmSymbols||[]]),void 0!==t.wasmNative&&(t.wasmNative=[...e.wasmNative||[],...t.wasmNative||[]]),void 0!==t.icu&&(t.icu=[...e.icu||[],...t.icu||[]]),void 0!==t.satelliteResources&&(t.satelliteResources=function(e,o){if(e===o)return e;for(const t in o)e[t]=[...e[t]||[],...o[t]||[]];return e}(e.satelliteResources||{},t.satelliteResources||{})),void 0!==t.modulesAfterConfigLoaded&&(t.modulesAfterConfigLoaded=[...e.modulesAfterConfigLoaded||[],...t.modulesAfterConfigLoaded||[]]),void 0!==t.modulesAfterRuntimeReady&&(t.modulesAfterRuntimeReady=[...e.modulesAfterRuntimeReady||[],...t.modulesAfterRuntimeReady||[]]),void 0!==t.extensions&&(t.extensions={...e.extensions||{},...t.extensions||{}}),void 0!==t.vfs&&(t.vfs=[...e.vfs||[],...t.vfs||[]]),Object.assign(e,t)}function Ae(){const e=ke.config;if(e.environmentVariables=e.environmentVariables||{},e.runtimeOptions=e.runtimeOptions||[],e.resources=e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[],vfs:[],satelliteResources:{}},e.assets){ke.diagnosticTracing&&b("config.assets is deprecated, use config.resources instead");for(const o of e.assets){const t={};switch(o.behavior){case"assembly":t.assembly=[o];break;case"pdb":t.pdb=[o];break;case"resource":t.satelliteResources={},t.satelliteResources[o.culture]=[o];break;case"icu":t.icu=[o];break;case"symbols":t.wasmSymbols=[o];break;case"vfs":t.vfs=[o];break;case"dotnetwasm":t.wasmNative=[o];break;case"js-module-runtime":t.jsModuleRuntime=[o];break;case"js-module-native":t.jsModuleNative=[o];break;case"js-module-diagnostics":t.jsModuleDiagnostics=[o];break;case"js-module-dotnet":break;default:throw new Error(`Unexpected behavior ${o.behavior} of asset ${o.name}`)}_e(e.resources,t)}}e.debugLevel,void 0===e.virtualWorkingDirectory&&(e.virtualWorkingDirectory=Ue),e.applicationEnvironment||(e.applicationEnvironment="Production"),e.applicationCulture&&(e.environmentVariables.LANG=`${e.applicationCulture}.UTF-8`),Pe.diagnosticTracing=ke.diagnosticTracing=!!e.diagnosticTracing,Pe.waitForDebugger=e.waitForDebugger,ke.maxParallelDownloads=e.maxParallelDownloads||ke.maxParallelDownloads,ke.enableDownloadRetry=void 0!==e.enableDownloadRetry?e.enableDownloadRetry:ke.enableDownloadRetry}let xe=!1;async function Te(e){var o;if(xe)await ke.afterConfigLoaded.promise;else try{if(xe=!0,Ae(),await he(null===(o=ke.config.resources)||void 0===o?void 0:o.modulesAfterConfigLoaded),await be("onRuntimeConfigLoaded",[ke.config]),e.onConfigLoaded)try{await e.onConfigLoaded(ke.config,Oe),Ae()}catch(e){throw _("onConfigLoaded() failed",e),e}Ae(),ke.afterConfigLoaded.promise_control.resolve(ke.config)}catch(o){const t=`Failed to initialize config ${o} ${null==o?void 0:o.stack}`;throw ke.config=e.config=Object.assign(ke.config,{message:t,error:o,isError:!0}),Xe(1,new Error(t)),o}}function Ee(){return!!globalThis.navigator&&(ke.isChromium||ke.isFirefox)}"function"==typeof importScripts&&(globalThis.dotnetSidecar=!0);const Re="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,je="function"==typeof importScripts,De=je&&"undefined"!=typeof dotnetSidecar,Ce=je&&!De,Me="object"==typeof window||je&&!Re,Se=!Me&&!Re,Ue="/";let Pe={},ke={},Ie={},Oe={},$e={},Le=!1;const Ne={},ze={config:Ne},Fe={mono:{},binding:{},internal:$e,module:ze,loaderHelpers:ke,runtimeHelpers:Pe,diagnosticHelpers:Ie,api:Oe};function We(e,o){if(e)return;const t="Assert failed: "+("function"==typeof o?o():o),n=new Error(t);_(t,n),Pe.nativeAbort(n)}function Ve(){return void 0!==ke.exitCode}function Be(){return Pe.runtimeReady&&!Ve()}function Je(){Ve()&&We(!1,`.NET runtime already exited with ${ke.exitCode} ${ke.exitReason}. You can use dotnet.runMain() which doesn't exit the runtime.`),Pe.runtimeReady||We(!1,".NET runtime didn't start yet. Please call dotnet.create() first.")}function He(){Me&&(globalThis.addEventListener("unhandledrejection",eo),globalThis.addEventListener("error",oo))}let Qe,qe;function Ge(){Qe=ze.onAbort,qe=ze.onExit,ze.onAbort=Ke,ze.onExit=Ze}function Ze(e){qe&&qe(e),Xe(e,ke.exitReason)}function Ke(e){Qe&&Qe(e||ke.exitReason),Xe(1,e||ke.exitReason)}function Xe(e,o){var t;const n=o&&"object"==typeof o;e=n&&"number"==typeof o.status?o.status:void 0===e?-1:e;const r=n&&"string"==typeof o.message?o.message:""+o;(o=n?o:Pe.ExitStatus?function(e,o){const t=new Pe.ExitStatus(e);return t.message=o,t.toString=()=>o,t}(e,r):new Error("Exit with code "+e+" "+r)).status=e,o.message||(o.message=r);const s=""+(o.stack||(new Error).stack);try{Object.defineProperty(o,"stack",{get:()=>s})}catch(e){}const i=!!o.silent;if(o.silent=!0,Ve())ke.diagnosticTracing&&b("mono_exit called after exit");else{try{ze.onAbort==Ke&&(ze.onAbort=Qe),ze.onExit==Ze&&(ze.onExit=qe),Me&&(globalThis.removeEventListener("unhandledrejection",eo),globalThis.removeEventListener("error",oo)),Pe.runtimeReady?(Pe.jiterpreter_dump_stats&&Pe.jiterpreter_dump_stats(!1),0===e&&(null===(t=ke.config)||void 0===t?void 0:t.interopCleanupOnExit)&&Pe.forceDisposeProxies(!0,!0)):(ke.diagnosticTracing&&b(`abort_startup, reason: ${o}`),function(e){ke.allDownloadsQueued.promise_control.reject(e),ke.allDownloadsFinished.promise_control.reject(e),ke.afterConfigLoaded.promise_control.reject(e),ke.wasmCompilePromise.promise_control.reject(e),ke.runtimeModuleLoaded.promise_control.reject(e),Pe.dotnetReady&&(Pe.dotnetReady.promise_control.reject(e),Pe.afterInstantiateWasm.promise_control.reject(e),Pe.afterPreRun.promise_control.reject(e),Pe.beforeOnRuntimeInitialized.promise_control.reject(e),Pe.afterOnRuntimeInitialized.promise_control.reject(e),Pe.afterPostRun.promise_control.reject(e))}(o))}catch(e){v("mono_exit A failed",e)}try{i||(function(e,o){if(0!==e&&o){const e=Pe.ExitStatus&&o instanceof Pe.ExitStatus?b:_;"string"==typeof o?e(o):(void 0===o.stack&&(o.stack=(new Error).stack+""),o.message?e(Pe.stringify_as_error_with_stack?Pe.stringify_as_error_with_stack(o.message+"\n"+o.stack):o.message+"\n"+o.stack):e(JSON.stringify(o)))}!Ce&&ke.config&&(ke.config.logExitCode?ke.config.forwardConsole?T("WASM EXIT "+e):y("WASM EXIT "+e):ke.config.forwardConsole&&T())}(e,o),function(e){if(Me&&!Ce&&ke.config&&ke.config.appendElementOnExit&&document){const o=document.createElement("label");o.id="tests_done",0!==e&&(o.style.background="red"),o.innerHTML=""+e,document.body.appendChild(o)}}(e))}catch(e){v("mono_exit B failed",e)}ke.exitCode=e,ke.exitReason||(ke.exitReason=o),!Ce&&Pe.runtimeReady&&ze.runtimeKeepalivePop()}if(ke.config&&ke.config.asyncFlushOnExit&&0===e)throw(async()=>{try{await async function(){if(Re)try{const e=await import(/*! webpackIgnore: true */"process"),o=e=>new Promise((o,t)=>{e.on("error",t),e.end("","utf8",o)}),t=o(e.stderr),n=o(e.stdout);let r;const s=new Promise(e=>{r=setTimeout(()=>e("timeout"),1e3)});await Promise.race([Promise.all([n,t]),s]),clearTimeout(r)}catch(e){_(`flushing std* streams failed: ${e}`)}}()}finally{Ye(e,o)}})(),o;Ye(e,o)}function Ye(e,o){if(Pe.runtimeReady&&Pe.nativeExit)try{Pe.nativeExit(e)}catch(e){!Pe.ExitStatus||e instanceof Pe.ExitStatus||v("set_exit_code_and_quit_now failed: "+e.toString())}if(0!==e||!Me)throw Re?process.exit(e):Pe.quit&&Pe.quit(e,o),o}function eo(e){to(e,e.reason,"rejection")}function oo(e){to(e,e.error,"error")}function to(e,o,t){e.preventDefault();try{o||(o=new Error("Unhandled "+t)),void 0===o.stack&&(o.stack=(new Error).stack),o.stack=o.stack+"",o.silent||(_("Unhandled error:",o),Xe(1,o))}catch(e){}}!function(n){if(Le)throw new Error("Loader module already loaded");Le=!0,Pe=n.runtimeHelpers,ke=n.loaderHelpers,Ie=n.diagnosticHelpers,Oe=n.api,$e=n.internal,Object.assign(Oe,{INTERNAL:$e,invokeLibraryInitializers:be}),Object.assign(n.module,{config:ye(Ne,{environmentVariables:{}})});const a={mono_wasm_bindings_is_ready:!1,config:n.module.config,diagnosticTracing:!1,nativeAbort:e=>{throw e||new Error("abort")},nativeExit:e=>{throw new Error("exit:"+e)}},l={gitHash:"d203efbcc95e6e682202de9bfe890a1bfd20a3f9",config:n.module.config,diagnosticTracing:!1,maxParallelDownloads:16,enableDownloadRetry:!0,_loaded_files:[],loadedFiles:[],loadedAssemblies:[],libraryInitializers:[],workerNextNumber:1,actual_downloaded_assets_count:0,actual_instantiated_assets_count:0,expected_downloaded_assets_count:0,expected_instantiated_assets_count:0,afterConfigLoaded:r(),allDownloadsQueued:r(),allDownloadsFinished:r(),wasmCompilePromise:r(),runtimeModuleLoaded:r(),loadingWorkers:r(),is_exited:Ve,is_runtime_running:Be,assert_runtime_running:Je,mono_exit:Xe,createPromiseController:r,getPromiseController:s,assertIsControllablePromise:i,mono_download_assets:oe,resolve_single_asset_path:Y,setup_proxy_console:x,set_thread_prefix:h,installUnhandledErrorHandler:He,retrieve_asset_download:re,invokeLibraryInitializers:be,isDebuggingSupported:Ee,exceptionsFinal:e,simd:t,relaxedSimd:o};Object.assign(Pe,a),Object.assign(ke,l)}(Fe);let no,ro,so,io=!1,ao=!1;async function lo(e){if(!ao){if(ao=!0,Me&&ke.config.forwardConsole&&void 0!==globalThis.WebSocket&&x("main",globalThis.console,globalThis.location.origin),ze||We(!1,"Null moduleConfig"),ke.config||We(!1,"Null moduleConfig.config"),"function"==typeof e){const o=e(Fe.api);if(o.ready)throw new Error("Module.ready couldn't be redefined.");Object.assign(ze,o),ve(ze,o)}else{if("object"!=typeof e)throw new Error("Can't use moduleFactory callback of createDotnetRuntime function.");ve(ze,e)}await S(ze)}}async function co(e){return await lo(e),ke.config.exitOnUnhandledError&&He(),Ge(),async function(){var e;await Te(ze),ne();const o=uo();(async function(){try{const e=Y("dotnetwasm");await se(e),e&&e.pendingDownloadInternal&&e.pendingDownloadInternal.response||We(!1,"Can't load dotnet.native.wasm");const o=await e.pendingDownloadInternal.response,t=o.headers&&o.headers.get?o.headers.get("Content-Type"):void 0;let n;if("function"==typeof WebAssembly.compileStreaming&&"application/wasm"===t)n=await WebAssembly.compileStreaming(o);else{Me&&"application/wasm"!==t&&v('WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.');const e=await o.arrayBuffer();ke.diagnosticTracing&&b("instantiate_wasm_module buffered"),n=Se?await Promise.resolve(new WebAssembly.Module(e)):await WebAssembly.compile(e)}e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null,ke.wasmCompilePromise.promise_control.resolve(n)}catch(e){ke.wasmCompilePromise.promise_control.reject(e)}})(),setTimeout(async()=>{try{D(),await oe()}catch(e){Xe(1,e)}},0);const t=await Promise.all(o);return await fo(t),await Pe.dotnetReady.promise,await he(null===(e=ke.config.resources)||void 0===e?void 0:e.modulesAfterRuntimeReady),await be("onRuntimeReady",[Fe.api]),Oe}()}function uo(){const e=Y("js-module-runtime"),o=Y("js-module-native");if(no&&ro)return[no,ro,so];"object"==typeof e.moduleExports?no=e.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),no=import(/*! webpackIgnore: true */e.resolvedUrl)),"object"==typeof o.moduleExports?ro=o.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${o.resolvedUrl}' for ${o.name}`),ro=import(/*! webpackIgnore: true */o.resolvedUrl));const t=X("js-module-diagnostics");return t&&("object"==typeof t.moduleExports?so=t.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),so=import(/*! webpackIgnore: true */t.resolvedUrl))),[no,ro,so]}async function fo(e){const{initializeExports:o,initializeReplacements:t,configureRuntimeStartup:n,configureEmscriptenStartup:r,configureWorkerStartup:s,setRuntimeGlobals:i,passEmscriptenInternals:a}=e[0],{default:l}=e[1],c=e[2];i(Fe),o(Fe),c&&c.setRuntimeGlobals(Fe),await n(ze),ke.runtimeModuleLoaded.promise_control.resolve(),l(()=>(Object.assign(ze,{__dotnet_runtime:{initializeReplacements:t,configureEmscriptenStartup:r,configureWorkerStartup:s,passEmscriptenInternals:a}}),ze)).catch(e=>{if(e.message&&e.message.toLowerCase().includes("out of memory"))throw new Error(".NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize.");throw e})}Ce&&async function(){(function(){const e=new MessageChannel,o=e.port1,t=e.port2;o.addEventListener("message",e=>{!function(e){const o=JSON.parse(e.config),t=JSON.parse(e.monoThreadInfo);ze.config=o,ze.wasmModule=e.wasmModule,ze.wasmMemory=e.wasmMemory,ze.handlers=e.handlers,io?ke.diagnosticTracing&&b("mono config already received"):(ye(ke.config,o),Pe.monoThreadInfo=t,Ae(),ke.diagnosticTracing&&b("mono config received"),io=!0,ke.afterConfigLoaded.promise_control.resolve(ke.config),Me&&o.forwardConsole&&void 0!==globalThis.WebSocket&&ke.setup_proxy_console("worker-idle",console,globalThis.location.origin))}(e.data),o.close(),t.close()},{once:!0}),o.start(),self.postMessage({[a]:{monoCmd:"preload",port:t}},[t])})(),await ke.afterConfigLoaded.promise,function(){const e=ke.config;e.assets||We(!1,"config.assets must be defined");for(const o of e.assets)K(o),q[o.behavior]&&N.push(o)}();const e=uo(),o=await Promise.all(e);return globalThis.name="em-pthread",await fo(o),ke.config.exitOnUnhandledError&&He(),Ge(),Me&&ke.config.forwardConsole&&void 0!==globalThis.WebSocket&&x("main",globalThis.console,globalThis.location.origin),await S(ze),await oe(),self.dispatchEvent(new MessageEvent("message",{data:{cmd:1,handlers:ze.handlers,wasmMemory:ze.wasmMemory,wasmModule:ze.wasmModule}})),ze}().catch(e=>Xe(1,e));const mo=new class{withModuleConfig(e){try{return ve(ze,e),this}catch(e){throw Xe(1,e),e}}withInterpreterPgo(e,o){try{return ye(Ne,{interpreterPgo:e,interpreterPgoSaveDelay:o}),Ne.runtimeOptions?Ne.runtimeOptions.push("--interp-pgo-recording"):Ne.runtimeOptions=["--interp-pgo-recording"],this}catch(e){throw Xe(1,e),e}}withConfig(e){try{return ye(Ne,e),this}catch(e){throw Xe(1,e),e}}withConfigSrc(e){return this}withVirtualWorkingDirectory(e){try{return e&&"string"==typeof e||We(!1,"must be directory path"),ye(Ne,{virtualWorkingDirectory:e}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariable(e,o){try{const t={};return t[e]=o,ye(Ne,{environmentVariables:t}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariables(e){try{return e&&"object"==typeof e||We(!1,"must be dictionary object"),ye(Ne,{environmentVariables:e}),this}catch(e){throw Xe(1,e),e}}withDiagnosticTracing(e){try{return"boolean"!=typeof e&&We(!1,"must be boolean"),ye(Ne,{diagnosticTracing:e}),this}catch(e){throw Xe(1,e),e}}withDebugging(e){try{return null!=e&&"number"==typeof e||We(!1,"must be number"),ye(Ne,{debugLevel:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArguments(...e){try{return e&&Array.isArray(e)||We(!1,"must be array of strings"),ye(Ne,{applicationArguments:e}),this}catch(e){throw Xe(1,e),e}}withRuntimeOptions(e){try{return e&&Array.isArray(e)||We(!1,"must be array of strings"),Ne.runtimeOptions?Ne.runtimeOptions.push(...e):Ne.runtimeOptions=e,this}catch(e){throw Xe(1,e),e}}withMainAssembly(e){try{return ye(Ne,{mainAssemblyName:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArgumentsFromQuery(){try{if(!globalThis.window)throw new Error("Missing window to the query parameters from");if(void 0===globalThis.URLSearchParams)throw new Error("URLSearchParams is supported");const e=new URLSearchParams(globalThis.window.location.search).getAll("arg");return this.withApplicationArguments(...e)}catch(e){throw Xe(1,e),e}}withApplicationEnvironment(e){try{return ye(Ne,{applicationEnvironment:e}),this}catch(e){throw Xe(1,e),e}}withApplicationCulture(e){try{return ye(Ne,{applicationCulture:e}),this}catch(e){throw Xe(1,e),e}}withResourceLoader(e){try{return ke.loadBootResource=e,this}catch(e){throw Xe(1,e),e}}async download(){try{await async function(){lo(ze),await Te(ze),ne(),D(),oe(),await ke.allDownloadsFinished.promise}()}catch(e){throw Xe(1,e),e}}async create(){try{return this.instance||(this.instance=await async function(){return await co(ze),Fe.api}()),this.instance}catch(e){throw Xe(1,e),e}}run(){return this.runMainAndExit()}async runMainAndExit(){try{return ze.config||We(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMainAndExit()}catch(e){throw Xe(1,e),e}}async runMain(){try{return ze.config||We(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMain()}catch(e){throw Xe(1,e),e}}},go=Xe,po=co;Se||"function"==typeof globalThis.URL||We(!1,"This browser/engine doesn't support URL API. Please use a modern version."),"function"!=typeof globalThis.BigInt64Array&&We(!1,"This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://learn.microsoft.com/aspnet/core/blazor/supported-platforms"),globalThis.performance&&"function"==typeof globalThis.performance.now||We(!1,"This browser/engine doesn't support performance.now. Please use a modern version."),Se||globalThis.crypto&&"object"==typeof globalThis.crypto.subtle||We(!1,"This engine doesn't support crypto.subtle. Please use a modern version."),Se||globalThis.crypto&&"function"==typeof globalThis.crypto.getRandomValues||We(!1,"This engine doesn't support crypto.getRandomValues. Please use a modern version."),Re&&"function"!=typeof process.exit&&We(!1,"This engine doesn't support process.exit. Please use a modern version."),mo.withConfig(/*json-start*/{
  "mainAssemblyName": "CSharpWorker",
  "resources": {
    "hash": "sha256-MIbq7aLfr3liy0LLrOMsuHNwU8kEQyfbQ0OuX4yq2A0=",
    "jsModuleNative": [
      {
        "name": "dotnet.native.18ghay1w69.js"
      }
    ],
    "jsModuleRuntime": [
      {
        "name": "dotnet.runtime.er77secmon.js"
      }
    ],
    "wasmNative": [
      {
        "name": "dotnet.native.8blxalvat0.wasm",
        "hash": "sha256-3OdZSItvOeDCK94ry4vt4zxeugixooerOHRxpkxc/Lw=",
        "cache": "force-cache"
      }
    ],
    "coreAssembly": [
      {
        "payloadSize": 286288,
        "virtualPath": "Microsoft.CSharp.wasm",
        "name": "Microsoft.CSharp.cbz276otgl.wasm",
        "hash": "sha256-uOHfwMl9wVjx367A9PqzjybSXFvbE8VPSKidjt3UnzM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31824,
        "virtualPath": "Microsoft.Extensions.Caching.Abstractions.wasm",
        "name": "Microsoft.Extensions.Caching.Abstractions.qldm1464qr.wasm",
        "hash": "sha256-ooBCHuSZvm30S2E8TIysPCxf3uRZ0s2YLfOgLjqyJMo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14416,
        "virtualPath": "Microsoft.Extensions.Configuration.Abstractions.wasm",
        "name": "Microsoft.Extensions.Configuration.Abstractions.fhb48e1c7i.wasm",
        "hash": "sha256-3dxRjcyYCmzxXxML4Xr7JJqkB/9umOvNs2Zk58bA4fk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 51280,
        "virtualPath": "Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.Abstractions.lvieo054if.wasm",
        "hash": "sha256-70AMU8WgZ1ngi2iKVYNXuY9GqSLbQAtNncYD6S1WuU8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 17488,
        "virtualPath": "Microsoft.Extensions.Diagnostics.Abstractions.wasm",
        "name": "Microsoft.Extensions.Diagnostics.Abstractions.2t8u7svr25.wasm",
        "hash": "sha256-6nCTa5r9Z+r73L93yeChxajXtkcR1m+7cO4G/hsdtl0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9296,
        "virtualPath": "Microsoft.Extensions.FileProviders.Abstractions.wasm",
        "name": "Microsoft.Extensions.FileProviders.Abstractions.zxcb3g1iml.wasm",
        "hash": "sha256-R8moHFMELdNeHLXj+k3iNjoNijYoetXJneziG8uXfmQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 20048,
        "virtualPath": "Microsoft.Extensions.Hosting.Abstractions.wasm",
        "name": "Microsoft.Extensions.Hosting.Abstractions.4j320i3zwr.wasm",
        "hash": "sha256-YPasCWKsLbEPCnz08EEjPR52pZxGOaWATOnH0kzZUjA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 53840,
        "virtualPath": "Microsoft.Extensions.Logging.Abstractions.wasm",
        "name": "Microsoft.Extensions.Logging.Abstractions.vmoscw7dwk.wasm",
        "hash": "sha256-tyfv91MUWq0NiwobeKQ46LKUffoc7M3RDiOFEnTzsPc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 93776,
        "virtualPath": "Microsoft.Extensions.Options.wasm",
        "name": "Microsoft.Extensions.Options.6vummywtai.wasm",
        "hash": "sha256-PtxArOfur4CaeaistcLPTT2rUmkDAG5JpteoPvP5ftw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31824,
        "virtualPath": "Microsoft.Extensions.Primitives.wasm",
        "name": "Microsoft.Extensions.Primitives.vhlxky7x41.wasm",
        "hash": "sha256-E/epgtwqAVMa0j1+W1bdUjS+zIIxLAKWgi8mpCut8V4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 387664,
        "virtualPath": "Microsoft.VisualBasic.Core.wasm",
        "name": "Microsoft.VisualBasic.Core.f6zybuwsya.wasm",
        "hash": "sha256-lwkdZINkJzh18X9UVzuHOgbYuLemvs9rTjysrezzMMU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "Microsoft.VisualBasic.wasm",
        "name": "Microsoft.VisualBasic.xqrcezac1j.wasm",
        "hash": "sha256-hw4Nio9JeIDOGkZL+WqJDZlAOfJRBbrP40S+Z3zqvvU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Microsoft.Win32.Primitives.wasm",
        "name": "Microsoft.Win32.Primitives.daxjqlmdmc.wasm",
        "hash": "sha256-u2KNakYQhvT8vXmxd8YC9ZoycVMYr1iWCwmpWxDRz70=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 15952,
        "virtualPath": "Microsoft.Win32.Registry.wasm",
        "name": "Microsoft.Win32.Registry.qeazea98mr.wasm",
        "hash": "sha256-jhqa3vxD3FH4uI4bnGf7NL7cH7ke63eiDKaxBrDbTgk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "System.AppContext.wasm",
        "name": "System.AppContext.l2iyt3dgom.wasm",
        "hash": "sha256-/YinfqElrRsDQQMDkHUa5BzA5z1X5HGgdewBtu/Atf4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "System.Buffers.wasm",
        "name": "System.Buffers.po6onz9xrq.wasm",
        "hash": "sha256-2eqzLH8GmoZAYkynpRHEU3tctZAkUI99UJe3Km9xw7s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 45648,
        "virtualPath": "System.Collections.Concurrent.wasm",
        "name": "System.Collections.Concurrent.7z6szlviti.wasm",
        "hash": "sha256-U/lczqhAtyZ/1RZ+0YG/2c9SsfO8jZh1IRkeGKfBQ2Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 236112,
        "virtualPath": "System.Collections.Immutable.wasm",
        "name": "System.Collections.Immutable.5f4p72xs4s.wasm",
        "hash": "sha256-oaFes9fyt2cjtB0sfM97zAAZuO5iFzwiMFppZncuEYc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 32848,
        "virtualPath": "System.Collections.NonGeneric.wasm",
        "name": "System.Collections.NonGeneric.yofjdhlo0t.wasm",
        "hash": "sha256-MjdGpsRH5NltH5cZ85G/KiskWpCCfa2DtZHQtRF7sKY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 33872,
        "virtualPath": "System.Collections.Specialized.wasm",
        "name": "System.Collections.Specialized.vhlbknjqtj.wasm",
        "hash": "sha256-bb6oYASqzF7kepKhidFBWyx4h6dvzsPsuHKLVAdfPHM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 95312,
        "virtualPath": "System.Collections.wasm",
        "name": "System.Collections.30157lf84t.wasm",
        "hash": "sha256-U1/C3Q+deH1SXU6l1ng1C/bafOrJvkmu3xjYHdgqLvU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 90704,
        "virtualPath": "System.ComponentModel.Annotations.wasm",
        "name": "System.ComponentModel.Annotations.j4909ygzlm.wasm",
        "hash": "sha256-zaC+6xzsdDK4jPfg+KD0rfEspsn6UGbQIm8n8mVD19U=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.ComponentModel.DataAnnotations.wasm",
        "name": "System.ComponentModel.DataAnnotations.n52yoxl4nd.wasm",
        "hash": "sha256-a8veAi1n9MNOP04GhaXjtwjB4JvoSGkilhcFMT3jICI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12880,
        "virtualPath": "System.ComponentModel.EventBasedAsync.wasm",
        "name": "System.ComponentModel.EventBasedAsync.s76upe7fh8.wasm",
        "hash": "sha256-CKSEkyNbKP7RZFfV2kl1pcnfgDfkq/XUNUZCRfklxKo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 27216,
        "virtualPath": "System.ComponentModel.Primitives.wasm",
        "name": "System.ComponentModel.Primitives.elx0dfs6ze.wasm",
        "hash": "sha256-ErMT0GqBlQ9GFSpO6T2V/bJe2+6TB2pP4E8nOXSUW3Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 295504,
        "virtualPath": "System.ComponentModel.TypeConverter.wasm",
        "name": "System.ComponentModel.TypeConverter.2bb81gr3jb.wasm",
        "hash": "sha256-PjxqAiR+33ArcJCeUecE1g0gKRfdNCDo5saEyn8jqR0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.ComponentModel.wasm",
        "name": "System.ComponentModel.8qpkmxjnmy.wasm",
        "hash": "sha256-QKklrOX/1pclozTL4jBj0yjVwcA35RAi++vN0oTja+c=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8272,
        "virtualPath": "System.Configuration.wasm",
        "name": "System.Configuration.ddcvoibdcr.wasm",
        "hash": "sha256-nx8cFpRu1r/G/YlID5YFzC/QsDZfXDcjsRhvmo90NWY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 34896,
        "virtualPath": "System.Console.wasm",
        "name": "System.Console.wc4v19kzzr.wasm",
        "hash": "sha256-MHNRGk+/+F+jZIzqtOxufOJfvg9YlNjM1OnF9vBXNUk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12368,
        "virtualPath": "System.Core.wasm",
        "name": "System.Core.xdltyqob0w.wasm",
        "hash": "sha256-e6SIbczfWuuybm4Ay6P4m/mpKxpqJiwhIcooBoaaDTk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 937040,
        "virtualPath": "System.Data.Common.wasm",
        "name": "System.Data.Common.wd7q5y57wz.wasm",
        "hash": "sha256-5KR3ubMvsI1oR2rMKH/mFgAeKgxR0x8iatOv+onFqh8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Data.DataSetExtensions.wasm",
        "name": "System.Data.DataSetExtensions.if2c3d7jky.wasm",
        "hash": "sha256-Tv4jS4UnUQZbSkiiQL72+l4nHgHPHT+B0Uxv5h8T5vM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14416,
        "virtualPath": "System.Data.wasm",
        "name": "System.Data.2dq4yc3vjv.wasm",
        "hash": "sha256-ip+vY4agcQvbTjRrAF8uIsFxf3ZHs5dQaDXS8s3xjtQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Diagnostics.Contracts.wasm",
        "name": "System.Diagnostics.Contracts.hi92r6eh9g.wasm",
        "hash": "sha256-V3B8fMPCC+W0Fz2LZ2U47hKbTGSgNLcICQWeuKjesxk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Diagnostics.Debug.wasm",
        "name": "System.Diagnostics.Debug.dj2z9cs6uk.wasm",
        "hash": "sha256-Z2/HgjVnDBTQv9Qm+6S6XEv9wfLrBSH305JVmkzn8Uo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 180304,
        "virtualPath": "System.Diagnostics.DiagnosticSource.wasm",
        "name": "System.Diagnostics.DiagnosticSource.z4azzunnhi.wasm",
        "hash": "sha256-7Xa7/VoMiua9YCGOqnr2Gev1gzbCjf9NVZXo6oMFZqk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 15440,
        "virtualPath": "System.Diagnostics.StackTrace.wasm",
        "name": "System.Diagnostics.StackTrace.0qilhs6230.wasm",
        "hash": "sha256-+CzplVm+Zwaj29MHFqjiIHFJ49Tr/4Haf4YPVsx40DY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 19024,
        "virtualPath": "System.Diagnostics.TextWriterTraceListener.wasm",
        "name": "System.Diagnostics.TextWriterTraceListener.p2f0frgqvf.wasm",
        "hash": "sha256-UYeuhEDbTDgP/w3eabDjVVIwEv+vUPcf/71SFWxrMmA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Diagnostics.Tools.wasm",
        "name": "System.Diagnostics.Tools.q7wvpvano2.wasm",
        "hash": "sha256-1qm/vhJvregG3SLRAiCD9QqFAFCCoag3tmPxSSuj0Dw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 45136,
        "virtualPath": "System.Diagnostics.TraceSource.wasm",
        "name": "System.Diagnostics.TraceSource.qnbpwedd6y.wasm",
        "hash": "sha256-utBZ/b7ZQZi+vBlwp8iHfZPQDrQftcZH41UDyLrNrIc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Diagnostics.Tracing.wasm",
        "name": "System.Diagnostics.Tracing.m5pppm9haz.wasm",
        "hash": "sha256-mux8m1Jjzw4xtik6VgHsuV5A8s5sivKpTEtvqTR/9xc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 51792,
        "virtualPath": "System.Drawing.Primitives.wasm",
        "name": "System.Drawing.Primitives.s4okj179dd.wasm",
        "hash": "sha256-1AHFr/8cQe6h3U6GNvDQDyCmV0wktAk+5peYeKDgQtY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9808,
        "virtualPath": "System.Drawing.wasm",
        "name": "System.Drawing.uxo7brrvzs.wasm",
        "hash": "sha256-AiGCr/N+NIQQ6jEGVzBLqgmmuDttKAFlbHzEifl/dMk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Dynamic.Runtime.wasm",
        "name": "System.Dynamic.Runtime.jasx8p7alu.wasm",
        "hash": "sha256-hfaLkW/Fo9Pp4Yo1n2gDKNa2NkthyEABjjFaRapf3Xg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 88656,
        "virtualPath": "System.Formats.Asn1.wasm",
        "name": "System.Formats.Asn1.7cjmfufre2.wasm",
        "hash": "sha256-mZ13XsnAC1e0qqYeiI5uFw9+4/+DqYr29vGTRIlTRfA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 19536,
        "virtualPath": "System.Formats.Tar.wasm",
        "name": "System.Formats.Tar.qpehyf56xm.wasm",
        "hash": "sha256-Qs2CPG1/fVCKVzb6GhcLu01aml3eckruW2+jqPvpoHY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Globalization.Calendars.wasm",
        "name": "System.Globalization.Calendars.nl9wzy8tfn.wasm",
        "hash": "sha256-ZXw9o/nr1KjhyIVoxXfhnvF2lzJ609tSTs/TylX/2DY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Globalization.Extensions.wasm",
        "name": "System.Globalization.Extensions.htnq3ixyil.wasm",
        "hash": "sha256-FfZ6s8fa70BP3nc/HEwtu0cF33akc3MVvt2MvK4aCfY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Globalization.wasm",
        "name": "System.Globalization.8f79v7aqzn.wasm",
        "hash": "sha256-1KjjsP/f7/sYk9Pc/iz6/KvIDSHKpJpVioZeG2RlclE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12368,
        "virtualPath": "System.IO.Compression.Brotli.wasm",
        "name": "System.IO.Compression.Brotli.d38x5sas7p.wasm",
        "hash": "sha256-x6O9GS8auzbW6uKI9l9IwJVOc1WqvItRmXW7r3gLQ90=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "System.IO.Compression.FileSystem.wasm",
        "name": "System.IO.Compression.FileSystem.leb7mw643o.wasm",
        "hash": "sha256-fesTbUg8v58L9SNKui3HsOLojotaA+vbTs4Y40CSA5Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 51792,
        "virtualPath": "System.IO.Compression.ZipFile.wasm",
        "name": "System.IO.Compression.ZipFile.qv4gee3aec.wasm",
        "hash": "sha256-tvIQ1LIdSgNWvv9wmz0z4VaEwV9j4V6fg26fRtFCFsc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 195152,
        "virtualPath": "System.IO.Compression.wasm",
        "name": "System.IO.Compression.v3rte07op8.wasm",
        "hash": "sha256-e2w0ZgWSdv837PXewe3LgxZU/qLNxB+nQZ8mlSSVnAA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14928,
        "virtualPath": "System.IO.FileSystem.AccessControl.wasm",
        "name": "System.IO.FileSystem.AccessControl.x3yb03dsza.wasm",
        "hash": "sha256-bT0mKLUxNmRGYpuC10Hvu71EGoiHpTyS3c597f7ETQA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9296,
        "virtualPath": "System.IO.FileSystem.DriveInfo.wasm",
        "name": "System.IO.FileSystem.DriveInfo.7vhu3qg8bn.wasm",
        "hash": "sha256-80ARpHuQMwkddZv9K6X8my+eCcJTodV94SeIqEtOlnM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.IO.FileSystem.Primitives.wasm",
        "name": "System.IO.FileSystem.Primitives.owb3v1hjsq.wasm",
        "hash": "sha256-+K3lEslxkVLKCZQKOpKS8vwBa72FZp7DZgYfIsPd/kM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.IO.FileSystem.wasm",
        "name": "System.IO.FileSystem.xxuq0vtv3r.wasm",
        "hash": "sha256-23TVIt46tTTBl/JYomjtSAVyrEJb8dDMoDW1EYUorXs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 17488,
        "virtualPath": "System.IO.IsolatedStorage.wasm",
        "name": "System.IO.IsolatedStorage.cyuhtrq5gp.wasm",
        "hash": "sha256-DOBZQReMzTO5pL0gNHELfH2K7MdK7UfNPyOeJCJyZag=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 32336,
        "virtualPath": "System.IO.MemoryMappedFiles.wasm",
        "name": "System.IO.MemoryMappedFiles.5bscrgm2gn.wasm",
        "hash": "sha256-r8qEZcE2v7OMn3gtTY11u1cH1/IceMJ+ynlPHrxsZyU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 68688,
        "virtualPath": "System.IO.Pipelines.wasm",
        "name": "System.IO.Pipelines.rkxwrungly.wasm",
        "hash": "sha256-+xQG8gPONIQqwRaU/jMVH7Zoa9oy2GOCHGyqBGIkKEc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9808,
        "virtualPath": "System.IO.Pipes.AccessControl.wasm",
        "name": "System.IO.Pipes.AccessControl.xls6r07e87.wasm",
        "hash": "sha256-VcGd/AsnZJQRDkxLyuiozIgSCqdZ0kxxyaNXVqFuuPQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21072,
        "virtualPath": "System.IO.Pipes.wasm",
        "name": "System.IO.Pipes.2x9pn1l3rj.wasm",
        "hash": "sha256-dinItANcBD07wwHKPQwSAlrTLoJId8B5AZkKoU1mPcw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.IO.UnmanagedMemoryStream.wasm",
        "name": "System.IO.UnmanagedMemoryStream.f7lu9y4yu9.wasm",
        "hash": "sha256-2/cI90tsQGgR2QcxLgeQCdhre/gROKWz3CiYi9qGRS0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.IO.wasm",
        "name": "System.IO.rr7ik54cup.wasm",
        "hash": "sha256-KQCkbOnleEO8p5dOVfIRL6ANnpr0ZPL0w4serSPqWIA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 490576,
        "virtualPath": "System.Linq.AsyncEnumerable.wasm",
        "name": "System.Linq.AsyncEnumerable.xafcjr287h.wasm",
        "hash": "sha256-h8jVBhrkFpvz+L8n2Fhu9lyJR4UNTjMPYStVjyu3lqM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 535632,
        "virtualPath": "System.Linq.Expressions.wasm",
        "name": "System.Linq.Expressions.mnkq1rdr9k.wasm",
        "hash": "sha256-7peGBE0y4GiqRKi3v7p57xBE49D29mt/TIXaCP2am0I=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 205392,
        "virtualPath": "System.Linq.Parallel.wasm",
        "name": "System.Linq.Parallel.q5mc9ycbd9.wasm",
        "hash": "sha256-0hO0DL4O1nrraxOiG2fvfA9BrYScyZN1uBjWHePN7ao=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 57936,
        "virtualPath": "System.Linq.Queryable.wasm",
        "name": "System.Linq.Queryable.h6dcuou75p.wasm",
        "hash": "sha256-uaspOBLRBIMJ4be0oPvvCxsh0fB7SPyOeYVEXh4Nlu8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 197200,
        "virtualPath": "System.Linq.wasm",
        "name": "System.Linq.4sodrdz1o2.wasm",
        "hash": "sha256-tH11nOm8LBgRi7ZdMm9+2OB1IoQmh35A7xdr2mqxEIk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 45648,
        "virtualPath": "System.Memory.wasm",
        "name": "System.Memory.n5mq1qk3sb.wasm",
        "hash": "sha256-qzsRR5IOEBhsJAp2f9DHsxmSenIne6pI10b7x39ShNU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 43088,
        "virtualPath": "System.Net.Http.Json.wasm",
        "name": "System.Net.Http.Json.k863epubj0.wasm",
        "hash": "sha256-VLSWnnNOqxB/n2LIE948v7SfyLqutM8oulDT8Dmio0s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 262736,
        "virtualPath": "System.Net.Http.wasm",
        "name": "System.Net.Http.k72lfrtlss.wasm",
        "hash": "sha256-cMlqUM0d1nEic98q4fYyHv61UOeUSeNuelxbfnU0/7M=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 28240,
        "virtualPath": "System.Net.HttpListener.wasm",
        "name": "System.Net.HttpListener.r1b30toy06.wasm",
        "hash": "sha256-r+4c432gypsZiMOhmvDOZcIQs7Z/NvoGDVbFmsXpgbY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 113232,
        "virtualPath": "System.Net.Mail.wasm",
        "name": "System.Net.Mail.em47jg6vw4.wasm",
        "hash": "sha256-JmYqnevFniI4AyzWrBIzZccprzKfBPMinWSZAbPRk30=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 15440,
        "virtualPath": "System.Net.NameResolution.wasm",
        "name": "System.Net.NameResolution.jwf5p2wts1.wasm",
        "hash": "sha256-Pd+Wbv5TYti5AUGaZPKPbRiCFZ24gN3gDJMAy+w3YiY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 26704,
        "virtualPath": "System.Net.NetworkInformation.wasm",
        "name": "System.Net.NetworkInformation.8jlm04uins.wasm",
        "hash": "sha256-fPnJHnKtL+ikt3guqPQwesrT6aZZ/J6K5nmR36IPxKU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 13392,
        "virtualPath": "System.Net.Ping.wasm",
        "name": "System.Net.Ping.xb8hi2er63.wasm",
        "hash": "sha256-bX5kc2OFeRgHjgNEgITq0r0IXAyAkP1pS+zBBU7V84Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 90704,
        "virtualPath": "System.Net.Primitives.wasm",
        "name": "System.Net.Primitives.1dl3nngdel.wasm",
        "hash": "sha256-G/4O/otbaPuTFgAH4JHtEHMG/OvgxWWF9uwTGNKEU4Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 20048,
        "virtualPath": "System.Net.Quic.wasm",
        "name": "System.Net.Quic.xx6zu9oqdv.wasm",
        "hash": "sha256-G1DxkgX+Zjr2aSF+QsgV0V50+rrG1bP83GY+qhQ5UqY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 40016,
        "virtualPath": "System.Net.Requests.wasm",
        "name": "System.Net.Requests.4oiukf8t57.wasm",
        "hash": "sha256-BKr8RSmMnglM3rmmpKXCPkGMn7yOHI2YMcqKi2LZc2U=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 90192,
        "virtualPath": "System.Net.Security.wasm",
        "name": "System.Net.Security.pw89bm01so.wasm",
        "hash": "sha256-pydrvM02fNCi9UB1z44bTRoo/SUlDyVlabPHu4hTo8o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 28752,
        "virtualPath": "System.Net.ServerSentEvents.wasm",
        "name": "System.Net.ServerSentEvents.l58rp3ltm5.wasm",
        "hash": "sha256-92j4C+FXicXRakzedkUu5Fwat2lb/AQU12t9BMHAxGs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Net.ServicePoint.wasm",
        "name": "System.Net.ServicePoint.5btwaeg540.wasm",
        "hash": "sha256-Yd54GYoB5kAFi+GzKerfvZ8vByDKPFCwUDo/llgrTx8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 46160,
        "virtualPath": "System.Net.Sockets.wasm",
        "name": "System.Net.Sockets.24nln0quy9.wasm",
        "hash": "sha256-vgD6kLgx4qj5M/kndsEm0wW9XqaiKRcFAokvOxSNQRA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 41552,
        "virtualPath": "System.Net.WebClient.wasm",
        "name": "System.Net.WebClient.ulr1ekl5pb.wasm",
        "hash": "sha256-/o/q6EHWAuyILShqdCNdJseKzu9HtFALu20KvBdfkek=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 20048,
        "virtualPath": "System.Net.WebHeaderCollection.wasm",
        "name": "System.Net.WebHeaderCollection.ywdv20p9xd.wasm",
        "hash": "sha256-zpUoeaoeT7DrGTk4nQlUGE4RCpDd4t8E+pLxEEizvxc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11856,
        "virtualPath": "System.Net.WebProxy.wasm",
        "name": "System.Net.WebProxy.btuocs2etr.wasm",
        "hash": "sha256-ATJSup1VOk3IgQ1yWg0Ywbk86R26Z3HZMXd1CkSdueo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 34896,
        "virtualPath": "System.Net.WebSockets.Client.wasm",
        "name": "System.Net.WebSockets.Client.wnxdc95dz0.wasm",
        "hash": "sha256-rMuUFuvz4Nst/RgkPZoZyZR1SNwFxY9oL7+DWXTxfsM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 82000,
        "virtualPath": "System.Net.WebSockets.wasm",
        "name": "System.Net.WebSockets.nbcjim7agu.wasm",
        "hash": "sha256-3eA6RqHfiJTeOkxbNv9J36qeiVgy2KH5wWXGFQktZn8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Net.wasm",
        "name": "System.Net.mezo7ap7el.wasm",
        "hash": "sha256-Pug9XfLUReEUR+YCJ+cmuNKFXGLgsmAg1idJRmeSH/o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Numerics.Vectors.wasm",
        "name": "System.Numerics.Vectors.e9txoew4at.wasm",
        "hash": "sha256-nt1S/bhmyEXm71y+czx1VLRZnmRHnOb6OEpcbL62scU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Numerics.wasm",
        "name": "System.Numerics.jxuxrbkifn.wasm",
        "hash": "sha256-KR424P7W3YPBoK3cvy2lY8LTfGv0E991ISWIvsSUp5Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 26704,
        "virtualPath": "System.ObjectModel.wasm",
        "name": "System.ObjectModel.0f6iji4muz.wasm",
        "hash": "sha256-BNScYgtihojQoInNhdcG575/Jpyz0YYsjOmkhFD0sDI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 763472,
        "virtualPath": "System.Private.DataContractSerialization.wasm",
        "name": "System.Private.DataContractSerialization.08bqfw17wi.wasm",
        "hash": "sha256-UHqij8l83GZGI1nzzyYHc4w8A9gQdcIY1U/4+nsdXKc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 87120,
        "virtualPath": "System.Private.Uri.wasm",
        "name": "System.Private.Uri.14ot2htzkn.wasm",
        "hash": "sha256-UdXUvAJU0lZo14XDkV60Ggh719MJfgaNtlq/UhLj2no=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 137808,
        "virtualPath": "System.Private.Xml.Linq.wasm",
        "name": "System.Private.Xml.Linq.9wyj1ehpau.wasm",
        "hash": "sha256-l9/MvUt1/j3L3waljjZkw8xygvdu+ct2SDFFurDCmtU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 2949200,
        "virtualPath": "System.Private.Xml.wasm",
        "name": "System.Private.Xml.i8qs0j5usb.wasm",
        "hash": "sha256-LpAyrBGLegCIl/hc8rb0WYhh3vMnOAXbZIQNZ9AMx94=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 24656,
        "virtualPath": "System.Reflection.DispatchProxy.wasm",
        "name": "System.Reflection.DispatchProxy.0z1zv0t0sg.wasm",
        "hash": "sha256-vENkzKOUCCAaBs9zH8f9BwUloICKsGSh36r/4Yotdcw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Reflection.Emit.ILGeneration.wasm",
        "name": "System.Reflection.Emit.ILGeneration.tbv9wcwguh.wasm",
        "hash": "sha256-2daikRpuMSp7LVxEyWy4sswHO8z46WoVUtildT9GC/U=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Reflection.Emit.Lightweight.wasm",
        "name": "System.Reflection.Emit.Lightweight.2d61mcz1nq.wasm",
        "hash": "sha256-dszgNQgOz1hJmC0e1rdKxJfEtICinLb2NJYu+/IhQOo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 113744,
        "virtualPath": "System.Reflection.Emit.wasm",
        "name": "System.Reflection.Emit.8dtxgwekk7.wasm",
        "hash": "sha256-7IJ2SWfeLgsm7aQ+Pe9ix6fjx+TxsQIgvy6mXS7Bq6A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Reflection.Extensions.wasm",
        "name": "System.Reflection.Extensions.yn7h679nc1.wasm",
        "hash": "sha256-8iyAR6r2Xqach4p99VzdKZiV4zxtYUCxRgC8ZhCd8bM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 476752,
        "virtualPath": "System.Reflection.Metadata.wasm",
        "name": "System.Reflection.Metadata.mt3bvtjuji.wasm",
        "hash": "sha256-5lQEwRL5e9OvTV1HOVEwcXVS4/IHvxYeJ+ZYDBfqo5M=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Reflection.Primitives.wasm",
        "name": "System.Reflection.Primitives.1qu4r5g18i.wasm",
        "hash": "sha256-ieObU3w9krgzLajn+HrCzQO+m0QP7iG6s17MBrbS8p4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11856,
        "virtualPath": "System.Reflection.TypeExtensions.wasm",
        "name": "System.Reflection.TypeExtensions.peef56eu7r.wasm",
        "hash": "sha256-T6zTiUrY68KJMIg9Vx2wLhle8PpOupKoHAeBO4fAShI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Reflection.wasm",
        "name": "System.Reflection.9uloxcuflz.wasm",
        "hash": "sha256-kZVJyhbotJxoiPHau3mEb8RIvnDrHDLC/asD/oPHmAM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Resources.Reader.wasm",
        "name": "System.Resources.Reader.takdj3f3gt.wasm",
        "hash": "sha256-BTeRh9LxsyIzEHRRsgZol0reKzyKN1fEKnH8N9pS6x4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Resources.ResourceManager.wasm",
        "name": "System.Resources.ResourceManager.gim3nvz5be.wasm",
        "hash": "sha256-SKgs5Fi+UHq4YGbrIK+mPlJ8hsaPm8wlMWHRHo3XjYc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 13904,
        "virtualPath": "System.Resources.Writer.wasm",
        "name": "System.Resources.Writer.g86wtfrawp.wasm",
        "hash": "sha256-kPBmnYfCh9sxN/Twy0IKSio8YA2KwT1i5zqu7g8T6e8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Runtime.CompilerServices.Unsafe.wasm",
        "name": "System.Runtime.CompilerServices.Unsafe.jd3kr9c969.wasm",
        "hash": "sha256-Fw1Rq2gbVBkNst9HVlOmtgyGEHQwnl4vSPOxbOu5Nwo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Runtime.CompilerServices.VisualC.wasm",
        "name": "System.Runtime.CompilerServices.VisualC.5iohsg07n6.wasm",
        "hash": "sha256-TTLnwki+BNZiv/t80YAWykVjWK9mT6P5V0g6rlifKOc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Runtime.Extensions.wasm",
        "name": "System.Runtime.Extensions.03l8wt5gx0.wasm",
        "hash": "sha256-vCCvkZXpjlxKPyMyYLa5bdK8pgTXj11/GmZIA6zqxic=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Runtime.Handles.wasm",
        "name": "System.Runtime.Handles.mbwn90oskw.wasm",
        "hash": "sha256-ntP7nACu4q6Qd7Fc5z2YmZmkmjrSejtzkrmI2Rt9hq0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 74832,
        "virtualPath": "System.Runtime.InteropServices.JavaScript.wasm",
        "name": "System.Runtime.InteropServices.JavaScript.2jtv5iktqy.wasm",
        "hash": "sha256-witN27YDH2WXROTnrODXLfQ5C9a9h3JJBDe0IyGtMEk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Runtime.InteropServices.RuntimeInformation.wasm",
        "name": "System.Runtime.InteropServices.RuntimeInformation.tbb0tg33bj.wasm",
        "hash": "sha256-WaYQ8Wu2nuA68/xUcBSP5THRoCecBE0BBmfkWHnnR2M=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 49232,
        "virtualPath": "System.Runtime.InteropServices.wasm",
        "name": "System.Runtime.InteropServices.h0cc43mnht.wasm",
        "hash": "sha256-L6j4dK4ERjvulhiB7DPdC3vHP+KbCwmQZ22J8nwROwc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8272,
        "virtualPath": "System.Runtime.Intrinsics.wasm",
        "name": "System.Runtime.Intrinsics.9hntfqtq6b.wasm",
        "hash": "sha256-43x8D/F+Y1XZ4xPSbDtddcNOvnLriF9OmSQbOVFpRtU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.Loader.wasm",
        "name": "System.Runtime.Loader.k36aof6iom.wasm",
        "hash": "sha256-oC63ToyEaevM51BYEyo9s9c0pGMKkIyF9c22uq+ogb4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 169040,
        "virtualPath": "System.Runtime.Numerics.wasm",
        "name": "System.Runtime.Numerics.9a6lxm2pvj.wasm",
        "hash": "sha256-EUwU5QJt4p4DA9vV0VDADmN1s180krQoxYlClxkL63A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 44112,
        "virtualPath": "System.Runtime.Serialization.Formatters.wasm",
        "name": "System.Runtime.Serialization.Formatters.lgoup9ho5o.wasm",
        "hash": "sha256-VWQhaO+DApIkX4rIEfeVAjccQRPN9g5NDx8bZ9D+xxc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Runtime.Serialization.Json.wasm",
        "name": "System.Runtime.Serialization.Json.ro8go9o637.wasm",
        "hash": "sha256-BZTfi4QfH8/M4cydtnDfEJ+oMMYQx14bXg6akYUmKKI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 10832,
        "virtualPath": "System.Runtime.Serialization.Primitives.wasm",
        "name": "System.Runtime.Serialization.Primitives.kew0hdplkg.wasm",
        "hash": "sha256-DHnGfqLXcGwitPdCBOShJw1w+i3oh9uKJP/gY1+aX5o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Runtime.Serialization.Xml.wasm",
        "name": "System.Runtime.Serialization.Xml.n19e3oirq0.wasm",
        "hash": "sha256-S0iAr/KLDnUARLcABM7s5vs8nHK05GQ6whI+QUKNJko=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Runtime.Serialization.wasm",
        "name": "System.Runtime.Serialization.z1de7fwxac.wasm",
        "hash": "sha256-aYMwZNGDt36azt6HPfJW7MoWACBD5rzctEnIieN8xrU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 34896,
        "virtualPath": "System.Runtime.wasm",
        "name": "System.Runtime.a2ewcxjqro.wasm",
        "hash": "sha256-Mm+VgKjq8TkMPogVKwu+PmPoSCrdrweDPxBTVZFxbzc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 34384,
        "virtualPath": "System.Security.AccessControl.wasm",
        "name": "System.Security.AccessControl.ldo4x448vd.wasm",
        "hash": "sha256-lxpzR1MSEluR5IZrnyafcCFm4i5wCn0F45pj/qLGOEI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 41040,
        "virtualPath": "System.Security.Claims.wasm",
        "name": "System.Security.Claims.b3tn410he3.wasm",
        "hash": "sha256-B1vukNyUZTA0yDU09QFP+i7NPb+NsK0fa9tt+z1h0vM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Security.Cryptography.Algorithms.wasm",
        "name": "System.Security.Cryptography.Algorithms.gkc03wa10m.wasm",
        "hash": "sha256-oIIOTn0/pk9KoEnCsuc1x+2tZbTo8Tt6FjvXQ6/7IYA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.Cryptography.Cng.wasm",
        "name": "System.Security.Cryptography.Cng.e4b26lb5sn.wasm",
        "hash": "sha256-zs7fOrjBbLEznWWb5Qv/MrcHwf6RDeXLTmyRUJiMsO0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.Cryptography.Csp.wasm",
        "name": "System.Security.Cryptography.Csp.uv4oy91pvi.wasm",
        "hash": "sha256-RluNOC+zMKr5wmr4xEGoZtRRawZBJ603ZfEvtWg1Gys=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Security.Cryptography.Encoding.wasm",
        "name": "System.Security.Cryptography.Encoding.e68uprlcaq.wasm",
        "hash": "sha256-5tn+1X746Jgx2LNGwANCwDeXhprDcUMtYaXEvPpmRcc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Security.Cryptography.OpenSsl.wasm",
        "name": "System.Security.Cryptography.OpenSsl.rqrjw0exig.wasm",
        "hash": "sha256-zaxiYbpuOtWA3eyqAGU8Wr6/37JIua/INLvwnoa3MsE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.Cryptography.Primitives.wasm",
        "name": "System.Security.Cryptography.Primitives.z2ku32he3h.wasm",
        "hash": "sha256-K3wmQnLSes5IhnK68zXP5ahTBcvY7fr1x90Q/ORBFdU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Security.Cryptography.X509Certificates.wasm",
        "name": "System.Security.Cryptography.X509Certificates.z5hbuei3al.wasm",
        "hash": "sha256-p+G1cI7mNFQAnxLkQk/d7zDtMjTP5F98pRg0w4UliXk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 657488,
        "virtualPath": "System.Security.Cryptography.wasm",
        "name": "System.Security.Cryptography.e0xn8gc0x0.wasm",
        "hash": "sha256-3g4+lfgkGvcAZPh2tdALyAzSUVtwus2x4sRJg7GjvGQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21072,
        "virtualPath": "System.Security.Principal.Windows.wasm",
        "name": "System.Security.Principal.Windows.cg3vxvufhj.wasm",
        "hash": "sha256-xJ9L+eZqmODFtyoDum/WTxHh7ZikpDv5RcQK2RbqJOE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Security.Principal.wasm",
        "name": "System.Security.Principal.8uwtd97pig.wasm",
        "hash": "sha256-gOwxPA6PX0U5mwRnQgK3BYQXMMJCZbZQtY/436aKnOA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Security.SecureString.wasm",
        "name": "System.Security.SecureString.7copw3tx8o.wasm",
        "hash": "sha256-iZzWFBTWOoLRSl6oUJlzy7zGhKnyzs/Tdm0ffZNq11c=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7248,
        "virtualPath": "System.Security.wasm",
        "name": "System.Security.hlii3qgo1y.wasm",
        "hash": "sha256-pbnO/FtfTllcbULNImwrZ22RXgXwGMfF8vUdDAZkqEM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.ServiceModel.Web.wasm",
        "name": "System.ServiceModel.Web.b91s3k0imi.wasm",
        "hash": "sha256-Xyj0/c/bnIJBup6Ol5kFtmMRMh/5dDevmbGwJpPxXWU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.ServiceProcess.wasm",
        "name": "System.ServiceProcess.mk637qc19b.wasm",
        "hash": "sha256-+qwNra2OBs7+d/tqna+WY3nx/6cqvYa0SO+gHBKmf0I=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 714832,
        "virtualPath": "System.Text.Encoding.CodePages.wasm",
        "name": "System.Text.Encoding.CodePages.qhrur03m67.wasm",
        "hash": "sha256-Um4NAgauSjTsAZ/Ghmi5wNhgMnbPJKWfBTCc8aJa3Vs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Text.Encoding.Extensions.wasm",
        "name": "System.Text.Encoding.Extensions.ryt20jbbet.wasm",
        "hash": "sha256-zV/vASuac4WupPxJmHAkemcRwb5oC04LuuiHim6VUuI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Text.Encoding.wasm",
        "name": "System.Text.Encoding.fsvr923igc.wasm",
        "hash": "sha256-r3otKFs3ocwByDdoO6wpc5K89rzgXCAgLpMkHfEI8PQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 52816,
        "virtualPath": "System.Text.Encodings.Web.wasm",
        "name": "System.Text.Encodings.Web.755a2sjo5f.wasm",
        "hash": "sha256-dWUWGRa5/uuGbzXe2ZQc34qdUlbNpwWn+tnaxxbyM2A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 676944,
        "virtualPath": "System.Text.Json.wasm",
        "name": "System.Text.Json.znkprw679c.wasm",
        "hash": "sha256-ITAecC9eHZeLavOZbtMMoZLHZYIe6SFmYTkbmyIp5ZA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 373328,
        "virtualPath": "System.Text.RegularExpressions.wasm",
        "name": "System.Text.RegularExpressions.7uip63elbg.wasm",
        "hash": "sha256-YQLbY4L4+QWjVhnQVdkZN9nbPvfmOZbiN9C2YwrcXYg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 16464,
        "virtualPath": "System.Threading.AccessControl.wasm",
        "name": "System.Threading.AccessControl.dc9y852sx7.wasm",
        "hash": "sha256-zb+kDc7CqTRqxrmYW9IFPmePPA7nfWuWYv4tNjfpjwY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 52304,
        "virtualPath": "System.Threading.Channels.wasm",
        "name": "System.Threading.Channels.0x4sf73sub.wasm",
        "hash": "sha256-5CIljIMg4eEWHoPM3Q1kC+2dqWE7ISy3Ld6jYDRS3ZI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Threading.Overlapped.wasm",
        "name": "System.Threading.Overlapped.bh5eqwtsl8.wasm",
        "hash": "sha256-P71x9kOmb6cveUBpZ+28UvziWt1KLomaO4UoQ8W39DI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 165968,
        "virtualPath": "System.Threading.Tasks.Dataflow.wasm",
        "name": "System.Threading.Tasks.Dataflow.6trjiuet6t.wasm",
        "hash": "sha256-dkIrVq4idavFTXmnUyB879CxgPxUBEnRaKkvkREm1jg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.Tasks.Extensions.wasm",
        "name": "System.Threading.Tasks.Extensions.5lxzbcfl3o.wasm",
        "hash": "sha256-yV/Tm3UHyaYWE3p3lD6xB8aRF1IzXfBPae/bxfXNg+4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 43088,
        "virtualPath": "System.Threading.Tasks.Parallel.wasm",
        "name": "System.Threading.Tasks.Parallel.hwvjpslt58.wasm",
        "hash": "sha256-v554AKggfaj24HB+9VSm64fiFRFefkRuNmfnjN6YBMY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Threading.Tasks.wasm",
        "name": "System.Threading.Tasks.pnz43ud6cc.wasm",
        "hash": "sha256-ewdbLg1rGE6BbY2QhdliGLmDHuonN3GJSMVYoJjUVJk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.Thread.wasm",
        "name": "System.Threading.Thread.6p02crfy4r.wasm",
        "hash": "sha256-CrgqxwYogMAPVvcRyBdYAHMMRratxaYpY44EmWqPccQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Threading.ThreadPool.wasm",
        "name": "System.Threading.ThreadPool.fw8oao8csw.wasm",
        "hash": "sha256-D20wsdcVvXJjiOJucRwmGmYITeoBfyA/CHcYFuy1pHw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Threading.Timer.wasm",
        "name": "System.Threading.Timer.x3lg5rzduo.wasm",
        "hash": "sha256-3a8RGj6jHyZBtznC1vK8khzFOuQF6IV9o4FlXskPGIU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 26192,
        "virtualPath": "System.Threading.wasm",
        "name": "System.Threading.q0jvsftynl.wasm",
        "hash": "sha256-CvpX5kZl3Sw8FsQ/ukMcsPdFNlkWKzSW+xs1dUqdTKE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 110672,
        "virtualPath": "System.Transactions.Local.wasm",
        "name": "System.Transactions.Local.z3djv30wmf.wasm",
        "hash": "sha256-4cvNWxqE67jAbYe5pmrVVa5ED8OodN3RInS5aop7xGE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Transactions.wasm",
        "name": "System.Transactions.kdzp8n1za8.wasm",
        "hash": "sha256-WBPwsiOsU1kHLk05XbpMq3BbJU+8+pH2x2TT07r1Qcs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.ValueTuple.wasm",
        "name": "System.ValueTuple.067e6gx1ai.wasm",
        "hash": "sha256-OI7QYTVAYEXaUo2FGV1jHNPXzUtvTyw1/QsO6gMQqfs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 19024,
        "virtualPath": "System.Web.HttpUtility.wasm",
        "name": "System.Web.HttpUtility.n352kbtqb9.wasm",
        "hash": "sha256-rYky7joAdWLQHRrghbcubowA5JeIe0YHZCdVt3Cq0TQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "System.Web.wasm",
        "name": "System.Web.igqh46d5i1.wasm",
        "hash": "sha256-Mgw0BMxQE5ksclyOuSRRZibTjX5Lcb9clQSg2+0vvmg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Windows.wasm",
        "name": "System.Windows.o0ygm6xq6j.wasm",
        "hash": "sha256-OE61ssI/13YYPRTLyjq1pU5VjBSxikM1wqexLQ9859I=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.Linq.wasm",
        "name": "System.Xml.Linq.ti8w2roevc.wasm",
        "hash": "sha256-JYEp5LHAv3p5jA5eweu9ql31BXPnB8Qf03C+iepi2jk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 10832,
        "virtualPath": "System.Xml.ReaderWriter.wasm",
        "name": "System.Xml.ReaderWriter.i2jckgmofr.wasm",
        "hash": "sha256-ih9A0FdiZ04tZ90p2WisUMdbHJdM6mgqbLKGxrP+4KU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.Serialization.wasm",
        "name": "System.Xml.Serialization.hhrf7bun8m.wasm",
        "hash": "sha256-G7QAwTcIVyP4IoVuVLeUqJfB8cIEveL62fJZIZ45c0k=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XDocument.wasm",
        "name": "System.Xml.XDocument.ka6vjm2wd7.wasm",
        "hash": "sha256-nFymqgP9NtoJqg95vlfE2/SMaQUqVV0dnvNGuCSBIs8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XPath.XDocument.wasm",
        "name": "System.Xml.XPath.XDocument.br1m5io1sk.wasm",
        "hash": "sha256-Zx8j93To/QxoYLxZ29X43xiW2wmgAx/pRl14y3bgf2k=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XPath.wasm",
        "name": "System.Xml.XPath.zj46z4zffo.wasm",
        "hash": "sha256-j98zdtKEB+dy367CY9M70miwuw8vdNQTq+HUukWwotg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XmlDocument.wasm",
        "name": "System.Xml.XmlDocument.xy7npacfjk.wasm",
        "hash": "sha256-GSk5XwPBtLxJs1+emW+WLGr2Ndk6r4n4lztu3gvRbjw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7248,
        "virtualPath": "System.Xml.XmlSerializer.wasm",
        "name": "System.Xml.XmlSerializer.ljpkwyzirf.wasm",
        "hash": "sha256-r6n8MiX4btjcAcYDOVa35YCQ2S2t1kPKKwXMXMduRt0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12880,
        "virtualPath": "System.Xml.wasm",
        "name": "System.Xml.n5osoitzr2.wasm",
        "hash": "sha256-tWaa7cOnECzTgclTxd2gKe4pHV7iv1TMcQtgqKj1Gz0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 39504,
        "virtualPath": "System.wasm",
        "name": "System.j4tskzjpo8.wasm",
        "hash": "sha256-c/JTMvGggZ86WwJOkbqSTMaVVaEH3IQ4yadgj3tCgmA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "WindowsBase.wasm",
        "name": "WindowsBase.4mt2d5fxoq.wasm",
        "hash": "sha256-bJP885o4n4EfgdWf2Hl5CnKmhjFlKtqN6usk4fNfosA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 49232,
        "virtualPath": "mscorlib.wasm",
        "name": "mscorlib.gqzvvdtx3c.wasm",
        "hash": "sha256-qKn5CaruFScSQE+tthG6DAw8oNVwcpyZKVy5+NWu+nU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 89680,
        "virtualPath": "netstandard.wasm",
        "name": "netstandard.xylh1ntiez.wasm",
        "hash": "sha256-h8klwg8LlorRPTVYGk03LcsVm5+unc8NCS4Aba+V8mc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5076048,
        "virtualPath": "System.Private.CoreLib.wasm",
        "name": "System.Private.CoreLib.kdryih79yu.wasm",
        "hash": "sha256-GKX+mfNSl/pazQLpffCWIpniRkZyXXSoWs93p3q9lxo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9808,
        "virtualPath": "System.Diagnostics.FileVersionInfo.wasm",
        "name": "System.Diagnostics.FileVersionInfo.xhe5y4fjux.wasm",
        "hash": "sha256-W4VnMjg05mjo823AB/G6BLyBRchaDaKsJnSOE6pb3RE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 23120,
        "virtualPath": "System.Diagnostics.Process.wasm",
        "name": "System.Diagnostics.Process.bupzc1with.wasm",
        "hash": "sha256-beJU9WU+iTCmuiZFSZq+fEX3fI64vfGCatYksJ60sJk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11344,
        "virtualPath": "System.IO.FileSystem.Watcher.wasm",
        "name": "System.IO.FileSystem.Watcher.y6gy40on7s.wasm",
        "hash": "sha256-hrXIbOn1VvL7wzjfVdErUGIdN5V1ZcOu5tGGDHHLqvQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 347728,
        "virtualPath": "Humanizer.wasm",
        "name": "Humanizer.peyw2wsyud.wasm",
        "hash": "sha256-z4dUnyEjSU/FeebESDw1RomxMHhaWS9Dm9oZXVWqaxw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 208464,
        "virtualPath": "ICSharpCode.Designer.Remote.wasm",
        "name": "ICSharpCode.Designer.Remote.1se1fm6qy3.wasm",
        "hash": "sha256-EWjmUBFDrbANQhUqESu+rF5bmWF4yryhqhelAWFPtYo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 16464,
        "virtualPath": "ICSharpCode.Designer.Server.wasm",
        "name": "ICSharpCode.Designer.Server.shs0pp1wzm.wasm",
        "hash": "sha256-QF2d0x0JuAF4F8uOSlMuSe4VhS53D9fOiY54f/YmnWg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 83536,
        "virtualPath": "ICSharpCode.LanguageServices.Contracts.wasm",
        "name": "ICSharpCode.LanguageServices.Contracts.qao0cx7axd.wasm",
        "hash": "sha256-AhvAj/s+z2gZDkiZUh/jz9kr/2Hsac46CvDdvhpZNik=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 356944,
        "virtualPath": "ICSharpCode.LanguageServices.Roslyn.wasm",
        "name": "ICSharpCode.LanguageServices.Roslyn.qpu18sznd1.wasm",
        "hash": "sha256-QsbfdIBFn2O3HYcnaUwXHa0FVS+pn6aR/BzfFIRdflM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 22608,
        "virtualPath": "ICSharpCode.Roslyn.Host.wasm",
        "name": "ICSharpCode.Roslyn.Host.p1pyzedbiy.wasm",
        "hash": "sha256-s8GmrvasnIGOANWwf5bVpk0MMa/SY4+iuu68UX4B4jc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 33360,
        "virtualPath": "LeXtudio.OpenDevelop.ResourceFiles.wasm",
        "name": "LeXtudio.OpenDevelop.ResourceFiles.qyb4uemhv2.wasm",
        "hash": "sha256-kos9HDjZAoofpnxiA5QsGANNXSSPaMZi1d3v7/SuXAA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 17488,
        "virtualPath": "MessagePack.Annotations.wasm",
        "name": "MessagePack.Annotations.b161jk5vkm.wasm",
        "hash": "sha256-z6e9ojzlfod0dX51ZgW/npF6C7nBRiugdsSyC7Op9g4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 374864,
        "virtualPath": "MessagePack.wasm",
        "name": "MessagePack.3c87vwf6bq.wasm",
        "hash": "sha256-85Tu4DvPVPdi9cnLsEuao+g+5oGXZptZbGwiRfJMK8E=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7025232,
        "virtualPath": "Microsoft.CodeAnalysis.CSharp.wasm",
        "name": "Microsoft.CodeAnalysis.CSharp.wba9ucbc2b.wasm",
        "hash": "sha256-jNp1Xq4gCZ413G+FVEidI4sKYfP+wW5PdJcZz0RZwuI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 2298960,
        "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.wasm",
        "name": "Microsoft.CodeAnalysis.CSharp.Features.9twxnth8nk.wasm",
        "hash": "sha256-o8CMjMbtSrzB+tfRG4namTcJ12Trs5vkYvRG7im6z6s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1026640,
        "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.wasm",
        "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.gx17zn10a3.wasm",
        "hash": "sha256-fCvAItKcC+Gg0GeBJWZjl6Z10oUDt33cgH+k608EHsQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 3055184,
        "virtualPath": "Microsoft.CodeAnalysis.wasm",
        "name": "Microsoft.CodeAnalysis.y833085kio.wasm",
        "hash": "sha256-zlyOrkU5z2SBfwI1Us1LzJ4Q82ERrCyWIUJ0G4DJgeU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 134736,
        "virtualPath": "Microsoft.CodeAnalysis.Elfie.wasm",
        "name": "Microsoft.CodeAnalysis.Elfie.7shyi4zb76.wasm",
        "hash": "sha256-eZ/UBs0tICv4sEfrt271zWY1LEoGV35G6j7boGhVnTs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5630032,
        "virtualPath": "Microsoft.CodeAnalysis.Features.wasm",
        "name": "Microsoft.CodeAnalysis.Features.epvj5v1bnx.wasm",
        "hash": "sha256-QvjezOx2jukzoJx3l3IHTS2Lc77k5in3uc7zHCD1P+c=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 125520,
        "virtualPath": "Microsoft.CodeAnalysis.Scripting.wasm",
        "name": "Microsoft.CodeAnalysis.Scripting.dvmgr9u18g.wasm",
        "hash": "sha256-ybYZzWELG2EjZMaA9AAWTKVFWdVijCS8lQfS7selZmg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4817488,
        "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.wasm",
        "name": "Microsoft.CodeAnalysis.VisualBasic.muoi6lu5t8.wasm",
        "hash": "sha256-TqhOmawvrX8uV3PTMfLPXpq1Tt+yzxjKtwmjryqA8kQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1129040,
        "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.wasm",
        "name": "Microsoft.CodeAnalysis.VisualBasic.Features.y2zvz1z2xu.wasm",
        "hash": "sha256-WhrHbDkK4oB4zBQn5cZRE/AG4yF0+8l046iO8cYrqR0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 794704,
        "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.wasm",
        "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.bbt1zq1htq.wasm",
        "hash": "sha256-Wbri7rhUELe5P6XCwl+5WMAoIrn+/5Ze4b9YTPkX2Yg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4281424,
        "virtualPath": "Microsoft.CodeAnalysis.Workspaces.wasm",
        "name": "Microsoft.CodeAnalysis.Workspaces.yuurbi43qt.wasm",
        "hash": "sha256-+kfSlPBIYKlHrnzqMAfakK2iVAPhi3Im9HB6q60waCk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 328784,
        "virtualPath": "Microsoft.DiaSymReader.wasm",
        "name": "Microsoft.DiaSymReader.p4the3ziu6.wasm",
        "hash": "sha256-uRfZlIAAVSwg3H1aXSlbWGfpdmpceVRKX26oAB6Nrjw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21584,
        "virtualPath": "Microsoft.NET.StringTools.wasm",
        "name": "Microsoft.NET.StringTools.d6nxnemti0.wasm",
        "hash": "sha256-lQJ1gpgsGB4KMHBGG1hV9EnJ0T4vsk17Kvh44SAOwQw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 425552,
        "virtualPath": "Microsoft.VisualStudio.Threading.wasm",
        "name": "Microsoft.VisualStudio.Threading.3ggso32a9e.wasm",
        "hash": "sha256-vRmXN53ctPO8pMIcqXmprJdzCkJWTRgiQ8epDWgiHnM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 26192,
        "virtualPath": "Microsoft.VisualStudio.Validation.wasm",
        "name": "Microsoft.VisualStudio.Validation.o1izpla2e4.wasm",
        "hash": "sha256-5Gx12Etufhq6GwyVOWmRayEPu+2o5EE7oskmqniWbe4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 632912,
        "virtualPath": "Nerdbank.MessagePack.wasm",
        "name": "Nerdbank.MessagePack.bl0kqch36a.wasm",
        "hash": "sha256-AebeP0CoX1XNFO+Vs7nhi6hemScvRHXUuZ0ylxbU5l4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 206416,
        "virtualPath": "Nerdbank.Streams.wasm",
        "name": "Nerdbank.Streams.44jto6nzc1.wasm",
        "hash": "sha256-BCYJd/za+8JifIcIBhAXhFCq70Jex1jBkrij1PeXAA8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 705104,
        "virtualPath": "Newtonsoft.Json.wasm",
        "name": "Newtonsoft.Json.k5dk9vmybc.wasm",
        "hash": "sha256-aBtGmFNbDjfb+uI55lrFXWgKRwTwwOhJ6gN3Z73yjKY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 316496,
        "virtualPath": "PolyType.wasm",
        "name": "PolyType.qey1flz9jz.wasm",
        "hash": "sha256-crdfVgFocpk9jFAoyGsmaPkipes1tPG8wozDa8kT8BY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 622160,
        "virtualPath": "StreamJsonRpc.wasm",
        "name": "StreamJsonRpc.l95ggeh4xf.wasm",
        "hash": "sha256-V2k/OHlW2z3BRS612GpPyUlhU0wW80RB6QTzccrBSBY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8784,
        "virtualPath": "System.Composition.AttributedModel.wasm",
        "name": "System.Composition.AttributedModel.cl6qja5aao.wasm",
        "hash": "sha256-4M73yAOwjeZhBStYTVUjPUvvKY1dxUYs2H7sikSUYzY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 37456,
        "virtualPath": "System.Composition.Convention.wasm",
        "name": "System.Composition.Convention.qmtvh3ou1b.wasm",
        "hash": "sha256-PrtDrKMiJVH8bc+pEfmk5cww3MSzhoMi0m2b5FtUO0A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 40016,
        "virtualPath": "System.Composition.Hosting.wasm",
        "name": "System.Composition.Hosting.8llht1qajm.wasm",
        "hash": "sha256-dHegEFrtIqW1MAKTI8aC2lDKBk7fZvEnfpAeIIzHvu8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 13904,
        "virtualPath": "System.Composition.Runtime.wasm",
        "name": "System.Composition.Runtime.8e8q9cbpow.wasm",
        "hash": "sha256-AAo1xQonR6azb8BynEZce6XrUVfCPFod5MzlDtDrxQ4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 49744,
        "virtualPath": "System.Composition.TypedParts.wasm",
        "name": "System.Composition.TypedParts.w49374xezq.wasm",
        "hash": "sha256-ANjjz+1+UyRzxofIXS6WeBTtBIa6UyFfGH2wYzz8c34=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 395856,
        "virtualPath": "System.Configuration.ConfigurationManager.wasm",
        "name": "System.Configuration.ConfigurationManager.8yv19igrnl.wasm",
        "hash": "sha256-AEnUQ0TD1zQswYOMvD0wFQYn3MukmyuVeGYZjs/YWNI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31312,
        "virtualPath": "System.Diagnostics.EventLog.wasm",
        "name": "System.Diagnostics.EventLog.jay3uifs3f.wasm",
        "hash": "sha256-pdmccxe1F2SCs2crUiSe7B2v965ccG3tc9YSpJ+NJEI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 26192,
        "virtualPath": "System.Security.Cryptography.ProtectedData.wasm",
        "name": "System.Security.Cryptography.ProtectedData.mart88zuoe.wasm",
        "hash": "sha256-kvgdEe1CnqbHHSpaaTbepS2gk3rCy394NyTdxoV4HnE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12368,
        "virtualPath": "CSharpWorker.wasm",
        "name": "CSharpWorker.yenmco2u34.wasm",
        "hash": "sha256-CqyvR2Va1zdR2GOlaELC+/ty94qCoJQrzD1T+AshqmE=",
        "cache": "force-cache"
      }
    ],
    "assembly": [],
    "satelliteResources": {
      "cs": [
        {
          "payloadSize": 443984,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.55ztg55066.wasm",
          "hash": "sha256-Keu9JfJJEdBbSgNf87nE8cuCbtlyDcAqh/lfhZLxAd4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 37456,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.78maconpke.wasm",
          "hash": "sha256-+dS6UYhWb7CnIyJJhsQ8AKmRIOVx1XfyP4p1cgE9sd0=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 11856,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.zorl2nd31i.wasm",
          "hash": "sha256-jfLAE789B8O1CQe+Tace4PmzwnLofFCJT3sYTIXbzcU=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 30800,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.ys34kbdoin.wasm",
          "hash": "sha256-QlwgJXHsJ3xCHe9KpaDp48l+Lw9cnKwy0XEtmC7Eb10=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 185936,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.z3uwbhah7g.wasm",
          "hash": "sha256-bw+GawyW6k5V+MzoGvhI8SFevXkN/FLF0IkMW7EmFdc=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7248,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.1qmwo9ewbr.wasm",
          "hash": "sha256-Cfd/0PrhLG1a7XFOPCrLi+lezPpUaau0kAnD1JR0wSo=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 292432,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.2agech7vmi.wasm",
          "hash": "sha256-FhaspQL9/GLJg/+C/PRpUiIx/kwofDrbNY9MOd9VkL8=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 88656,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.1w5466e2g6.wasm",
          "hash": "sha256-LwtMmIHtz3qiMqAnpzS9kpPhSVfEiL8ISpookMx8/yc=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 14416,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.bigqwpelb8.wasm",
          "hash": "sha256-ExpqwePCygot69INk++oWNcm7kzV2JOeOoBrdxvBHIo=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 30288,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.avy0qu7n1t.wasm",
          "hash": "sha256-hnJQEPDciqBmERbk4XRADXbcgtL4enl7KYyRYyfQq18=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7760,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.jkh70nklqo.wasm",
          "hash": "sha256-s5C8wsI4dKJSDD2JGEJv+hMaPK5MFkMoK2OMEoyqvaY=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.t3jj3kuo1c.wasm",
          "hash": "sha256-eXpqLHbEOAkoYGWGAD2uhPwpcK0SyH6hkc3bspEr8to=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 14928,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.qbaywq814c.wasm",
          "hash": "sha256-xvDrTcdJqlgzfESu4dIwukVIbXBuHoEz/S0Y6ZtOiOo=",
          "cache": "force-cache"
        }
      ],
      "de": [
        {
          "payloadSize": 476240,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.2n7hcuq4us.wasm",
          "hash": "sha256-ElsiC6BUCQbDkbhpOLYWAPt9C89i/laB+xW7q/ptGj8=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 38480,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.frdulrh3p1.wasm",
          "hash": "sha256-1Q2ZuqPwm4uG3lrumtCYsngaAo8Tjxz/sr/vimHI4YE=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 12368,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.u6nxobod0w.wasm",
          "hash": "sha256-ptcGjpy7ZPxjC+4YqTu+FBAjcElLSLvSJrhHA4ZDmz4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 32336,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.lze62l0cbc.wasm",
          "hash": "sha256-YUfdJWuuFctKetRIqjpU15yLVqPI7+D1b4da0+ElUto=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 196688,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.39nid3spc8.wasm",
          "hash": "sha256-N1/gxb0iMS1RiLdZ8X7AIcdf98DWui6Opzuex2Ftwp4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7760,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.kp68q2ptvj.wasm",
          "hash": "sha256-CLp5gI//lMvf3yaY6YR44JlAfhweDTajL6agHNh3CG4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 308304,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.v42vcyf04z.wasm",
          "hash": "sha256-j2CFS4SwiagGW3JI1XUEl8R0bExFk9MVu2HZMqRy3Og=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 92240,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.clk5wnbcyo.wasm",
          "hash": "sha256-gIO/B+Gb4HsiC7mCMBMVX4Ty/JGMuazSdoMSCPs2r7M=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 14416,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.c1m419hy1v.wasm",
          "hash": "sha256-cMIBjZaHk9ak4qjMGCwLrcf/nCsKO0B0mCnPB3ymjbI=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 31824,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.3yt7wbc9ck.wasm",
          "hash": "sha256-W79fyCLQyCISJ+RQSepv0u5LpZmyNCRYCI/xgUGJ3L4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 8272,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.ts44ihizon.wasm",
          "hash": "sha256-TQfL29HLNfMGsU8ZFeW8MFIxB2Dk3HaQBNMd3wenH4o=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.6hl7ls4wz1.wasm",
          "hash": "sha256-hjK7q4xWIuTezZg3E/yGckDtGF/T08nVX0JsTieMdDo=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 15952,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.h6xfq9jetd.wasm",
          "hash": "sha256-R9xzPIWCmYD2JL4yM5fyR/HbqIzvJZW9aTU87YklD34=",
          "cache": "force-cache"
        }
      ],
      "es": [
        {
          "payloadSize": 465488,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.qltrgpsvbd.wasm",
          "hash": "sha256-nmJWYTEYW9xt3T3d0hxLJwUYYD/rf2S06+c8hpbTPUY=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 38480,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.4ibqtpvb8d.wasm",
          "hash": "sha256-vK0fYRZjH9Z8pB4yW0GUtkDJu835uduBZij1cCb0NuU=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 11856,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.37oqnfar59.wasm",
          "hash": "sha256-/28AENUXTZxP0ZRi8ZBWbLxbINyhrmhDXjZKBU1Y7Zo=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 31824,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.n84jh10tim.wasm",
          "hash": "sha256-yc7Md3gVtteKYlnmqliLOZFn43ZJYXn3Eb79TnFd0gk=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 193616,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.jxxn6dkct4.wasm",
          "hash": "sha256-eZplZEeQsq795kHVX8yGmVQ0LsQAP8km6cHJY4cNCGE=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7248,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.pj4v03aop9.wasm",
          "hash": "sha256-xbSvjnwGcBZIl+IOKHDOKCEr4VrCnYDsWXhs+C03IVk=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 303184,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.w3c81yk51m.wasm",
          "hash": "sha256-tCf5p7yyUBKdlwACfPsp6g3LpEj04JcJlubAmt/Or2E=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 91216,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.ev7oh7mp19.wasm",
          "hash": "sha256-2gpUU6K2a0xDKG1rLIM327f3R40Jln30jRXNET5jfcQ=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 14416,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.jbbpuqqyfh.wasm",
          "hash": "sha256-j6sWgBnJzesaBVqM2aCVl/mWsolI/Rw8SFD7S2hKjhQ=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 31312,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.y7fi122qmr.wasm",
          "hash": "sha256-clkBEYVsxCzz3bLqHVR0F2QfJrt5mwVrLem9q6H4VQQ=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 8272,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.52epkgwdmg.wasm",
          "hash": "sha256-k9gBf6BFENiImLclIm4BzDjKKJ2jqE5T9b1lzSX1jY0=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.erv1y6lkld.wasm",
          "hash": "sha256-CuHaKcFXhbdJU5uZ/DKc5xAcSlOSkfySX2fw3+n2064=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 15440,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.04n055i5y3.wasm",
          "hash": "sha256-ANJlqDOoTvOttByocPcxgqMJwPkQA+D7iJHJWs3QwTo=",
          "cache": "force-cache"
        }
      ],
      "fr": [
        {
          "payloadSize": 479312,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.lfs1ak4dbl.wasm",
          "hash": "sha256-MeAKDBqLBK5SoNb3RVW7QMI+Hteb2SB5gA6PqkTs0Jc=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 38992,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.4y2t6ctxo4.wasm",
          "hash": "sha256-1MXuBMhLR/ywWIvhEo4NVmF1Jw/4yZtAmmkiWgkCjYA=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 12368,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.pgdcp7nefz.wasm",
          "hash": "sha256-1wtvBfY8pxnqviHIOvNQVSFxhA1v7vzaFMNfcCAdXpY=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 32336,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.g8j10lkewk.wasm",
          "hash": "sha256-oEt18vKU5NYY3C16RzLebegVTiw7aeAkvirbntTCne4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 200784,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.1j6bg381ol.wasm",
          "hash": "sha256-M07bBlUyfTXsVv/ifwFnMiC5kTKiLNsj4GxCgFoJIq8=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7760,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.ukh0etsn7j.wasm",
          "hash": "sha256-AsXTIWMXSsj7QJ+dwb9h7V+8Fafc90FqRXjXxVz69iY=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 310864,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.i7sx2ozhh0.wasm",
          "hash": "sha256-Dh9Nsd+vXy14vKLlxU1X8vgv0V9EM+8LNqZFi1M8fWI=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 92240,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.qk0svnrh4a.wasm",
          "hash": "sha256-6hzICqVAJUANgMXeJm8eFruKNtlmbq/i4T9Or24wJ6A=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 14416,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.6bga6jkprj.wasm",
          "hash": "sha256-EuND5P5a8/0/7hI1PvCVkNV9BfRN/b2MYOqZOJ/HRfo=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 32336,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.9rjfjoq4zl.wasm",
          "hash": "sha256-xQTZz6mpc/5UoRdJdfdhJAmj6jeTFuLNP0nmYfXrH3U=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 8272,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.clpiyjuo8d.wasm",
          "hash": "sha256-8D8bhqSdaeewKgLI3pcbKJIiI8+piJxNhBYTGFQw5jU=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.xyrk9zgtjk.wasm",
          "hash": "sha256-mR+beHJh8FNvhhOSbRSDa/eDUqQtmG8aOkpr7VpRdgE=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 15952,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.a2v1dx57s1.wasm",
          "hash": "sha256-grTsqNNNpLJGM1sf1T4nFY/w+mk0lQJ+yCHGgq/Dlbw=",
          "cache": "force-cache"
        }
      ],
      "it": [
        {
          "payloadSize": 471632,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.k7yru4jmr9.wasm",
          "hash": "sha256-8ANmG3ImkDd0NUZaneM0M91lutWYIq5lM2zNrzU/0Y4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 38480,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.ixaqgd839r.wasm",
          "hash": "sha256-KqJAfai5TSGrr01b/DX/uxhD0kxk9OTlAfRiW99xUlE=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 11856,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.iiv98zvj1b.wasm",
          "hash": "sha256-yiv3pmlw0YECv1XvguL/whTBYrJmzFma4wawPQbdYUo=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 32336,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.3vdbmx3ly8.wasm",
          "hash": "sha256-EXsaYrthbILQ5e8cgSyCvzl9BVi0rdkQKU/m2OP1pMY=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 195664,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.iv984iotm3.wasm",
          "hash": "sha256-/q8Uo+ODsyobLZQbc8g3kukZ9znrDNQxD2uQteRpvBA=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7760,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.j1i1qvwdgq.wasm",
          "hash": "sha256-aXi3eytsTxfUQTSr2qfoorM6Ujh+jzr+VBxWGtbjbjU=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 307792,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.g8sobamfhu.wasm",
          "hash": "sha256-8BeAmyDkMnhXwq1aScKOoHet0/gxwmBv0Km9hHe4Bo4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 90704,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.xnra5wuy18.wasm",
          "hash": "sha256-c1DqsxQxxmyzWpNFeXMt6Ctp4Hqp+5PNy/8qFSOmbec=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 14416,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.rmbaouhikw.wasm",
          "hash": "sha256-ncZ9QVR9a7fxYMiw6xbY5BY2Qo8OCAQzTistc5LnWpI=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 31824,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.1zkn2csske.wasm",
          "hash": "sha256-E4RL8U+B1TWyNYobGtdfGafqwmH1Ik3x8s9NC02hC/0=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 8272,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.rs6918h912.wasm",
          "hash": "sha256-q5s+e8GNwgUt161wx+FZMu+rQjq+loMWtQ7hI9TzPrQ=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.q85golkqu6.wasm",
          "hash": "sha256-djUImwSqfvrhkihOXcFa+/njGBDm0AGdDqRfH3xYzPM=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 15440,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.w9zvzbtmf5.wasm",
          "hash": "sha256-rNzxu4pZuWqYKcb9nDVjqXDGaRlu25I4wGkZW/301M8=",
          "cache": "force-cache"
        }
      ],
      "ja": [
        {
          "payloadSize": 521296,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.lu4elm0i7h.wasm",
          "hash": "sha256-Dd15NZrsfn1nCZgpeA6hB1U1sX9s5kM2nCUvWt1tFto=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 40528,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.qj9fbdmy4l.wasm",
          "hash": "sha256-6gKpxSRLrZOUHX5ti79NlLBH5dWpjumn8UnROlBHQpE=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 12880,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.0t71nu38yt.wasm",
          "hash": "sha256-PEN948/BVw2fBMyGG8QDlobObCkJjf5R56fLK8hxPRQ=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 34896,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.9ucyc012s6.wasm",
          "hash": "sha256-f270CNToKWrlLCtBuLS50hBD/VrTYALn9b6ERwZE9+4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 206928,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.iy7uepia07.wasm",
          "hash": "sha256-yvWPsCwtbvg7VNqtIkISsLBn2qzJ1gUoCW/NC8R1G74=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7760,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.9kgplyguo6.wasm",
          "hash": "sha256-52Ltq+xplvGYR/rZE/Wag9jNC1LJL4GWVq+aZTXwXf8=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 344144,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.jn67emn3mn.wasm",
          "hash": "sha256-bzM93I3ahj5TkzuGyQ8AYdty9lz23TkYQdj+o080gos=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 95312,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.u6yrh04l52.wasm",
          "hash": "sha256-1hYsnxq08vUCNuvLeHbeEXeUxb2Mm3+kql2tLiMobFE=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 14416,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.awuc6ra77k.wasm",
          "hash": "sha256-lmYc4DfpU6D/4nkPC1jU+mdak4f+6hxzbO9EoN6v2oc=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 34384,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.601g1exnrw.wasm",
          "hash": "sha256-FtINNTwe1sdyCGue58kg+z7YhR9jNLx7kVyh9HasQT8=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 8272,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.izkft5vhrb.wasm",
          "hash": "sha256-AkdcUFJcqIO94p+IhxdU0zfYoQ804LzRJ9QqSEr3ahQ=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.9nkbon17kx.wasm",
          "hash": "sha256-ReHOiNwgA2d9tr189IEWo2kXOxb085AMo06IpwOWdUM=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 17488,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.8l0cerz4kf.wasm",
          "hash": "sha256-BCgpBnRw+5iBLSkfHb5Ohk/9UhcZD0BFdwNpuqdpfxc=",
          "cache": "force-cache"
        }
      ],
      "ko": [
        {
          "payloadSize": 476752,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.kw5wmvql62.wasm",
          "hash": "sha256-HIjKLUIaV7+CAg0InbI4CInfFiJd1LM1x/31KknMGJA=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 37456,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.9cwz18n0ls.wasm",
          "hash": "sha256-h0BYB9Jlb4is99fDO4uAygNYQ6i59tiKazIDXzuln78=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 11856,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.owvxyw5ytx.wasm",
          "hash": "sha256-yNFE4NHAYgZsztddRmcZm9TxDNAbfvlkUZVXLTSdeYk=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 32336,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.hxep9qmlx7.wasm",
          "hash": "sha256-1QiB2sIP8L04JGaClErKO8rwdQdfhC6IG9/+KDd+EI4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 191568,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.5xqm8ffoqt.wasm",
          "hash": "sha256-NzotaCD1dpX8v4Af0Ngo6zmlVSwQ9hF3r5zC43T9/Oo=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7760,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.0ez61ov2eq.wasm",
          "hash": "sha256-qGmD0mzdIBgniLbTEpI+HKc3ACiCNIfE4ARpydUjIK0=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 313424,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.q5fbqzkcib.wasm",
          "hash": "sha256-fifdAfufebkzU4zE7Yv8l7LOGoEou2L28ol5j9qObGA=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 90192,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.39hxft3f85.wasm",
          "hash": "sha256-l8h7X6VwYuBcPU4ZzuNpdMpJUpZHf822q0ynkN7bIXc=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 14416,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.kl12akyn58.wasm",
          "hash": "sha256-mG6zvwl74mIYwWzY/L9aS/82bPb8/fh65DM7OKMLGlY=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 31824,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.l7k512cflt.wasm",
          "hash": "sha256-kV7WiZ7IPJYhpsKfgReJz6YX3WoiRCcQ3nn7m8krEBQ=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7760,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.1zw2ydrqdy.wasm",
          "hash": "sha256-kwa+ulDtX1yYXpVptR9vma/oFUN3sAd6xtD1B/+vcZ4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.rnummz99mp.wasm",
          "hash": "sha256-SakVGlL+TZ6566Dyz8YVP4ps2aAMKc1CLzs6DyQFKJU=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 15952,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.gpf9i1x1ck.wasm",
          "hash": "sha256-xP2Zd/nMJ6sGKbgASeKHFywMxnM2MarioQpjTuql/S8=",
          "cache": "force-cache"
        }
      ],
      "pl": [
        {
          "payloadSize": 478288,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.ljd6e6d6vj.wasm",
          "hash": "sha256-73/gizLmGU/l2bWbxACbSDD1O/rub1fPJrh/pXhOeWA=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 38480,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.9t3hvrdhxe.wasm",
          "hash": "sha256-jQj1E47ACaRbD58V8VuiSs5xyZ7OSst6paGkjBLhlfs=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 11856,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.qqilcweyed.wasm",
          "hash": "sha256-3kGfaeXGA+nV2J89rE4hZsaoOUr03uYL8JsYwxUl9Zs=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 32336,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.wxmwafus6z.wasm",
          "hash": "sha256-JALMMTbV9D9/Q3dcUXCCD8T6/JkphO6qrhN3C6d2oRY=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 193104,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.og1xv81w9u.wasm",
          "hash": "sha256-qDQv7HLH/nRxEd6Srjt7rI10ufuxzN55muY8Ccm6Kjg=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7760,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.rhq3g9cwdl.wasm",
          "hash": "sha256-IcNFE2lUwuWNdusZan5I3uVYBRg3VOtk9LFZuoGS5Ik=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 318032,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.i9dqu98nbx.wasm",
          "hash": "sha256-Wlgd+1HIb4C1fj48eiWLJh+0AgzN1K7K8M+0WBiZLHQ=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 90192,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.rs53agrx2i.wasm",
          "hash": "sha256-G7oTgGNOlQYradVtuMzcQa4fZvUSXW1cxF74ybM+Qf4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 14416,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.47n775mfmb.wasm",
          "hash": "sha256-MCwBkr4gqEQnvnu4llsnF1b+y4DfiPl5G3QMOejrJQw=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 31824,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.fe8hqrriz2.wasm",
          "hash": "sha256-OeW3D2gD6MyBXGro8xmjng2r4qwnC+br9rcIJ/A8jPs=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 8272,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.bfuvwh8nb5.wasm",
          "hash": "sha256-x+9uNXchnqEK/od4BqigVzponCuRU6JizKHRRqoP4+k=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.4olfoxtc30.wasm",
          "hash": "sha256-dCc0K74YjpdalPWWE2IqeFvdO6hYsN3W/sut1YCtCzQ=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 15440,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.qxw1bhqcbx.wasm",
          "hash": "sha256-/stxBwLbxlg08Mfc88kSlTV2U8XZgYyV6D6CPVR8wKc=",
          "cache": "force-cache"
        }
      ],
      "pt-BR": [
        {
          "payloadSize": 456784,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.jbj41d7501.wasm",
          "hash": "sha256-z9+LRxxpBAhfEI44c22djg1b9V3BEtnxO+qA9p6v3Do=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 37968,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.pjnwa6lmbe.wasm",
          "hash": "sha256-y84P6b8JyP7DKOnmtKP07aiyv4oBiL9QEJJEGP5J3kQ=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 11856,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.xckyr5zr00.wasm",
          "hash": "sha256-b0Uu9JQP52SQVgMzKZCzFFlgq/LYWxlVOs+ENTk6QUA=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 31312,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.7hbyh7n94u.wasm",
          "hash": "sha256-m0v9UEakMX8kXsyLwmEnu3BCkO6EzSDrewwo34rjMFA=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 191568,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.s39tk68v5y.wasm",
          "hash": "sha256-qIAbEzfoAAzl0eXLpg7PhS7cm8IzuScBmbnq4pc9c80=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7248,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.obobjw095h.wasm",
          "hash": "sha256-5AKNPqMZfhISeCjJ7fzQ2p7VGQ9oB67E8m3kRznx8bA=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 297552,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.zwry0txpp5.wasm",
          "hash": "sha256-LVqgQ/WGFJ7iVIiZ3tAUKt7mYkHSo5EEBhffnI1DKTA=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 90704,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.cjbgstpx18.wasm",
          "hash": "sha256-mGGCcA0ngWzi5fv7L6nz75AWOfm8GDhlH8ld1fbF1C0=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 14416,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.0wvocitmfq.wasm",
          "hash": "sha256-cBvqC0OKGk5y2WWamys01uUTYkhVRgRNfypvvw5dcWw=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 31312,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.iw82cesl9x.wasm",
          "hash": "sha256-kh3YDnlrlwQ3FtWiMk/M3yYkHGwGz2BsTAKq83RPhW4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7760,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.j8mv4p8vb4.wasm",
          "hash": "sha256-U0rUA1UrUgFs1bz3rxgfgvIqUZS+DoehgQrlZ/8+Ve0=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.1f938lxsb8.wasm",
          "hash": "sha256-kyHmakKZGhC0qAdEn+wlR4V4IZb05P2GogQ08c2bf24=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 15440,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.2mzai4e48v.wasm",
          "hash": "sha256-ypRvnp4xlcxKMKInJQqFUt2R+CWFT5L1BpXDY2QccKI=",
          "cache": "force-cache"
        }
      ],
      "ru": [
        {
          "payloadSize": 631376,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.ezznxkfxxp.wasm",
          "hash": "sha256-Finv77DI/kKCP9jR6vFrECIpnWqCVXKwThxviTtY55c=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 46672,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.aqn6d3lesl.wasm",
          "hash": "sha256-oqY1nMiTJE9z7uUOZtCJBArTFU+wd4WsMuAixC+GCLA=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 13904,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.7vn8ugwxgo.wasm",
          "hash": "sha256-LXdGliSjrAjdxlWufrr5rNLg/Tc7bAKcoptgbaEKMjs=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 41040,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.w7ddjnjosw.wasm",
          "hash": "sha256-1JyaijHdn+qh3xvFxfVXpN4eYLMr8ugl4Y4BxqgLiUA=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 257616,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.i3nroy06d2.wasm",
          "hash": "sha256-rg1/HDq11hk4Bk90Jk4aLSgdtJi7oa7jFFDh3+MqHNk=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 8784,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.iw6tpuqiec.wasm",
          "hash": "sha256-ziZV1ct/uEivQRraGlp3xokim+kuTlu0XdVSS8z76w0=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 401488,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.2rzd4xxdbc.wasm",
          "hash": "sha256-whEbkZOe6v+U/BdfCIFcvaiX/eVGMPyEmB7MyIEtXMQ=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 109648,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.9svjuc5cfm.wasm",
          "hash": "sha256-qQVsokoQzzEXaq52z0GWRkFdM59Kxj+Id7QfXPcaWrU=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 16464,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.nao9bwh5ku.wasm",
          "hash": "sha256-P55IfWT2SqJYs8sQ8yRgJU4WJ/4NX30wFe592MyYaw4=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 36944,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.y03cj0xxm1.wasm",
          "hash": "sha256-riJffyqsnUyP0Pe0sfb/IZItqInBpW55atcsNy8jQPs=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 9296,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.ejb2gt2pst.wasm",
          "hash": "sha256-6qpiRbp/Qrc2z3OrP+wc7cqv2qQOS1JfON50gMJN6Ls=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 5200,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.j4bf1mm7aw.wasm",
          "hash": "sha256-E78XJn8tux8bQRg7ScBEg2kYI7c0vMPal/5GHQVFWqI=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 19024,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.f1gionz7lx.wasm",
          "hash": "sha256-TRpLBdfSsUjd8cxH+XIn77/o/gG48aMONdTYAW0vbzs=",
          "cache": "force-cache"
        }
      ],
      "tr": [
        {
          "payloadSize": 452688,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.kl518e3kpl.wasm",
          "hash": "sha256-aP2l7/BAKHeh/pYHFQ5gx5FXEs4awjBY+Q3/VJyGNIw=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 37456,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.o21zs13d3n.wasm",
          "hash": "sha256-MKAGPxjIm7RDopWwp1KkUNvHkzIgvvgg5eoHu1Au1CM=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 11856,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.m9ddhnvvlr.wasm",
          "hash": "sha256-ll4wKC3M30CttMp4DIu/bqqVBU8rKhUB9MPZNPSOawo=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 30800,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.wz8qjfddka.wasm",
          "hash": "sha256-9LANOFSPi2XGL+zg2vtN+iv8kFzER8ylOROiADjNgFw=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 187472,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.2cq7n87npc.wasm",
          "hash": "sha256-EkiSoarQdrYis8qd9d5xS2vYAx8sz3Plf9pWtnyJlnQ=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7248,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.5nv9k8gnnp.wasm",
          "hash": "sha256-cXwAC3JKecREYPlv2BSp/JzYRWYGkBdh0Z1kfo7+g68=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 293968,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.plla9gfcf4.wasm",
          "hash": "sha256-I5srcKkbMPCANViLyiPo0VAV4Wd/tNlL3bNGqdRffGc=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 90192,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.g6ois3j6t3.wasm",
          "hash": "sha256-GH1YCAyL9f/iau0MaNArXeT4KidyiQzGBzOIOfaY6LE=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 14416,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.kr7kjvmvn0.wasm",
          "hash": "sha256-UFO7xTQ2Uc1WH1zzgOzPEE0DMxXN3pN+WhRbUVQSQ8M=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 30800,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.lcug2njhr6.wasm",
          "hash": "sha256-W5TIBCQYXA7ZtcDQFOFWwny8Gdu02vhrBqZrYW3ay58=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7760,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.hh92f6dwvh.wasm",
          "hash": "sha256-e0zfEW3shwn6r94Y2pqPly/EkhRKgXqa3qW/b4BdqTI=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.71xqa8gcek.wasm",
          "hash": "sha256-u5Oi3ys17fdYDDohFGQTJkqksC7O4xRfHTBn+yy+Iho=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 14928,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.4j0qs1xzct.wasm",
          "hash": "sha256-0GrhjY9sTpS+w8QHyCod/lmkTRlUMj77TJWgeE7g4S8=",
          "cache": "force-cache"
        }
      ],
      "zh-Hans": [
        {
          "payloadSize": 401488,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.bi1zn68n6x.wasm",
          "hash": "sha256-Y4GAt4yF17NEO3jzQAs0dyEJ5nXk28KW1v7n0Nj2E20=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 35408,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.1y0gq034f4.wasm",
          "hash": "sha256-Nw0VXh4ps4qVlRB1OmS1R6agPW+S0X/V1e1NyF0yVts=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 11344,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.9xn27w68pd.wasm",
          "hash": "sha256-nSwTQWuSmtUE+zkVwKg/bptCJOiGP07sZl5ifoscMm0=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 28240,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.c9rq71pi0k.wasm",
          "hash": "sha256-gCdKMBFoe9AMj3EkZ/e7rQMOsnZdjufZOhfruRuXAUs=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 166480,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.p4atrvpq4y.wasm",
          "hash": "sha256-d0CmmG7UkbbmUNgR2cRKZsVzQ9h8LF/G+bqdPgmXH+s=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7248,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.xbgoo8xhyg.wasm",
          "hash": "sha256-Uw9toC1Ki1HY5pI/GQBchqGIv48jNDNYwXX44/yut5k=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 267856,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.wc243xr4nh.wasm",
          "hash": "sha256-EGRWflVzp3OSy96GqQu2t3neMnIc5e8jMWLmshbVzv8=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 83536,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.2voji6toov.wasm",
          "hash": "sha256-YgE27Fnoi0WGxFjJNVxfRRQ2H4x4O9ljzzRwS9mutnM=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 13904,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.uqtg962nac.wasm",
          "hash": "sha256-aqT9pPdCCtaIYnVidXLDO+kkESW8fqJpBaRQpP7CZtg=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 28752,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.4tugwa638y.wasm",
          "hash": "sha256-CFhQ/BwgH73MJOONn+LS/h4LfbCzOKtQLaXBRswbTqw=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 6224,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.tmbgvhmww1.wasm",
          "hash": "sha256-G55doLaYc1a7/MyiZCggJh2UewVT+zjyQ7UA9rVdC1Q=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.xpww0fag3c.wasm",
          "hash": "sha256-pam0JtUBw50fAXVqa+mVoe9KVZKoi/VZSN3eDw5svyk=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 13904,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.361ckm54h0.wasm",
          "hash": "sha256-64w4Uugz9JhW3qZ5pD2b2hic/vOxDG8eO7ZE3sDbnp0=",
          "cache": "force-cache"
        }
      ],
      "zh-Hant": [
        {
          "payloadSize": 400976,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.resources.oiv90e6y7z.wasm",
          "hash": "sha256-0N/dyFgs3WJWZabvRCSocIq/AarpakC8YSkzYsmN5qc=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 35408,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Features.resources.izt0af9gyv.wasm",
          "hash": "sha256-zg2anAej9lEJtTsQC/G9Z6kO9Mua2q1ZR19MOhyQYew=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 11344,
          "virtualPath": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.CSharp.Workspaces.resources.o15fuy6dl1.wasm",
          "hash": "sha256-tPLdtB7qeI/05ijr5t9FeiY9kcEvzwZ1Sw/h97seSYw=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 28240,
          "virtualPath": "Microsoft.CodeAnalysis.resources.wasm",
          "name": "Microsoft.CodeAnalysis.resources.gva385kdfh.wasm",
          "hash": "sha256-zBX+ydytiIQ39+sGpzVVHt14hbEyEeVSTPCqyyi8fVM=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 168016,
          "virtualPath": "Microsoft.CodeAnalysis.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Features.resources.upq0vxtaym.wasm",
          "hash": "sha256-Qnonza6bheo/b2YnQvEC1YTe8cjP5U7LXZ3FasjJNNU=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7248,
          "virtualPath": "Microsoft.CodeAnalysis.Scripting.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Scripting.resources.3rc7s1pmv2.wasm",
          "hash": "sha256-sXOpYgmttyOhL7k0L5QnDbWkkIZSF8Y8mVwQD98d72I=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 266832,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.resources.kri1n6k9vc.wasm",
          "hash": "sha256-wBv1yIbtD06kXGA5w1tqXH8ZDhULQnufLqFRnVaP6/I=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 84048,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Features.resources.k18qzyyq5h.wasm",
          "hash": "sha256-OBapcCJn+ZEtJhx5WBynLvJd1mUcm6DbZQU8zBKBTLc=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 13904,
          "virtualPath": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.VisualBasic.Workspaces.resources.fiwttft5em.wasm",
          "hash": "sha256-Kc1Bdxdrhsn/I9B0SvhqxoA8z4ul/dnd9boFr6mgqKE=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 28752,
          "virtualPath": "Microsoft.CodeAnalysis.Workspaces.resources.wasm",
          "name": "Microsoft.CodeAnalysis.Workspaces.resources.rfaa9r6dga.wasm",
          "hash": "sha256-qRc3UQCIRt/5xpWuJbeaYYzajs3L/H7RhXF6k5wbCJI=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 7248,
          "virtualPath": "Microsoft.VisualStudio.Threading.resources.wasm",
          "name": "Microsoft.VisualStudio.Threading.resources.2mxkzaflic.wasm",
          "hash": "sha256-KoLZjJb4OEVaFt2ZdAjwfPGUtNL4oHxvjDsYnBM/0BI=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.VisualStudio.Validation.resources.wasm",
          "name": "Microsoft.VisualStudio.Validation.resources.tp7t48o9t9.wasm",
          "hash": "sha256-UTBLh//5jZwmZYNn8+AhhUFKkHzpjk4bEb5+DUsOO9I=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 13904,
          "virtualPath": "StreamJsonRpc.resources.wasm",
          "name": "StreamJsonRpc.resources.fj2svddaka.wasm",
          "hash": "sha256-2x6XDlYlJk88U0pg5q6xI4FBvcvHwdl7gsex0U/oX7Y=",
          "cache": "force-cache"
        }
      ]
    }
  },
  "debugLevel": 0,
  "globalizationMode": "invariant",
  "runtimeConfig": {
    "runtimeOptions": {
      "configProperties": {
        "Microsoft.Extensions.DependencyInjection.VerifyOpenGenericServiceTrimmability": true,
        "System.ComponentModel.DefaultValueAttribute.IsSupported": false,
        "System.ComponentModel.Design.IDesignerHost.IsSupported": false,
        "System.ComponentModel.TypeConverter.EnableUnsafeBinaryFormatterInDesigntimeLicenseContextSerialization": false,
        "System.ComponentModel.TypeDescriptor.IsComObjectDescriptorSupported": false,
        "System.Data.DataSet.XmlSerializationIsSupported": false,
        "System.Diagnostics.Debugger.IsSupported": false,
        "System.Diagnostics.Metrics.Meter.IsSupported": false,
        "System.Diagnostics.Tracing.EventSource.IsSupported": false,
        "System.Globalization.Invariant": true,
        "System.TimeZoneInfo.Invariant": false,
        "System.Globalization.PredefinedCulturesOnly": false,
        "System.Linq.Enumerable.IsSizeOptimized": true,
        "System.Net.Http.EnableActivityPropagation": false,
        "System.Net.Http.WasmEnableStreamingResponse": true,
        "System.Net.SocketsHttpHandler.Http3Support": false,
        "System.Reflection.Metadata.MetadataUpdater.IsSupported": false,
        "System.Resources.ResourceManager.AllowCustomResourceTypes": false,
        "System.Resources.UseSystemResourceKeys": true,
        "System.Runtime.CompilerServices.RuntimeFeature.IsDynamicCodeSupported": true,
        "System.Runtime.InteropServices.BuiltInComInterop.IsSupported": false,
        "System.Runtime.InteropServices.EnableConsumingManagedCodeFromNativeHosting": false,
        "System.Runtime.InteropServices.EnableCppCLIHostActivation": false,
        "System.Runtime.InteropServices.Marshalling.EnableGeneratedComInterfaceComImportInterop": false,
        "System.Runtime.Serialization.EnableUnsafeBinaryFormatterSerialization": false,
        "System.StartupHookProvider.IsSupported": false,
        "System.Text.Encoding.EnableUnsafeUTF7Encoding": false,
        "System.Text.Json.JsonSerializer.IsReflectionEnabledByDefault": true,
        "System.Threading.Thread.EnableAutoreleasePool": false,
        "System.Diagnostics.StackTrace.IsLineNumberSupported": false,
        "System.Runtime.CompilerServices.RuntimeFeature.IsMultithreadingSupported": false
      }
    }
  }
}/*json-end*/);export{po as default,mo as dotnet,go as exit};
