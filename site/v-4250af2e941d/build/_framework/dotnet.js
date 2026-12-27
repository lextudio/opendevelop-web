//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.

const e=()=>(async()=>{try{return new WebAssembly.Module(Uint8Array.from(atob("AGFzbQEAAAABBAFgAAADAgEAChABDgACaR9AAQMAAAsACxoL"),e=>e.codePointAt(0))),!0}catch(e){return!1}})(),o=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11])),t=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),n=Symbol.for("wasm promise_control");function r(e,o){let t=null;const r=new Promise(function(n,r){t={isDone:!1,promise:null,resolve:o=>{t.isDone||(t.isDone=!0,n(o),e&&e())},reject:e=>{t.isDone||(t.isDone=!0,r(e),o&&o())}}});t.promise=r;const i=r;return i[n]=t,{promise:i,promise_control:t}}function i(e){return e[n]}function s(e){e&&function(e){return void 0!==e[n]}(e)||Ve(!1,"Promise is not controllable")}const a="__mono_message__",l=["debug","log","trace","warn","info","error"],c="MONO_WASM: ";let d,u,f,m;function g(e){m=e}function p(e){if(Ue.diagnosticTracing){const o="function"==typeof e?e():e;console.debug(c+o)}}function h(e,...o){console.info(c+e,...o)}function b(e,...o){console.info(e,...o)}function w(e,...o){console.warn(c+e,...o)}function y(e,...o){if(o&&o.length>0&&o[0]&&"object"==typeof o[0]){if(o[0].silent)return;if(o[0].toString)return void console.error(c+e,o[0].toString())}console.error(c+e,...o)}let v,_,A="",T=(new Date).valueOf();function x(e,o,t){return function(...n){try{let r=n[0];if(void 0===r)r="undefined";else if(null===r)r="null";else if("function"==typeof r)r=r.toString();else if("string"!=typeof r)try{r=JSON.stringify(r)}catch(e){r=r.toString()}if("string"==typeof r){if(Pe&&-1!==r.indexOf("keeping the worker alive for asynchronous operation"))return;if(0===r.indexOf("MONO_WASM: ")||0===r.indexOf("[MONO]")){const e=new Date;T!==e.valueOf()&&(A=e.toISOString().substring(11,23),T=e.valueOf()),r=`[${m} ${A}] ${r}`}}o(t?JSON.stringify({method:e,payload:r,arguments:n.slice(1)}):[e+r,...n.slice(1)])}catch(e){f.error(`proxyConsole failed: ${e}`)}}}function E(e,o,t){u=o,m=e,f={...o};const n=`${t}/console`.replace("https://","wss://").replace("http://","ws://");d=new WebSocket(n),d.addEventListener("error",S),d.addEventListener("close",D),function(){for(const e of l)u[e]=x(`console.${e}`,j,!0)}()}function R(e){let o=30;const t=()=>{d?0==d.bufferedAmount||0==o?(e&&b(e),function(){for(const e of l)u[e]=x(`console.${e}`,f.log,!1)}(),d.removeEventListener("error",S),d.removeEventListener("close",D),d.close(1e3,e),d=void 0):(o--,globalThis.setTimeout(t,100)):e&&f&&f.log(e)};t()}function j(e){d&&d.readyState===WebSocket.OPEN?d.send(e):f.log(e)}function S(e){f.error(`[${m}] proxy console websocket error: ${e}`,e)}function D(e){f.debug(`[${m}] proxy console websocket closed: ${e}`,e)}function M(){Ue.preferredIcuAsset=P(Ue.config);let e="invariant"==Ue.config.globalizationMode;if(!e)if(Ue.preferredIcuAsset)Ue.diagnosticTracing&&p("ICU data archive(s) available, disabling invariant mode");else{if("custom"===Ue.config.globalizationMode||"all"===Ue.config.globalizationMode||"sharded"===Ue.config.globalizationMode){const e="invariant globalization mode is inactive and no ICU data archives are available";throw y(`ERROR: ${e}`),new Error(e)}Ue.diagnosticTracing&&p("ICU data archive(s) not available, using invariant globalization mode"),e=!0,Ue.preferredIcuAsset=null}const o="DOTNET_SYSTEM_GLOBALIZATION_INVARIANT",t=Ue.config.environmentVariables;if(void 0===t[o]&&e&&(t[o]="1"),void 0===t.TZ)try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone||null;e&&(t.TZ=e)}catch(e){h("failed to detect timezone, will fallback to UTC")}}function P(e){var o;if((null===(o=e.resources)||void 0===o?void 0:o.icu)&&"invariant"!=e.globalizationMode){const o=e.applicationCulture||(Ce?globalThis.navigator&&globalThis.navigator.languages&&globalThis.navigator.languages[0]:Intl.DateTimeFormat().resolvedOptions().locale);e.applicationCulture||(e.applicationCulture=o);const t=e.resources.icu;let n=null;if("custom"===e.globalizationMode){if(t.length>=1)return t[0].name}else o&&"all"!==e.globalizationMode?"sharded"===e.globalizationMode&&(n=function(e){const o=e.split("-")[0];return"en"===o||["fr","fr-FR","it","it-IT","de","de-DE","es","es-ES"].includes(e)?"icudt_EFIGS.dat":["zh","ko","ja"].includes(o)?"icudt_CJK.dat":"icudt_no_CJK.dat"}(o)):n="icudt.dat";if(n)for(let e=0;e<t.length;e++){const o=t[e];if(o.virtualPath===n)return o.name}}return e.globalizationMode="invariant",null}const C=class{constructor(e){this.url=e}toString(){return this.url}};async function O(e){if(Oe&&"function"!=typeof globalThis.atob){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";globalThis.atob=o=>{const t=String(o).replace(/=+$/,"");let n="";for(let o=0,r=0,i=0;i<t.length;i++){const s=e.indexOf(t.charAt(i));-1!==s&&(r=o%4?64*r+s:s,o++%4&&(n+=String.fromCharCode(255&r>>(-2*o&6))))}return n}}if(Se){const e=await import(/*! webpackIgnore: true */"process"),o=14;if(e.versions.node.split(".")[0]<o)throw new Error(`NodeJS at '${e.execPath}' has too low version '${e.versions.node}', please use at least ${o}.`)}const o=/*! webpackIgnore: true */import.meta.url,t=o.indexOf("?");var n;if(t>0&&(Ue.modulesUniqueQuery=o.substring(t)),Ue.scriptUrl=o.replace(/\\/g,"/").replace(/[?#].*/,""),Ue.scriptDirectory=(n=Ue.scriptUrl).slice(0,n.lastIndexOf("/"))+"/",Ue.locateFile=e=>"URL"in globalThis&&globalThis.URL!==C?new URL(e,Ue.scriptDirectory).toString():N(e)?e:Ue.scriptDirectory+e,Ue.fetch_like=k,Ue.out=console.log,Ue.err=console.error,Ue.onDownloadResourceProgress=e.onDownloadResourceProgress,Ce&&globalThis.navigator){const e=globalThis.navigator,o=e.userAgentData&&e.userAgentData.brands;o&&o.length>0?Ue.isChromium=o.some(e=>"Google Chrome"===e.brand||"Microsoft Edge"===e.brand||"Chromium"===e.brand):e.userAgent&&(Ue.isChromium=e.userAgent.includes("Chrome"),Ue.isFirefox=e.userAgent.includes("Firefox"))}void 0===globalThis.URL&&(globalThis.URL=C)}async function k(e,o){try{const t="function"==typeof globalThis.fetch;if(Se){const n=e.startsWith("file://");if(!n&&t)return globalThis.fetch(e,o||{credentials:"same-origin"});v||(_=await import(/*! webpackIgnore: true */"url"),v=await import(/*! webpackIgnore: true */"fs")),n&&(e=_.fileURLToPath(e));const r=await v.promises.readFile(e);return{ok:!0,headers:{length:0,get:()=>null},url:e,arrayBuffer:()=>r,json:()=>JSON.parse(r),text:()=>{throw new Error("NotImplementedException")}}}if(t)return globalThis.fetch(e,o||{credentials:"same-origin"});if("function"==typeof read)return{ok:!0,url:e,headers:{length:0,get:()=>null},arrayBuffer:()=>new Uint8Array(read(e,"binary")),json:()=>JSON.parse(read(e,"utf8")),text:()=>read(e,"utf8")}}catch(o){return{ok:!1,url:e,status:500,headers:{length:0,get:()=>null},statusText:"ERR28: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o},text:()=>{throw o}}}throw new Error("No fetch implementation available")}const I=/^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,U=/[a-zA-Z]:[\\/]/;function N(e){return Se||Oe?e.startsWith("/")||e.startsWith("\\")||-1!==e.indexOf("///")||U.test(e):I.test(e)}let L,$=0;const z=[],W=[],F=new Map,B={"js-module-runtime":!0,"js-module-dotnet":!0,"js-module-native":!0,"js-module-diagnostics":!0},V={...B,"js-module-library-initializer":!0},J={...B,dotnetwasm:!0,heap:!0,manifest:!0},q={...V,manifest:!0},H={...V,dotnetwasm:!0},Q={dotnetwasm:!0,symbols:!0},Z={...V,dotnetwasm:!0,symbols:!0},G={symbols:!0};function K(e){return!("icu"==e.behavior&&e.name!=Ue.preferredIcuAsset)}function X(e,o,t){null!=o||(o=[]),Ve(1==o.length,`Expect to have one ${t} asset in resources`);const n=o[0];return n.behavior=t,Y(n),e.push(n),n}function Y(e){J[e.behavior]&&F.set(e.behavior,e)}function ee(e){Ve(J[e],`Unknown single asset behavior ${e}`);const o=F.get(e);if(o&&!o.resolvedUrl)if(o.resolvedUrl=Ue.locateFile(o.name),B[o.behavior]){const e=pe(o);e?("string"!=typeof e&&Ve(!1,"loadBootResource response for 'dotnetjs' type should be a URL string"),o.resolvedUrl=e):o.resolvedUrl=de(o.resolvedUrl,o.behavior)}else if("dotnetwasm"!==o.behavior)throw new Error(`Unknown single asset behavior ${e}`);return o}function oe(e){const o=ee(e);return Ve(o,`Single asset for ${e} not found`),o}let te=!1;async function ne(){if(!te){te=!0,Ue.diagnosticTracing&&p("mono_download_assets");try{const e=[],o=[],t=(e,o)=>{!Z[e.behavior]&&K(e)&&Ue.expected_instantiated_assets_count++,!H[e.behavior]&&K(e)&&(Ue.expected_downloaded_assets_count++,o.push(ae(e)))};for(const o of z)t(o,e);for(const e of W)t(e,o);Ue.allDownloadsQueued.promise_control.resolve(),Promise.all([...e,...o]).then(()=>{Ue.allDownloadsFinished.promise_control.resolve()}).catch(e=>{throw Ue.err("Error in mono_download_assets: "+e),eo(1,e),e}),await Ue.runtimeModuleLoaded.promise;const n=async e=>{const o=await e;if(Q[o.behavior])return"symbols"===o.behavior&&(await Ie.instantiate_symbols_asset(o),he(o)),void++Ue.actual_downloaded_assets_count;if(o.buffer){if(!Z[o.behavior]){o.buffer&&"object"==typeof o.buffer||Ve(!1,"asset buffer must be array-like or buffer-like or promise of these"),"string"!=typeof o.resolvedUrl&&Ve(!1,"resolvedUrl must be string");const e=o.resolvedUrl,t=await o.buffer,n=new Uint8Array(t);he(o),await Ie.beforeOnRuntimeInitialized.promise,await Ie.afterInstantiateWasm.promise,Ie.instantiate_asset(o,e,n)}}else o.isOptional||Ve(!1,"Expected asset to have the downloaded buffer"),!H[o.behavior]&&K(o)&&Ue.expected_downloaded_assets_count--,!Z[o.behavior]&&K(o)&&Ue.expected_instantiated_assets_count--},r=[],i=[];for(const o of e)r.push(n(o));for(const e of o)i.push(n(e));Promise.all(r).then(()=>{Pe||Ie.coreAssetsInMemory.promise_control.resolve()}).catch(e=>{throw Ue.err("Error in mono_download_assets: "+e),eo(1,e),e}),Promise.all(i).then(async()=>{Pe||(await Ie.coreAssetsInMemory.promise,Ie.allAssetsInMemory.promise_control.resolve())}).catch(e=>{throw Ue.err("Error in mono_download_assets: "+e),eo(1,e),e})}catch(e){throw Ue.err("Error in mono_download_assets: "+e),e}}}let re=!1;function ie(){if(re)return;re=!0;const e=Ue.config,o=[];if(e.assets)for(const o of e.assets)"object"!=typeof o&&Ve(!1,`asset must be object, it was ${typeof o} : ${o}`),"string"!=typeof o.behavior&&Ve(!1,"asset behavior must be known string"),"string"!=typeof o.name&&Ve(!1,"asset name must be string"),o.resolvedUrl&&"string"!=typeof o.resolvedUrl&&Ve(!1,"asset resolvedUrl could be string"),o.hash&&"string"!=typeof o.hash&&Ve(!1,"asset resolvedUrl could be string"),o.pendingDownload&&"object"!=typeof o.pendingDownload&&Ve(!1,"asset pendingDownload could be object"),o.isCore?z.push(o):W.push(o),Y(o);else if(e.resources){const t=e.resources;t.wasmNative||Ve(!1,"resources.wasmNative must be defined"),t.jsModuleNative||Ve(!1,"resources.jsModuleNative must be defined"),t.jsModuleRuntime||Ve(!1,"resources.jsModuleRuntime must be defined"),X(W,t.wasmNative,"dotnetwasm"),X(o,t.jsModuleNative,"js-module-native"),X(o,t.jsModuleRuntime,"js-module-runtime"),t.jsModuleDiagnostics&&X(o,t.jsModuleDiagnostics,"js-module-diagnostics");const n=(e,o,t)=>{const n=e;n.behavior=o,t?(n.isCore=!0,z.push(n)):W.push(n)};if(t.coreAssembly)for(let e=0;e<t.coreAssembly.length;e++)n(t.coreAssembly[e],"assembly",!0);if(t.assembly)for(let e=0;e<t.assembly.length;e++)n(t.assembly[e],"assembly",!t.coreAssembly);if(0!=e.debugLevel&&Ue.isDebuggingSupported()){if(t.corePdb)for(let e=0;e<t.corePdb.length;e++)n(t.corePdb[e],"pdb",!0);if(t.pdb)for(let e=0;e<t.pdb.length;e++)n(t.pdb[e],"pdb",!t.corePdb)}if(e.loadAllSatelliteResources&&t.satelliteResources)for(const e in t.satelliteResources)for(let o=0;o<t.satelliteResources[e].length;o++){const r=t.satelliteResources[e][o];r.culture=e,n(r,"resource",!t.coreAssembly)}if(t.coreVfs)for(let e=0;e<t.coreVfs.length;e++)n(t.coreVfs[e],"vfs",!0);if(t.vfs)for(let e=0;e<t.vfs.length;e++)n(t.vfs[e],"vfs",!t.coreVfs);const r=P(e);if(r&&t.icu)for(let e=0;e<t.icu.length;e++){const o=t.icu[e];o.name===r&&n(o,"icu",!1)}if(t.wasmSymbols)for(let e=0;e<t.wasmSymbols.length;e++)n(t.wasmSymbols[e],"symbols",!1)}if(e.appsettings)for(let o=0;o<e.appsettings.length;o++){const t=e.appsettings[o],n=be(t);"appsettings.json"!==n&&n!==`appsettings.${e.applicationEnvironment}.json`||W.push({name:t,behavior:"vfs",cache:"no-cache",useCredentials:!0})}e.assets=[...z,...W,...o]}async function se(e){const o=await ae(e);return await o.pendingDownloadInternal.response,o.buffer}async function ae(e){try{return await le(e)}catch(o){if(!Ue.enableDownloadRetry)throw o;if(Oe||Se)throw o;if(e.pendingDownload&&e.pendingDownloadInternal==e.pendingDownload)throw o;if(e.resolvedUrl&&-1!=e.resolvedUrl.indexOf("file://"))throw o;const t="force-cache"===e.cache;if(o&&404==o.status&&!t)throw o;t&&(e.cache="reload"),e.pendingDownloadInternal=void 0,await Ue.allDownloadsQueued.promise;try{return Ue.diagnosticTracing&&p(`Retrying download '${e.name}'`),await le(e)}catch(o){if(t&&o instanceof Error&&"status"in o&&404===o.status)throw o;return e.pendingDownloadInternal=void 0,await new Promise(e=>globalThis.setTimeout(e,100)),Ue.diagnosticTracing&&p(`Retrying download (2) '${e.name}' after delay`),await le(e)}}}async function le(e){for(;L;)await L.promise;try{++$,$==Ue.maxParallelDownloads&&(Ue.diagnosticTracing&&p("Throttling further parallel downloads"),L=r());const o=await async function(e){if(e.pendingDownload&&(e.pendingDownloadInternal=e.pendingDownload),e.pendingDownloadInternal&&e.pendingDownloadInternal.response)return e.pendingDownloadInternal.response;if(e.buffer){const o=await e.buffer;return e.resolvedUrl||(e.resolvedUrl="undefined://"+e.name),e.pendingDownloadInternal={url:e.resolvedUrl,name:e.name,response:Promise.resolve({ok:!0,arrayBuffer:()=>o,json:()=>JSON.parse(new TextDecoder("utf-8").decode(o)),text:()=>new TextDecoder("utf-8").decode(o),headers:{get:()=>{}}})},e.pendingDownloadInternal.response}const o=e.loadRemote&&Ue.config.remoteSources?Ue.config.remoteSources:[""];let t;for(let n of o){n=n.trim(),"./"===n&&(n="");const o=ce(e,n);e.name===o?Ue.diagnosticTracing&&p(`Attempting to download '${o}'`):Ue.diagnosticTracing&&p(`Attempting to download '${o}' for ${e.name}`);try{e.resolvedUrl=o;const n=me(e);if(e.pendingDownloadInternal=n,t=await n.response,!t||!t.ok)continue;return t}catch(e){t||(t={ok:!1,url:o,status:0,statusText:""+e});continue}}const n=e.isOptional||e.name.match(/\.pdb$/)&&Ue.config.ignorePdbLoadErrors;if(t||Ve(!1,`Response undefined ${e.name}`),!n){const o=new Error(`download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`);throw o.status=t.status,o}h(`optional download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`)}(e);if(!o)return e;const t=("force-cache"===e.cache||"reload"===e.cache)&&"vfs"!==e.behavior&&"symbols"!==e.behavior;if(t&&"0"===o.headers.get("Content-Length"))throw new Error(`Failed to load resource '${e.name}': empty response`);if(Q[e.behavior])return e;const n=await o.arrayBuffer();if(t&&0===n.byteLength)throw new Error(`Failed to load resource '${e.name}': empty response`);return e.buffer=n,++Ue.actual_downloaded_assets_count,e}finally{if(--$,L&&$==Ue.maxParallelDownloads-1){Ue.diagnosticTracing&&p("Resuming more parallel downloads");const e=L;L=void 0,e.promise_control.resolve()}}}function ce(e,o){let t;return null==o&&Ve(!1,`sourcePrefix must be provided for ${e.name}`),e.resolvedUrl?t=e.resolvedUrl:(t=""===o?"assembly"===e.behavior||"pdb"===e.behavior?e.name:"resource"===e.behavior&&e.culture&&""!==e.culture?`${e.culture}/${e.name}`:e.name:o+e.name,t=de(Ue.locateFile(t),e.behavior)),t&&"string"==typeof t||Ve(!1,"attemptUrl need to be path or url string"),t}function de(e,o){return Ue.modulesUniqueQuery&&q[o]&&(e+=Ue.modulesUniqueQuery),e}const ue=new Set,fe=new Set;function me(e){try{e.resolvedUrl||Ve(!1,"Request's resolvedUrl must be set");const o=function(e){let o=e.resolvedUrl;if(Ue.loadBootResource){const t=pe(e);if(t instanceof Promise)return t;"string"==typeof t&&(o=t)}const t={};return e.cache?t.cache=e.cache:Ue.config.disableNoCacheFetch||(t.cache="no-cache"),e.useCredentials?t.credentials="include":!Ue.config.disableIntegrityCheck&&e.hash&&(t.integrity=e.hash),Ue.fetch_like(o,t)}(e),t={name:e.name,url:e.resolvedUrl,response:o};return fe.add(e.name),t.response=t.response.then(o=>{var t;return ue.has(e.name)||("assembly"==e.behavior&&Ue.loadedAssemblies.push(e.name),null===(t=Ue.onDownloadResourceProgress)||void 0===t||t.call(Ue,ue.size+1,fe.size),ue.add(e.name)),o}),t}catch(o){const t={ok:!1,url:e.resolvedUrl,status:500,statusText:"ERR29: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o}};return{name:e.name,url:e.resolvedUrl,response:Promise.resolve(t)}}}const ge={resource:"assembly",assembly:"assembly",pdb:"pdb",icu:"globalization",vfs:"configuration",manifest:"manifest",dotnetwasm:"dotnetwasm","js-module-dotnet":"dotnetjs","js-module-native":"dotnetjs","js-module-runtime":"dotnetjs"};function pe(e){var o;if(Ue.loadBootResource){const t=null!==(o=e.hash)&&void 0!==o?o:"",n=e.resolvedUrl,r=ge[e.behavior];if(r){const o=Ue.loadBootResource(r,e.name,n,t,e.behavior);return"string"==typeof o?function(e){return"string"!=typeof e&&Ve(!1,"url must be a string"),!N(e)&&0!==e.indexOf("./")&&0!==e.indexOf("../")&&globalThis.URL&&globalThis.document&&globalThis.document.baseURI&&(e=new URL(e,globalThis.document.baseURI).toString()),e}(o):o}}}function he(e){e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null}function be(e){let o=e.lastIndexOf("/");return o>=0&&o++,e.substring(o)}async function we(e){e&&await Promise.all((null!=e?e:[]).map(e=>async function(e){try{const o=e.name;if(!e.moduleExports){const t=de(Ue.locateFile(o),"js-module-library-initializer");Ue.diagnosticTracing&&p(`Attempting to import '${t}' for ${e}`),e.moduleExports=await import(/*! webpackIgnore: true */t)}Ue.libraryInitializers.push({scriptName:o,exports:e.moduleExports})}catch(o){w(`Failed to import library initializer '${e}': ${o}`)}}(e)))}async function ye(e,o){if(!Ue.libraryInitializers)return;const t=[];for(let n=0;n<Ue.libraryInitializers.length;n++){const r=Ue.libraryInitializers[n];r.exports[e]&&t.push(ve(r.scriptName,e,()=>r.exports[e](...o)))}await Promise.all(t)}async function ve(e,o,t){try{await t()}catch(t){throw w(`Failed to invoke '${o}' on library initializer '${e}': ${t}`),eo(1,t),t}}function _e(e,o){if(e===o)return e;const t={...o};return void 0!==t.assets&&t.assets!==e.assets&&(t.assets=[...e.assets||[],...t.assets||[]]),void 0!==t.resources&&(t.resources=Te(e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[]},t.resources)),void 0!==t.environmentVariables&&(t.environmentVariables={...e.environmentVariables||{},...t.environmentVariables||{}}),void 0!==t.runtimeOptions&&t.runtimeOptions!==e.runtimeOptions&&(t.runtimeOptions=[...e.runtimeOptions||[],...t.runtimeOptions||[]]),Object.assign(e,t)}function Ae(e,o){if(e===o)return e;const t={...o};return t.config&&(e.config||(e.config={}),t.config=_e(e.config,t.config)),Object.assign(e,t)}function Te(e,o){if(e===o)return e;const t={...o};return void 0!==t.coreAssembly&&(t.coreAssembly=[...e.coreAssembly||[],...t.coreAssembly||[]]),void 0!==t.assembly&&(t.assembly=[...e.assembly||[],...t.assembly||[]]),void 0!==t.lazyAssembly&&(t.lazyAssembly=[...e.lazyAssembly||[],...t.lazyAssembly||[]]),void 0!==t.corePdb&&(t.corePdb=[...e.corePdb||[],...t.corePdb||[]]),void 0!==t.pdb&&(t.pdb=[...e.pdb||[],...t.pdb||[]]),void 0!==t.jsModuleNative&&(t.jsModuleNative=[...e.jsModuleNative||[],...t.jsModuleNative||[]]),void 0!==t.jsModuleDiagnostics&&(t.jsModuleDiagnostics=[...e.jsModuleDiagnostics||[],...t.jsModuleDiagnostics||[]]),void 0!==t.jsModuleRuntime&&(t.jsModuleRuntime=[...e.jsModuleRuntime||[],...t.jsModuleRuntime||[]]),void 0!==t.wasmSymbols&&(t.wasmSymbols=[...e.wasmSymbols||[],...t.wasmSymbols||[]]),void 0!==t.wasmNative&&(t.wasmNative=[...e.wasmNative||[],...t.wasmNative||[]]),void 0!==t.icu&&(t.icu=[...e.icu||[],...t.icu||[]]),void 0!==t.satelliteResources&&(t.satelliteResources=function(e,o){if(e===o)return e;for(const t in o)e[t]=[...e[t]||[],...o[t]||[]];return e}(e.satelliteResources||{},t.satelliteResources||{})),void 0!==t.modulesAfterConfigLoaded&&(t.modulesAfterConfigLoaded=[...e.modulesAfterConfigLoaded||[],...t.modulesAfterConfigLoaded||[]]),void 0!==t.modulesAfterRuntimeReady&&(t.modulesAfterRuntimeReady=[...e.modulesAfterRuntimeReady||[],...t.modulesAfterRuntimeReady||[]]),void 0!==t.extensions&&(t.extensions={...e.extensions||{},...t.extensions||{}}),void 0!==t.vfs&&(t.vfs=[...e.vfs||[],...t.vfs||[]]),Object.assign(e,t)}function xe(){const e=Ue.config;if(e.environmentVariables=e.environmentVariables||{},e.runtimeOptions=e.runtimeOptions||[],e.resources=e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[],vfs:[],satelliteResources:{}},e.assets){Ue.diagnosticTracing&&p("config.assets is deprecated, use config.resources instead");for(const o of e.assets){const t={};switch(o.behavior){case"assembly":t.assembly=[o];break;case"pdb":t.pdb=[o];break;case"resource":t.satelliteResources={},t.satelliteResources[o.culture]=[o];break;case"icu":t.icu=[o];break;case"symbols":t.wasmSymbols=[o];break;case"vfs":t.vfs=[o];break;case"dotnetwasm":t.wasmNative=[o];break;case"js-module-runtime":t.jsModuleRuntime=[o];break;case"js-module-native":t.jsModuleNative=[o];break;case"js-module-diagnostics":t.jsModuleDiagnostics=[o];break;case"js-module-dotnet":break;default:throw new Error(`Unexpected behavior ${o.behavior} of asset ${o.name}`)}Te(e.resources,t)}}e.debugLevel,void 0===e.virtualWorkingDirectory&&(e.virtualWorkingDirectory=ke),e.applicationEnvironment||(e.applicationEnvironment="Production"),Number.isInteger(e.pthreadPoolInitialSize)||(e.pthreadPoolInitialSize=7),Number.isInteger(e.pthreadPoolUnusedSize)||(e.pthreadPoolUnusedSize=1),null==e.jsThreadBlockingMode&&(e.jsThreadBlockingMode="PreventSynchronousJSExport"),void 0===e.environmentVariables.MONO_SLEEP_ABORT_LIMIT&&(e.environmentVariables.MONO_SLEEP_ABORT_LIMIT="5000"),e.applicationCulture&&(e.environmentVariables.LANG=`${e.applicationCulture}.UTF-8`),Ie.diagnosticTracing=Ue.diagnosticTracing=!!e.diagnosticTracing,Ie.waitForDebugger=e.waitForDebugger,Ue.maxParallelDownloads=e.maxParallelDownloads||Ue.maxParallelDownloads,Ue.enableDownloadRetry=void 0!==e.enableDownloadRetry?e.enableDownloadRetry:Ue.enableDownloadRetry}let Ee=!1;async function Re(e){var o;if(Ee)await Ue.afterConfigLoaded.promise;else try{if(Ee=!0,xe(),await we(null===(o=Ue.config.resources)||void 0===o?void 0:o.modulesAfterConfigLoaded),await ye("onRuntimeConfigLoaded",[Ue.config]),e.onConfigLoaded)try{await e.onConfigLoaded(Ue.config,Le),xe()}catch(e){throw y("onConfigLoaded() failed",e),e}xe(),Ue.afterConfigLoaded.promise_control.resolve(Ue.config)}catch(o){const t=`Failed to initialize config ${o} ${null==o?void 0:o.stack}`;throw Ue.config=e.config=Object.assign(Ue.config,{message:t,error:o,isError:!0}),eo(1,new Error(t)),o}}function je(){return!!globalThis.navigator&&(Ue.isChromium||Ue.isFirefox)}const Se="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,De="function"==typeof importScripts,Me=De&&"undefined"!=typeof dotnetSidecar,Pe=De&&!Me,Ce="object"==typeof window||De&&!Se,Oe=!Ce&&!Se,ke="/";let Ie={},Ue={},Ne={},Le={},$e={},ze=!1;const We={},Fe={config:We},Be={mono:{},binding:{},internal:$e,module:Fe,loaderHelpers:Ue,runtimeHelpers:Ie,diagnosticHelpers:Ne,api:Le};function Ve(e,o){if(e)return;const t="Assert failed: "+("function"==typeof o?o():o),n=new Error(t);y(t,n),Ie.nativeAbort(n)}function Je(){return void 0!==Ue.exitCode}function qe(){return Ie.runtimeReady&&!Je()}function He(){Je()&&Ve(!1,`.NET runtime already exited with ${Ue.exitCode} ${Ue.exitReason}. You can use dotnet.runMain() which doesn't exit the runtime.`),Pe?Ie.runtimeReady||Ve(!1,"The WebWorker is not attached to the runtime. See https://github.com/dotnet/runtime/blob/main/src/mono/wasm/threads.md#JS-interop-on-dedicated-threads"):Ie.runtimeReady||Ve(!1,".NET runtime didn't start yet. Please call dotnet.create() first.")}function Qe(){Ce&&(globalThis.addEventListener("unhandledrejection",to),globalThis.addEventListener("error",no))}let Ze,Ge;function Ke(){Ze=Fe.onAbort,Ge=Fe.onExit,Fe.onAbort=Ye,Fe.onExit=Xe}function Xe(e){Ge&&Ge(e),eo(e,Ue.exitReason)}function Ye(e){var o;if(Ze&&Ze(e||Ue.exitReason),(null===(o=Ue.config)||void 0===o?void 0:o.dumpThreadsOnNonZeroExit)&&Ie.mono_wasm_print_thread_dump&&void 0===Ue.exitCode)try{Ie.mono_wasm_print_thread_dump()}catch(e){}eo(1,e||Ue.exitReason)}function eo(e,o){var t,n;const r=o&&"object"==typeof o;e=r&&"number"==typeof o.status?o.status:void 0===e?-1:e;const i=r&&"string"==typeof o.message?o.message:""+o;(o=r?o:Ie.ExitStatus?function(e,o){const t=new Ie.ExitStatus(e);return t.message=o,t.toString=()=>o,t}(e,i):new Error("Exit with code "+e+" "+i)).status=e,o.message||(o.message=i);const s=""+(o.stack||(new Error).stack);try{Object.defineProperty(o,"stack",{get:()=>s})}catch(e){}const a=!!o.silent;if(o.silent=!0,Je())Ue.diagnosticTracing&&p("mono_exit called after exit");else{try{Fe.onAbort==Ye&&(Fe.onAbort=Ze),Fe.onExit==Xe&&(Fe.onExit=Ge),Ce&&(globalThis.removeEventListener("unhandledrejection",to),globalThis.removeEventListener("error",no)),Ie.runtimeReady?(Ie.jiterpreter_dump_stats&&Ie.jiterpreter_dump_stats(!1),0===e&&(null===(t=Ue.config)||void 0===t?void 0:t.interopCleanupOnExit)&&Ie.forceDisposeProxies(!0,!0),0!==e&&(null===(n=Ue.config)||void 0===n?void 0:n.dumpThreadsOnNonZeroExit)&&Ie.dumpThreads()):(Ue.diagnosticTracing&&p(`abort_startup, reason: ${o}`),function(e){Ue.allDownloadsQueued.promise_control.reject(e),Ue.allDownloadsFinished.promise_control.reject(e),Ue.afterConfigLoaded.promise_control.reject(e),Ue.wasmCompilePromise.promise_control.reject(e),Ue.runtimeModuleLoaded.promise_control.reject(e),Ie.dotnetReady&&(Ie.dotnetReady.promise_control.reject(e),Ie.afterInstantiateWasm.promise_control.reject(e),Ie.afterPreRun.promise_control.reject(e),Ie.beforeOnRuntimeInitialized.promise_control.reject(e),Ie.afterOnRuntimeInitialized.promise_control.reject(e),Ie.afterPostRun.promise_control.reject(e))}(o))}catch(e){w("mono_exit A failed",e)}try{a||(function(e,o){if(0!==e&&o){const e=Ie.ExitStatus&&o instanceof Ie.ExitStatus?p:y;"string"==typeof o?e(o):(void 0===o.stack&&(o.stack=(new Error).stack+""),o.message?e(Ie.stringify_as_error_with_stack?Ie.stringify_as_error_with_stack(o.message+"\n"+o.stack):o.message+"\n"+o.stack):e(JSON.stringify(o)))}!Pe&&Ue.config&&(Ue.config.logExitCode?Ue.config.forwardConsole?R("WASM EXIT "+e):b("WASM EXIT "+e):Ue.config.forwardConsole&&R())}(e,o),function(e){if(Ce&&!Pe&&Ue.config&&Ue.config.appendElementOnExit&&document){const o=document.createElement("label");o.id="tests_done",0!==e&&(o.style.background="red"),o.innerHTML=""+e,document.body.appendChild(o)}}(e))}catch(e){w("mono_exit B failed",e)}Ue.exitCode=e,Ue.exitReason||(Ue.exitReason=o),!Pe&&Ie.runtimeReady&&Fe.runtimeKeepalivePop()}if(Ue.config&&Ue.config.asyncFlushOnExit&&0===e)throw(async()=>{try{await async function(){if(Se)try{const e=await import(/*! webpackIgnore: true */"process"),o=e=>new Promise((o,t)=>{e.on("error",t),e.end("","utf8",o)}),t=o(e.stderr),n=o(e.stdout);let r;const i=new Promise(e=>{r=setTimeout(()=>e("timeout"),1e3)});await Promise.race([Promise.all([n,t]),i]),clearTimeout(r)}catch(e){y(`flushing std* streams failed: ${e}`)}}()}finally{oo(e,o)}})(),o;oo(e,o)}function oo(e,o){if(Pe&&Ie.runtimeReady&&Ie.nativeAbort)throw Ie.nativeAbort(o),o;if(Ie.runtimeReady&&Ie.nativeExit)try{Ie.nativeExit(e)}catch(e){!Ie.ExitStatus||e instanceof Ie.ExitStatus||w("set_exit_code_and_quit_now failed: "+e.toString())}if(0!==e||!Ce)throw Se?process.exit(e):Ie.quit&&Ie.quit(e,o),o}function to(e){ro(e,e.reason,"rejection")}function no(e){ro(e,e.error,"error")}function ro(e,o,t){e.preventDefault();try{o||(o=new Error("Unhandled "+t)),void 0===o.stack&&(o.stack=(new Error).stack),o.stack=o.stack+"",o.silent||(y("Unhandled error:",o),eo(1,o))}catch(e){}}!function(n){if(ze)throw new Error("Loader module already loaded");ze=!0,Ie=n.runtimeHelpers,Ue=n.loaderHelpers,Ne=n.diagnosticHelpers,Le=n.api,$e=n.internal,Object.assign(Le,{INTERNAL:$e,invokeLibraryInitializers:ye}),Object.assign(n.module,{config:_e(We,{environmentVariables:{}})});const a={mono_wasm_bindings_is_ready:!1,config:n.module.config,diagnosticTracing:!1,nativeAbort:e=>{throw e||new Error("abort")},nativeExit:e=>{throw new Error("exit:"+e)}},l={gitHash:"d203efbcc95e6e682202de9bfe890a1bfd20a3f9",config:n.module.config,diagnosticTracing:!1,maxParallelDownloads:16,enableDownloadRetry:!0,_loaded_files:[],loadedFiles:[],loadedAssemblies:[],libraryInitializers:[],workerNextNumber:1,actual_downloaded_assets_count:0,actual_instantiated_assets_count:0,expected_downloaded_assets_count:0,expected_instantiated_assets_count:0,afterConfigLoaded:r(),allDownloadsQueued:r(),allDownloadsFinished:r(),wasmCompilePromise:r(),runtimeModuleLoaded:r(),loadingWorkers:r(),is_exited:Je,is_runtime_running:qe,assert_runtime_running:He,mono_exit:eo,createPromiseController:r,getPromiseController:i,assertIsControllablePromise:s,mono_download_assets:ne,resolve_single_asset_path:oe,setup_proxy_console:E,set_thread_prefix:g,installUnhandledErrorHandler:Qe,retrieve_asset_download:se,invokeLibraryInitializers:ye,isDebuggingSupported:je,exceptionsFinal:e,simd:t,relaxedSimd:o};Object.assign(Ie,a),Object.assign(Ue,l)}(Be);let io,so,ao,lo=!1,co=!1;async function uo(e){if(!co){if(co=!0,Ce&&Ue.config.forwardConsole&&void 0!==globalThis.WebSocket&&E("main",globalThis.console,globalThis.location.origin),Fe||Ve(!1,"Null moduleConfig"),Ue.config||Ve(!1,"Null moduleConfig.config"),"function"==typeof e){const o=e(Be.api);if(o.ready)throw new Error("Module.ready couldn't be redefined.");Object.assign(Fe,o),Ae(Fe,o)}else{if("object"!=typeof e)throw new Error("Can't use moduleFactory callback of createDotnetRuntime function.");Ae(Fe,e)}await O(Fe)}}async function fo(e){return await uo(e),Ue.config.exitOnUnhandledError&&Qe(),Ke(),async function(){var e;await Re(Fe),ie();const o=mo();(async function(){try{const e=oe("dotnetwasm");await ae(e),e&&e.pendingDownloadInternal&&e.pendingDownloadInternal.response||Ve(!1,"Can't load dotnet.native.wasm");const o=await e.pendingDownloadInternal.response,t=o.headers&&o.headers.get?o.headers.get("Content-Type"):void 0;let n;if("function"==typeof WebAssembly.compileStreaming&&"application/wasm"===t)n=await WebAssembly.compileStreaming(o);else{Ce&&"application/wasm"!==t&&w('WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.');const e=await o.arrayBuffer();Ue.diagnosticTracing&&p("instantiate_wasm_module buffered"),n=Oe?await Promise.resolve(new WebAssembly.Module(e)):await WebAssembly.compile(e)}e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null,Ue.wasmCompilePromise.promise_control.resolve(n)}catch(e){Ue.wasmCompilePromise.promise_control.reject(e)}})(),setTimeout(async()=>{try{M(),function(){const e=[];for(let o=0;o<Ue.config.pthreadPoolInitialSize;o++){const o=Ue.workerNextNumber++,t=new Worker(Ue.scriptUrl,{name:"dotnet-worker-"+o.toString().padStart(3,"0"),type:"module"});t.info={workerNumber:o,pthreadId:0,reuseCount:0,updateCount:0,threadPrefix:"          -    ",threadName:"emscripten-pool"},t.queue=[],t.handler=e=>t.queue.push(e),t.addEventListener("message",t.handler),e.push(t)}Ue.loadingWorkers.promise_control.resolve(e)}(),await ne()}catch(e){eo(1,e)}},0);const t=await Promise.all(o);return await go(t),await Ie.dotnetReady.promise,await we(null===(e=Ue.config.resources)||void 0===e?void 0:e.modulesAfterRuntimeReady),await ye("onRuntimeReady",[Be.api]),Le}()}function mo(){const e=oe("js-module-runtime"),o=oe("js-module-native");if(io&&so)return[io,so,ao];"object"==typeof e.moduleExports?io=e.moduleExports:(Ue.diagnosticTracing&&p(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),io=import(/*! webpackIgnore: true */e.resolvedUrl)),"object"==typeof o.moduleExports?so=o.moduleExports:(Ue.diagnosticTracing&&p(`Attempting to import '${o.resolvedUrl}' for ${o.name}`),so=import(/*! webpackIgnore: true */o.resolvedUrl));const t=ee("js-module-diagnostics");return t&&("object"==typeof t.moduleExports?ao=t.moduleExports:(Ue.diagnosticTracing&&p(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),ao=import(/*! webpackIgnore: true */t.resolvedUrl))),[io,so,ao]}async function go(e){const{initializeExports:o,initializeReplacements:t,configureRuntimeStartup:n,configureEmscriptenStartup:r,configureWorkerStartup:i,setRuntimeGlobals:s,passEmscriptenInternals:a}=e[0],{default:l}=e[1],c=e[2];s(Be),o(Be),c&&c.setRuntimeGlobals(Be),await n(Fe),Ue.runtimeModuleLoaded.promise_control.resolve(),l(()=>(Object.assign(Fe,{__dotnet_runtime:{initializeReplacements:t,configureEmscriptenStartup:r,configureWorkerStartup:i,passEmscriptenInternals:a}}),Fe)).catch(e=>{if(e.message&&e.message.toLowerCase().includes("out of memory"))throw new Error(".NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize.");throw e})}Pe&&async function(){(function(){const e=new MessageChannel,o=e.port1,t=e.port2;o.addEventListener("message",e=>{!function(e){const o=JSON.parse(e.config),t=JSON.parse(e.monoThreadInfo);Fe.config=o,Fe.wasmModule=e.wasmModule,Fe.wasmMemory=e.wasmMemory,Fe.handlers=e.handlers,lo?Ue.diagnosticTracing&&p("mono config already received"):(_e(Ue.config,o),Ie.monoThreadInfo=t,xe(),Ue.diagnosticTracing&&p("mono config received"),lo=!0,Ue.afterConfigLoaded.promise_control.resolve(Ue.config),Ce&&o.forwardConsole&&void 0!==globalThis.WebSocket&&Ue.setup_proxy_console("worker-idle",console,globalThis.location.origin))}(e.data),o.close(),t.close()},{once:!0}),o.start(),self.postMessage({[a]:{monoCmd:"preload",port:t}},[t])})(),await Ue.afterConfigLoaded.promise,function(){const e=Ue.config;e.assets||Ve(!1,"config.assets must be defined");for(const o of e.assets)Y(o),G[o.behavior]&&W.push(o)}();const e=mo(),o=await Promise.all(e);return globalThis.name="em-pthread",await go(o),Ue.config.exitOnUnhandledError&&Qe(),Ke(),Ce&&Ue.config.forwardConsole&&void 0!==globalThis.WebSocket&&E("main",globalThis.console,globalThis.location.origin),await O(Fe),await ne(),self.dispatchEvent(new MessageEvent("message",{data:{cmd:1,handlers:Fe.handlers,wasmMemory:Fe.wasmMemory,wasmModule:Fe.wasmModule}})),Fe}().catch(e=>eo(1,e));const po=new class{withModuleConfig(e){try{return Ae(Fe,e),this}catch(e){throw eo(1,e),e}}withInterpreterPgo(e,o){try{return _e(We,{interpreterPgo:e,interpreterPgoSaveDelay:o}),We.runtimeOptions?We.runtimeOptions.push("--interp-pgo-recording"):We.runtimeOptions=["--interp-pgo-recording"],this}catch(e){throw eo(1,e),e}}withConfig(e){try{return _e(We,e),this}catch(e){throw eo(1,e),e}}withConfigSrc(e){return this}withVirtualWorkingDirectory(e){try{return e&&"string"==typeof e||Ve(!1,"must be directory path"),_e(We,{virtualWorkingDirectory:e}),this}catch(e){throw eo(1,e),e}}withEnvironmentVariable(e,o){try{const t={};return t[e]=o,_e(We,{environmentVariables:t}),this}catch(e){throw eo(1,e),e}}withEnvironmentVariables(e){try{return e&&"object"==typeof e||Ve(!1,"must be dictionary object"),_e(We,{environmentVariables:e}),this}catch(e){throw eo(1,e),e}}withDiagnosticTracing(e){try{return"boolean"!=typeof e&&Ve(!1,"must be boolean"),_e(We,{diagnosticTracing:e}),this}catch(e){throw eo(1,e),e}}withDebugging(e){try{return null!=e&&"number"==typeof e||Ve(!1,"must be number"),_e(We,{debugLevel:e}),this}catch(e){throw eo(1,e),e}}withApplicationArguments(...e){try{return e&&Array.isArray(e)||Ve(!1,"must be array of strings"),_e(We,{applicationArguments:e}),this}catch(e){throw eo(1,e),e}}withRuntimeOptions(e){try{return e&&Array.isArray(e)||Ve(!1,"must be array of strings"),We.runtimeOptions?We.runtimeOptions.push(...e):We.runtimeOptions=e,this}catch(e){throw eo(1,e),e}}withMainAssembly(e){try{return _e(We,{mainAssemblyName:e}),this}catch(e){throw eo(1,e),e}}withApplicationArgumentsFromQuery(){try{if(!globalThis.window)throw new Error("Missing window to the query parameters from");if(void 0===globalThis.URLSearchParams)throw new Error("URLSearchParams is supported");const e=new URLSearchParams(globalThis.window.location.search).getAll("arg");return this.withApplicationArguments(...e)}catch(e){throw eo(1,e),e}}withApplicationEnvironment(e){try{return _e(We,{applicationEnvironment:e}),this}catch(e){throw eo(1,e),e}}withApplicationCulture(e){try{return _e(We,{applicationCulture:e}),this}catch(e){throw eo(1,e),e}}withResourceLoader(e){try{return Ue.loadBootResource=e,this}catch(e){throw eo(1,e),e}}async download(){try{await async function(){uo(Fe),await Re(Fe),ie(),M(),ne(),await Ue.allDownloadsFinished.promise}()}catch(e){throw eo(1,e),e}}async create(){try{return this.instance||(this.instance=await async function(){return await fo(Fe),Be.api}()),this.instance}catch(e){throw eo(1,e),e}}run(){return this.runMainAndExit()}async runMainAndExit(){try{return Fe.config||Ve(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMainAndExit()}catch(e){throw eo(1,e),e}}async runMain(){try{return Fe.config||Ve(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMain()}catch(e){throw eo(1,e),e}}},ho=eo,bo=fo;Oe||"function"==typeof globalThis.URL||Ve(!1,"This browser/engine doesn't support URL API. Please use a modern version."),"function"!=typeof globalThis.BigInt64Array&&Ve(!1,"This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://learn.microsoft.com/aspnet/core/blazor/supported-platforms"),globalThis.performance&&"function"==typeof globalThis.performance.now||Ve(!1,"This browser/engine doesn't support performance.now. Please use a modern version."),Oe||globalThis.crypto&&"object"==typeof globalThis.crypto.subtle||Ve(!1,"This engine doesn't support crypto.subtle. Please use a modern version."),Oe||globalThis.crypto&&"function"==typeof globalThis.crypto.getRandomValues||Ve(!1,"This engine doesn't support crypto.getRandomValues. Please use a modern version."),Se&&"function"!=typeof process.exit&&Ve(!1,"This engine doesn't support process.exit. Please use a modern version."),(Oe||Se)&&Ve(!1,"This build of dotnet is multi-threaded, it doesn't support shell environments like V8 or NodeJS."),void 0===globalThis.SharedArrayBuffer&&Ve(!1,"SharedArrayBuffer is not enabled on this page. Please use a modern browser and set Cross-Origin-Opener-Policy and Cross-Origin-Embedder-Policy http headers."),"function"!=typeof globalThis.EventTarget&&Ve(!1,"This browser/engine doesn't support EventTarget API. Please use a modern version. See also https://learn.microsoft.com/aspnet/core/blazor/supported-platforms"),po.withConfig(/*json-start*/{
  "mainAssemblyName": "BuildWorker",
  "resources": {
    "hash": "sha256-YLNA5FXUOwr3KzRnNKXaFxoWG9xKsVuNxI3jqTGRpZ8=",
    "jsModuleNative": [
      {
        "name": "dotnet.native.53x72h0gax.js"
      }
    ],
    "jsModuleRuntime": [
      {
        "name": "dotnet.runtime.qr41yn14la.js"
      }
    ],
    "wasmNative": [
      {
        "name": "dotnet.native.26acopzo8a.wasm",
        "hash": "sha256-hvVADpkZQxjy+CEvt3tLI1T87QdmfKVsoAjPCB/zLAY=",
        "cache": "force-cache"
      }
    ],
    "coreAssembly": [
      {
        "payloadSize": 53328,
        "virtualPath": "System.Collections.Concurrent.wasm",
        "name": "System.Collections.Concurrent.m9ls9cj49e.wasm",
        "hash": "sha256-quNy6O3oQKk1DsEsSXU2k0rMHPFwAjlgmJ8bOCaPJbc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 102480,
        "virtualPath": "System.Collections.wasm",
        "name": "System.Collections.3ufq2av4vq.wasm",
        "hash": "sha256-VZPcc1qsTNvIiDShNKU7HiR2uv+EJhXnbsX+z85qHVE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 99408,
        "virtualPath": "System.Runtime.InteropServices.JavaScript.wasm",
        "name": "System.Runtime.InteropServices.JavaScript.9jxlzbvg80.wasm",
        "hash": "sha256-BZyUxcSxYK12/O/ASpkZ8rE+eKKjuP6KkdstBc15cRc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 55888,
        "virtualPath": "System.Threading.Channels.wasm",
        "name": "System.Threading.Channels.qf5k8shhuz.wasm",
        "hash": "sha256-el9+4fKYSvbK2i3im8C1pMDfNY1dXtUy9ak0NGY5xH8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.ThreadPool.wasm",
        "name": "System.Threading.ThreadPool.yggehoe2mq.wasm",
        "hash": "sha256-HkRl73Tj7uLM3J+jMWcDBabLK4vRZ1xT0UqWMKvY3EI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 34384,
        "virtualPath": "System.Threading.wasm",
        "name": "System.Threading.ppfouf9cel.wasm",
        "hash": "sha256-jW9201Db4DFRjNSm2u565YLenq6dp3S+bi3DYcgxpXY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5453904,
        "virtualPath": "System.Private.CoreLib.wasm",
        "name": "System.Private.CoreLib.z6q7jwbxp4.wasm",
        "hash": "sha256-W+MFYmmPU4QD7vtmUXFOwI6+HMjhKH6LiW4IY2W+Um0=",
        "cache": "force-cache"
      }
    ],
    "assembly": [
      {
        "payloadSize": 39504,
        "virtualPath": "Mono.Cecil.Mdb.wasm",
        "name": "Mono.Cecil.Mdb.s3vt59paln.wasm",
        "hash": "sha256-SMTiLVcW41DIUR+0JOvQHpyc+ito8T597RDZi6qoCjU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 89680,
        "virtualPath": "Mono.Cecil.Pdb.wasm",
        "name": "Mono.Cecil.Pdb.mno9h8cu71.wasm",
        "hash": "sha256-7gnVqO5gRHe08IHiWwGPGSqGL89HVMOuiw2qZAgQ9ME=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 26704,
        "virtualPath": "Mono.Cecil.Rocks.wasm",
        "name": "Mono.Cecil.Rocks.9m4zjoej9l.wasm",
        "hash": "sha256-IfX9vL7k6Lljl7waehXwtBP9DKd1DXnuqIjXx/PSLCQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 361040,
        "virtualPath": "Mono.Cecil.wasm",
        "name": "Mono.Cecil.yn79geie5w.wasm",
        "hash": "sha256-8sgO/Qmau+qZ8uIf9BcON8tWqAd9PFAZg3gLc0iFk2Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 300624,
        "virtualPath": "Microsoft.CSharp.wasm",
        "name": "Microsoft.CSharp.kgzk4cajh4.wasm",
        "hash": "sha256-fHvUBrhfosC5EIU6zvCXJFsG3bMXFa6wLsBlyfkXWuU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 32848,
        "virtualPath": "Microsoft.Extensions.Caching.Abstractions.wasm",
        "name": "Microsoft.Extensions.Caching.Abstractions.6pu7w8oyc1.wasm",
        "hash": "sha256-1ijzJPDKJ9Geee3M9KuAiPdCTxoQsi7d6KKwpuqBpt4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 16464,
        "virtualPath": "Microsoft.Extensions.Configuration.Abstractions.wasm",
        "name": "Microsoft.Extensions.Configuration.Abstractions.emhjof5tiw.wasm",
        "hash": "sha256-CtxwT550GiaSFp8jQsD+GWA64dhNvh2LOygG/CFUsns=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 57424,
        "virtualPath": "Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.Abstractions.4uu4dxhk7u.wasm",
        "hash": "sha256-HNbLh83onLpkV8cg21X/T6VZD5xI/gYwvyB7MiBmcS8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 17488,
        "virtualPath": "Microsoft.Extensions.Diagnostics.Abstractions.wasm",
        "name": "Microsoft.Extensions.Diagnostics.Abstractions.68c7k27ujp.wasm",
        "hash": "sha256-pgWHc/7Xf50RSZvG3p8L7zLYyzbiEY9YPDiTNOEgknQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11344,
        "virtualPath": "Microsoft.Extensions.FileProviders.Abstractions.wasm",
        "name": "Microsoft.Extensions.FileProviders.Abstractions.eue4fx53id.wasm",
        "hash": "sha256-2jixP4+gLuzrf/fp9heOuPeYBflKLi1Ga0FivV8NEjc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21584,
        "virtualPath": "Microsoft.Extensions.Hosting.Abstractions.wasm",
        "name": "Microsoft.Extensions.Hosting.Abstractions.6ej3z9s0lf.wasm",
        "hash": "sha256-7gvq+Fkq2G0ETSTJwa/3QI/TIA0r7yEjHrcOczpPtUg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 56400,
        "virtualPath": "Microsoft.Extensions.Logging.Abstractions.wasm",
        "name": "Microsoft.Extensions.Logging.Abstractions.co0ch9p35i.wasm",
        "hash": "sha256-lKxDECBNTLr933Hjw37KAayKTQONIb0HZJfZ2klkZuw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 97872,
        "virtualPath": "Microsoft.Extensions.Options.wasm",
        "name": "Microsoft.Extensions.Options.knbd117rqp.wasm",
        "hash": "sha256-wA4qWrjUAFjmVsLpd7laDe71B356PGuunmnYdiw6FpM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 35408,
        "virtualPath": "Microsoft.Extensions.Primitives.wasm",
        "name": "Microsoft.Extensions.Primitives.btwljcem96.wasm",
        "hash": "sha256-X5xj0n7KSNZAHaG/6Tr1b13De69TwG8Fa0zDPhun2PE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 418384,
        "virtualPath": "Microsoft.VisualBasic.Core.wasm",
        "name": "Microsoft.VisualBasic.Core.h9qvn6w5jh.wasm",
        "hash": "sha256-tSV09HIzvpJO100T5YlzAwN8sQWJmTcpOd0Atie9Rv8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "Microsoft.VisualBasic.wasm",
        "name": "Microsoft.VisualBasic.6omj4d43oo.wasm",
        "hash": "sha256-htHdS74QDAArnQEiqQPhzggcN60mpRkbABi7l7kZeyU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "Microsoft.Win32.Primitives.wasm",
        "name": "Microsoft.Win32.Primitives.k8jwt6s3do.wasm",
        "hash": "sha256-ZL7bvReyuusUF815g3C9bVDnlXxU6Ay129fkexd1pd8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 22608,
        "virtualPath": "Microsoft.Win32.Registry.wasm",
        "name": "Microsoft.Win32.Registry.27g5acywa9.wasm",
        "hash": "sha256-wgQGrWVlBq+aRRVAMZDFCHa0qzbYCFnCVv/SwxhmOVU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.AppContext.wasm",
        "name": "System.AppContext.t065k9izo8.wasm",
        "hash": "sha256-veXtQSycrAItvBzIydJ+d0hmpPSHb1cZiMfNtKYENiw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Buffers.wasm",
        "name": "System.Buffers.19aii0r2en.wasm",
        "hash": "sha256-ZYZnQSbmIRU+kZJp4Je8o4uvpN4OTaYjiDB6V+dn4j8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 242256,
        "virtualPath": "System.Collections.Immutable.wasm",
        "name": "System.Collections.Immutable.y2pgzid20c.wasm",
        "hash": "sha256-BkIDwxoe8eGElPzZ00dnlPDuLAkZXroUqjlk63YE0HA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 37456,
        "virtualPath": "System.Collections.NonGeneric.wasm",
        "name": "System.Collections.NonGeneric.ayxlcikrzs.wasm",
        "hash": "sha256-IrNzDFUWEKF//jc4oFyACUv/AQXX7xwjHQ4G7fdWnvE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 37456,
        "virtualPath": "System.Collections.Specialized.wasm",
        "name": "System.Collections.Specialized.g938tjva97.wasm",
        "hash": "sha256-hJudfUa4k+JrIrTbtl5aZx1dOXUg8aZ5UVF5mI6PLOw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 109136,
        "virtualPath": "System.ComponentModel.Annotations.wasm",
        "name": "System.ComponentModel.Annotations.4hshqyvjbc.wasm",
        "hash": "sha256-mINS294wvuL4VBpVOcvLhSGVUGz3R3+Z7BIYAkQiDIc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.ComponentModel.DataAnnotations.wasm",
        "name": "System.ComponentModel.DataAnnotations.by8ezbvvkq.wasm",
        "hash": "sha256-LRwnI3mmOr/YgHnvhJUsjIg+3IDrLLc1w3E3v1bYXf8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 15952,
        "virtualPath": "System.ComponentModel.EventBasedAsync.wasm",
        "name": "System.ComponentModel.EventBasedAsync.rd62g8z237.wasm",
        "hash": "sha256-z2zrWVLqTgVjk9qQX8BspnvG55sk/VXWnXz/1BNWrLg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31824,
        "virtualPath": "System.ComponentModel.Primitives.wasm",
        "name": "System.ComponentModel.Primitives.2ausxeihg2.wasm",
        "hash": "sha256-SqGQm1ht9kl3kUc18z38PsdZ0I8dfQxTU208R8dzzko=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 307280,
        "virtualPath": "System.ComponentModel.TypeConverter.wasm",
        "name": "System.ComponentModel.TypeConverter.c900lykdcz.wasm",
        "hash": "sha256-UH4ynw+xPOth88qEyhE9ebQKAhvywhdBkdl0I6B1sro=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.ComponentModel.wasm",
        "name": "System.ComponentModel.ri9uxgusda.wasm",
        "hash": "sha256-s2yVo2XaVidkcxFNvWhD+Ho68TxTfhM/a98ail1+f78=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8784,
        "virtualPath": "System.Configuration.wasm",
        "name": "System.Configuration.3vnlvbglic.wasm",
        "hash": "sha256-8cgSPGFcQnbz0cIiKXV60xVkupTJN5mXOxnZU4oqtxY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12880,
        "virtualPath": "System.Core.wasm",
        "name": "System.Core.5f3yl3vx9f.wasm",
        "hash": "sha256-L2lfzhx5T+3giYlnv2cF0xQbegedjaXkn6md8h13WJQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1007184,
        "virtualPath": "System.Data.Common.wasm",
        "name": "System.Data.Common.kqe6zz3zht.wasm",
        "hash": "sha256-5BBhcGOt84+pl9SURJt4gwrmsaf7S/b9e3YVdfYOFjo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Data.DataSetExtensions.wasm",
        "name": "System.Data.DataSetExtensions.lgw9smyudt.wasm",
        "hash": "sha256-a5/kAsoll93KxFw+U2SOMAd9hO8CAaYeNPQ6oabtR0k=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14928,
        "virtualPath": "System.Data.wasm",
        "name": "System.Data.wm5pp13ctl.wasm",
        "hash": "sha256-yHWWD5RHOn0/M8nwA2n4NGwTbgGSTsfp6LxjvVpOIlg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Diagnostics.Contracts.wasm",
        "name": "System.Diagnostics.Contracts.gqoedxfyvh.wasm",
        "hash": "sha256-SMqvvHRAx8/3/6pA+PMR8IEicS+pb9lYJf6gsYFWSMU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Diagnostics.Debug.wasm",
        "name": "System.Diagnostics.Debug.o6w1mq7da9.wasm",
        "hash": "sha256-MIdqsV5bdJ1Ij4dIRmyj9BmgJhMFB+VFKRzaTv9owlM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 198224,
        "virtualPath": "System.Diagnostics.DiagnosticSource.wasm",
        "name": "System.Diagnostics.DiagnosticSource.k96bave8g6.wasm",
        "hash": "sha256-ePqeKvGns0FYDWmlRV7AFDRYUDNoBl5zlJfZAKuQF/o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 15440,
        "virtualPath": "System.Diagnostics.StackTrace.wasm",
        "name": "System.Diagnostics.StackTrace.j1kjsc1mgb.wasm",
        "hash": "sha256-N8jvrq0ednl/F1NM848OWQnf27oE4wIlhMT2Wv0Xifs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21072,
        "virtualPath": "System.Diagnostics.TextWriterTraceListener.wasm",
        "name": "System.Diagnostics.TextWriterTraceListener.je8uivws0d.wasm",
        "hash": "sha256-C7SBSRQSWPl5mOry4856YQ+DFxENJCUBJArsgAWjpKM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Diagnostics.Tools.wasm",
        "name": "System.Diagnostics.Tools.o1bx3iknly.wasm",
        "hash": "sha256-LCH2l72h1Cgi7U3EMmbe/JvPDWTANXJIeUzOhyzZIUY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 48208,
        "virtualPath": "System.Diagnostics.TraceSource.wasm",
        "name": "System.Diagnostics.TraceSource.f6mz7s3mmk.wasm",
        "hash": "sha256-B2LjZptoDcBEso2apO+D7B/9+0GXhkWxPgLhjdGa3F0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Diagnostics.Tracing.wasm",
        "name": "System.Diagnostics.Tracing.o6gjyed9zm.wasm",
        "hash": "sha256-sEIJudfdDHQOJ6OnUaz8BWRgYlKA6dnPFA/XIA+wz3g=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 54352,
        "virtualPath": "System.Drawing.Primitives.wasm",
        "name": "System.Drawing.Primitives.q2q5h174ah.wasm",
        "hash": "sha256-QtgS9BNF76sKIF0LJ25J+ovL5/ECUjGbKaidujw8CS8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9808,
        "virtualPath": "System.Drawing.wasm",
        "name": "System.Drawing.qjacilnzc0.wasm",
        "hash": "sha256-ZrYu1wlFuFZFeYRadAsO40AOhw/mDdzPap/R55/lIuM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Dynamic.Runtime.wasm",
        "name": "System.Dynamic.Runtime.ccsre5899o.wasm",
        "hash": "sha256-PIqhyp0TlZ1SsnRKzWNPeI96nPHcpsT1PUQF/0jJK9g=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 96848,
        "virtualPath": "System.Formats.Asn1.wasm",
        "name": "System.Formats.Asn1.iuy1fsc2vm.wasm",
        "hash": "sha256-Vvprm7q0KcC7TEwpH2RbnPvt3i/XC39hgM4MiWl4Z90=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 30800,
        "virtualPath": "System.Formats.Tar.wasm",
        "name": "System.Formats.Tar.qxvz5spspl.wasm",
        "hash": "sha256-bjHI2FABP/E7v4rUlZz4O2+WmEzXC8HNIixQNr37DrE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Globalization.Calendars.wasm",
        "name": "System.Globalization.Calendars.ztpbljanzr.wasm",
        "hash": "sha256-eeelrYlhEaDOSN8RXam5STInSfY1dkeQuE37CvpDFlc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Globalization.Extensions.wasm",
        "name": "System.Globalization.Extensions.e9n8kt3qhs.wasm",
        "hash": "sha256-PgAkeiWevuikDz1DBFdCi60tePJikXSVkwLVFPaA60M=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Globalization.wasm",
        "name": "System.Globalization.knz1evv1st.wasm",
        "hash": "sha256-QLsMTDBys738UulZPdzkGtzIKxYfWwSb+fY2U3SSrM8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 17488,
        "virtualPath": "System.IO.Compression.Brotli.wasm",
        "name": "System.IO.Compression.Brotli.03pi0du89i.wasm",
        "hash": "sha256-fIMe99qGDNRBGhgPFEdTk/2yG60z2rxcyU13wV6x3dc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.IO.Compression.FileSystem.wasm",
        "name": "System.IO.Compression.FileSystem.zgdustw78f.wasm",
        "hash": "sha256-s48hgOTSdZoQYT/0+dJtlpAWlKP7mxH11Gvd+q5tp+k=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 56400,
        "virtualPath": "System.IO.Compression.ZipFile.wasm",
        "name": "System.IO.Compression.ZipFile.gmh302lj2y.wasm",
        "hash": "sha256-+NMcj777DtwcFpFqQ9wPe14p0vXupADJ3wpJX2SXAkU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 210512,
        "virtualPath": "System.IO.Compression.wasm",
        "name": "System.IO.Compression.7dokmah4u2.wasm",
        "hash": "sha256-Wwbc4IeDFEtlrOpqyUyS211q4tUBQQz6BE9vLdLWC40=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21584,
        "virtualPath": "System.IO.FileSystem.AccessControl.wasm",
        "name": "System.IO.FileSystem.AccessControl.0u5hziayye.wasm",
        "hash": "sha256-yOKRA5IosZQcGDGkONVmIKrGVvrplAAQ/7WxaQYuW/Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 13392,
        "virtualPath": "System.IO.FileSystem.DriveInfo.wasm",
        "name": "System.IO.FileSystem.DriveInfo.75lbo842wk.wasm",
        "hash": "sha256-yzdd7I5n8elXaGbSu1/SukARCmLboWwyeaEFN6a9Wco=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.IO.FileSystem.Primitives.wasm",
        "name": "System.IO.FileSystem.Primitives.t1aijr310u.wasm",
        "hash": "sha256-n01JgTcs8ErV4Hy5DlOgW0sX0gV+sY4pyTDXlLjgVW4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.IO.FileSystem.wasm",
        "name": "System.IO.FileSystem.ipv8kjk6zy.wasm",
        "hash": "sha256-ei1B64D44xvLImygdB3lrcY0fsguq7JHERh33c+y9EU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 24144,
        "virtualPath": "System.IO.IsolatedStorage.wasm",
        "name": "System.IO.IsolatedStorage.x0ya5to8v5.wasm",
        "hash": "sha256-P/ykdM5KjCnuBCHv8nc2aPLi6zPTZZ2lSje4xSsQd7E=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 38480,
        "virtualPath": "System.IO.MemoryMappedFiles.wasm",
        "name": "System.IO.MemoryMappedFiles.o29s8js4ri.wasm",
        "hash": "sha256-EO+itnP3c27/Pi5OzOecsQoURLGfIIFZWMkQ2TvMzD0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 73296,
        "virtualPath": "System.IO.Pipelines.wasm",
        "name": "System.IO.Pipelines.ais0lalahh.wasm",
        "hash": "sha256-Uv1kNrhI2xQ3qrVyzB+Fv1KB5BwhxGFd0U9Mu4uNbqc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12880,
        "virtualPath": "System.IO.Pipes.AccessControl.wasm",
        "name": "System.IO.Pipes.AccessControl.d4zrmesqqk.wasm",
        "hash": "sha256-jfiOQwYcyGQvpA+oQINoZ/OErivldbgzNal0Y+u64I4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 32336,
        "virtualPath": "System.IO.Pipes.wasm",
        "name": "System.IO.Pipes.9ifnwoukof.wasm",
        "hash": "sha256-v/F2zvejupuiIc+4xC8giNtgJlcoZSz5WFoqecwwxCE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.IO.UnmanagedMemoryStream.wasm",
        "name": "System.IO.UnmanagedMemoryStream.d6r36o7h0b.wasm",
        "hash": "sha256-VYITErqetw96ptm0nQy/8iFmmOwYt88BQku1sf2YlrA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.IO.wasm",
        "name": "System.IO.06q44cutn7.wasm",
        "hash": "sha256-eLENN/mhSGVIrgU5atWxB7qhdh9jgdYDgzVqj9QqRk4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 503888,
        "virtualPath": "System.Linq.AsyncEnumerable.wasm",
        "name": "System.Linq.AsyncEnumerable.xw0m1gntll.wasm",
        "hash": "sha256-IT+UDRBL9xImyXfONKQXxIwRbk7T9sU1WKMP4gq/7hc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 565328,
        "virtualPath": "System.Linq.Expressions.wasm",
        "name": "System.Linq.Expressions.ub722acq0k.wasm",
        "hash": "sha256-mnuWDq0VwTI0Ee2zRJyFYAv99SSTiFJpiAIEadOtsqw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 214608,
        "virtualPath": "System.Linq.Parallel.wasm",
        "name": "System.Linq.Parallel.xihlqccrox.wasm",
        "hash": "sha256-+dVKHesH/4obdn8S+2wXpr/1hH5WDasODsk8DWRdLK4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 71248,
        "virtualPath": "System.Linq.Queryable.wasm",
        "name": "System.Linq.Queryable.9u4t0hl6mo.wasm",
        "hash": "sha256-wXHxn1Vt1j1SpStFOYJ4Ndg3kJ/e3Oq1/a8yyW4pw20=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 202832,
        "virtualPath": "System.Linq.wasm",
        "name": "System.Linq.626fe3wzau.wasm",
        "hash": "sha256-bkZY9mvx1lMyHRQJUx6EC3ImNMRepo1aPD63qi6YupI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 49232,
        "virtualPath": "System.Memory.wasm",
        "name": "System.Memory.p1ypzdy58q.wasm",
        "hash": "sha256-Y9AKVW7Xdkz5PpJVgRXrPxebK9wD5gTnW4dHCLYDbMg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 45648,
        "virtualPath": "System.Net.Http.Json.wasm",
        "name": "System.Net.Http.Json.1j8ux8ne3i.wasm",
        "hash": "sha256-rVc1TAGhF7xtaohdqbYb0Rdopj4IW7FpfmCpBUrY5Is=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 293456,
        "virtualPath": "System.Net.Http.wasm",
        "name": "System.Net.Http.9il4g34qp8.wasm",
        "hash": "sha256-4QGllx9OnQ45XZTR/nbtsAHu6/QuU2mT4OaH80d1fv0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 45648,
        "virtualPath": "System.Net.HttpListener.wasm",
        "name": "System.Net.HttpListener.nqugk5mib7.wasm",
        "hash": "sha256-YVibXRr1vJfnjcgcnnsm2Bv4lkPucC/Kj4XBF680zX8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 126032,
        "virtualPath": "System.Net.Mail.wasm",
        "name": "System.Net.Mail.6r6uzso6k2.wasm",
        "hash": "sha256-snCbNaQywi5ohpc0lqKaQnfIuvNG9pto0mwpmYZI+Lo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21072,
        "virtualPath": "System.Net.NameResolution.wasm",
        "name": "System.Net.NameResolution.sieaajkhqq.wasm",
        "hash": "sha256-BF4T9Vt16QIY4jpPKf3MjqNJznMuEH7HMohnLX97pcQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31824,
        "virtualPath": "System.Net.NetworkInformation.wasm",
        "name": "System.Net.NetworkInformation.y3d4qrcwer.wasm",
        "hash": "sha256-XoGDRe7VLhpUHJE/Nd030RJKMfOu/74WrIVamhG3i8c=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 17488,
        "virtualPath": "System.Net.Ping.wasm",
        "name": "System.Net.Ping.b3eg2xt273.wasm",
        "hash": "sha256-V2EyI8eWxyg8TypcjKf+Bydek3ABCkN98RD6QiDYYW4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 97872,
        "virtualPath": "System.Net.Primitives.wasm",
        "name": "System.Net.Primitives.6e6g74n402.wasm",
        "hash": "sha256-ohSbgmIGA+z3QfWLKiX+F6bx/FuUwEG1F1AdyL7Wk9s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 28752,
        "virtualPath": "System.Net.Quic.wasm",
        "name": "System.Net.Quic.hs27njhgwz.wasm",
        "hash": "sha256-4bxcd9NCEulEMSF01orOQ5P6WB/y/2DgMPlAAi3IEXg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 55376,
        "virtualPath": "System.Net.Requests.wasm",
        "name": "System.Net.Requests.7gt4snquuc.wasm",
        "hash": "sha256-F+YGr4xc51kyUBLNfseyZixJx1KPiMK/pfu1JK6sF44=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 113744,
        "virtualPath": "System.Net.Security.wasm",
        "name": "System.Net.Security.5avcelz8pg.wasm",
        "hash": "sha256-XZsZRBHxX7B30Ik9Fmd008MfMTAH4yihg4p4x0ZCSuE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31312,
        "virtualPath": "System.Net.ServerSentEvents.wasm",
        "name": "System.Net.ServerSentEvents.h4vr9w1v4m.wasm",
        "hash": "sha256-rzDcGubavkSBpQ2Gy14Qu3+oBbc9rRy7ei60BnOg8zY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Net.ServicePoint.wasm",
        "name": "System.Net.ServicePoint.nutn3m2w7z.wasm",
        "hash": "sha256-Ie7+ndf+96bizA9uLpa6DZc+0RlIV4r+SOlFBjgru8w=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 64080,
        "virtualPath": "System.Net.Sockets.wasm",
        "name": "System.Net.Sockets.yr9eccxbmu.wasm",
        "hash": "sha256-AsvWn5kZQhnLZlvXJ+JcZX3UhYmHv9/4XdTXdJWYb5s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 46672,
        "virtualPath": "System.Net.WebClient.wasm",
        "name": "System.Net.WebClient.uaq8dt20hm.wasm",
        "hash": "sha256-JhivHjAhu9YoiGY7Aul4NK4C7pxiJxjlIHjXX9o62UQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 22608,
        "virtualPath": "System.Net.WebHeaderCollection.wasm",
        "name": "System.Net.WebHeaderCollection.scnhk4w5v4.wasm",
        "hash": "sha256-fPRPR5EFvlNrYtOrcmeP3eGWsugHS5kUxrLZIgPuPow=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11856,
        "virtualPath": "System.Net.WebProxy.wasm",
        "name": "System.Net.WebProxy.jkbgup3zau.wasm",
        "hash": "sha256-bY/nqU+x+JuN8yarf2HjWbCgRNVBUR5OWbdkTEiQPdA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 41552,
        "virtualPath": "System.Net.WebSockets.Client.wasm",
        "name": "System.Net.WebSockets.Client.jie8x27jie.wasm",
        "hash": "sha256-hcsUEQgfZbT5AGf+J+VxxT7JktAKjuYmhcRIXHvr2dU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 100432,
        "virtualPath": "System.Net.WebSockets.wasm",
        "name": "System.Net.WebSockets.iy5xsomwrg.wasm",
        "hash": "sha256-lgddYQwm8Z6KK4YKpwvjVMObPCxdVfDH0LOb1iLyAok=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Net.wasm",
        "name": "System.Net.wryqif3ne3.wasm",
        "hash": "sha256-dO8wqLiMAR2IuJOQp+Z5h3cB+nzL80W21nKTsaOP5FM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Numerics.Vectors.wasm",
        "name": "System.Numerics.Vectors.iunjsgxyei.wasm",
        "hash": "sha256-emtBi/ysmUERPQNtjOY9jhgG9rUEsvTICFN/VyBsU+0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Numerics.wasm",
        "name": "System.Numerics.zjzurvvioy.wasm",
        "hash": "sha256-f1Ynv7g+Q5U5Bf5AbTTj1ZTljAGJA81fsIVqeRfwb/g=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 30800,
        "virtualPath": "System.ObjectModel.wasm",
        "name": "System.ObjectModel.o5nqx205vr.wasm",
        "hash": "sha256-RL8H9lp2odGohNrJvd0rx5EYrZESO9YzfYoe3GdTMus=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 848976,
        "virtualPath": "System.Private.DataContractSerialization.wasm",
        "name": "System.Private.DataContractSerialization.e19l9lnbf3.wasm",
        "hash": "sha256-Am43EpG7kI4G1FKbnNHeHU1x48sv51XdosLdGZTsRyU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 92240,
        "virtualPath": "System.Private.Uri.wasm",
        "name": "System.Private.Uri.5d0c3wmvxq.wasm",
        "hash": "sha256-J/CXakkSaBe41AdSaLQPt7GwHxF7JDYe0vckpg9OvAo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 144464,
        "virtualPath": "System.Private.Xml.Linq.wasm",
        "name": "System.Private.Xml.Linq.c4kf4xl9tg.wasm",
        "hash": "sha256-nEuKDLgHNXhlJT4+9JY5tCfpntoeKu/bdrl3/7ZcuEY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 3109968,
        "virtualPath": "System.Private.Xml.wasm",
        "name": "System.Private.Xml.g16yn8f551.wasm",
        "hash": "sha256-FBptS+PAAiAs8SGFsV8QcpJNgAqR8erL9XHqlF5e3Ys=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 27728,
        "virtualPath": "System.Reflection.DispatchProxy.wasm",
        "name": "System.Reflection.DispatchProxy.reur8pqpol.wasm",
        "hash": "sha256-TUHNQY13FqyMLBT7MKx3gwMsS8YURFg5dWjne6gwuKo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Reflection.Emit.ILGeneration.wasm",
        "name": "System.Reflection.Emit.ILGeneration.h4xda3m5q0.wasm",
        "hash": "sha256-8b62LTeOhUxFi0JublqZCLEVz4BTsT9/KxBkBoThpXw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Reflection.Emit.Lightweight.wasm",
        "name": "System.Reflection.Emit.Lightweight.y2ekva49hy.wasm",
        "hash": "sha256-Suto9NfrZe5tzjOh+rSj7qAYmEJSVj3G+0N0G0kldOg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 123984,
        "virtualPath": "System.Reflection.Emit.wasm",
        "name": "System.Reflection.Emit.nzzqezffr7.wasm",
        "hash": "sha256-Td2yiHjg5I3nn3kbuYw5NvfAUale5DOEThTsTF2xsQE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Reflection.Extensions.wasm",
        "name": "System.Reflection.Extensions.a9znxolffn.wasm",
        "hash": "sha256-wrxETkHOlkbfegqC4pL50bTaVb+hcWJM581dHrexhgU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 493648,
        "virtualPath": "System.Reflection.Metadata.wasm",
        "name": "System.Reflection.Metadata.uxd6ilp3lm.wasm",
        "hash": "sha256-EqKBW1ksjnR/PztDy6J16NzKYdU8A3trMDEXSedrEmM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Reflection.Primitives.wasm",
        "name": "System.Reflection.Primitives.bwyr2rv5fk.wasm",
        "hash": "sha256-lViAAnJ2e53REXgR/Q8Osti4iWfiH9dfqLjXaLgfFVg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 13904,
        "virtualPath": "System.Reflection.TypeExtensions.wasm",
        "name": "System.Reflection.TypeExtensions.st203ky52a.wasm",
        "hash": "sha256-sN6sc7hzfxyFoSuycWVbKh8bNWre4pDOtgeAGv6NGFg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Reflection.wasm",
        "name": "System.Reflection.smryl4qso7.wasm",
        "hash": "sha256-ZCWovdTx73Ya8L3Y7lfH/72S0UPAfns+MkHM4XLBm6w=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Resources.Reader.wasm",
        "name": "System.Resources.Reader.oh0j90omml.wasm",
        "hash": "sha256-PDLBJkimmf5hifWIy1yuDm8bY2GXTAYAoPDAcCTyu94=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Resources.ResourceManager.wasm",
        "name": "System.Resources.ResourceManager.14nqlbmizv.wasm",
        "hash": "sha256-gRgNyunLSGNnfIi4bvZj0CV7CHK3Nseqe5U4DAk1/X0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 16464,
        "virtualPath": "System.Resources.Writer.wasm",
        "name": "System.Resources.Writer.6yaadeukzb.wasm",
        "hash": "sha256-7lpZu2PuP3kMyB4c4HOtAijGLNcYCEUpp8yBX784aZ8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Runtime.CompilerServices.Unsafe.wasm",
        "name": "System.Runtime.CompilerServices.Unsafe.q2n3lfyl66.wasm",
        "hash": "sha256-bje60vZDMqPTGmQ48o+urBtbIqBeF5S1SNao/SwLfJs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Runtime.CompilerServices.VisualC.wasm",
        "name": "System.Runtime.CompilerServices.VisualC.n1gt33arvb.wasm",
        "hash": "sha256-eyVUrZQbrN1/Wst0ik6pJ/Pnz4OPc0/S/EjSubImV6M=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7248,
        "virtualPath": "System.Runtime.Extensions.wasm",
        "name": "System.Runtime.Extensions.euku2t1nbn.wasm",
        "hash": "sha256-+pQU4soYxX/aGafcH4365rmJ/HnlL9lNv9Gvv2TgQMk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.Handles.wasm",
        "name": "System.Runtime.Handles.r8vg47vny7.wasm",
        "hash": "sha256-1U06jwUhZZLyA019bEEZ/KPodkah2zkCMta4g890bE4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Runtime.InteropServices.RuntimeInformation.wasm",
        "name": "System.Runtime.InteropServices.RuntimeInformation.7aik8ev9vt.wasm",
        "hash": "sha256-j8lWnAGJCCswMzHmKYublvGuKKUYP4BdtWqn7fPnMOs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 53840,
        "virtualPath": "System.Runtime.InteropServices.wasm",
        "name": "System.Runtime.InteropServices.n88owauazt.wasm",
        "hash": "sha256-SdjmaAmkN3zXvnGot1SvoE3M7n/EHrWSNLVcO9XuxLQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8272,
        "virtualPath": "System.Runtime.Intrinsics.wasm",
        "name": "System.Runtime.Intrinsics.iuprospsf0.wasm",
        "hash": "sha256-ZqyURZIu/jmc4UyZzgPO7ClTi1M+frWIxVES7UB4msU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.Loader.wasm",
        "name": "System.Runtime.Loader.mtga3xbjqa.wasm",
        "hash": "sha256-VhUGT1zB3TDEbbVPV5f3wItFmG5W3gZ3dncWgOsUZ+k=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 180304,
        "virtualPath": "System.Runtime.Numerics.wasm",
        "name": "System.Runtime.Numerics.6k73zc6k5e.wasm",
        "hash": "sha256-BlxnopkflDYHz6hDkhW6UEXvNA7p7wWzWHhzwhXoBQY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 55376,
        "virtualPath": "System.Runtime.Serialization.Formatters.wasm",
        "name": "System.Runtime.Serialization.Formatters.56y9xyu25b.wasm",
        "hash": "sha256-Pf5vZ9m18yNmihzAb/h76MmjExYQGeLbsU4brHi374s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.Serialization.Json.wasm",
        "name": "System.Runtime.Serialization.Json.m9u6i5hhl0.wasm",
        "hash": "sha256-RkvhumqyypDL+GvW6tIULKHSwVD5x5Xl9QQ3K7lFNIY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12880,
        "virtualPath": "System.Runtime.Serialization.Primitives.wasm",
        "name": "System.Runtime.Serialization.Primitives.i036tca89b.wasm",
        "hash": "sha256-wuHIHIbfn3ZOk7dVKdQOybDfckYLrmIKfxHeDaMLYM0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Runtime.Serialization.Xml.wasm",
        "name": "System.Runtime.Serialization.Xml.vwsgsde0s8.wasm",
        "hash": "sha256-X8bSfeOIHv85gS9gbzxnexF6RxteHjRzQktNFlGBwP4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Runtime.Serialization.wasm",
        "name": "System.Runtime.Serialization.8snh6h3wif.wasm",
        "hash": "sha256-qGxuYo8GoWZ49KJB/tn8ix6fuQOiJhbopbsm61En9dk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 35408,
        "virtualPath": "System.Runtime.wasm",
        "name": "System.Runtime.4ylsqj88fw.wasm",
        "hash": "sha256-HGSCZBclKvlL4DtEUPvUDAnr9htlwxWgkzOemcUmGew=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 47184,
        "virtualPath": "System.Security.AccessControl.wasm",
        "name": "System.Security.AccessControl.na1wc1wbjj.wasm",
        "hash": "sha256-cUF9kSfe+MSdcbNc6S8s9h+9oLrTe8QqyRNY/udggX8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 44112,
        "virtualPath": "System.Security.Claims.wasm",
        "name": "System.Security.Claims.4qiww4nf09.wasm",
        "hash": "sha256-NPl1/MKJk7iK+swji1Fwj/K2nXdeiZUN6XW5J4Hh83k=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Security.Cryptography.Algorithms.wasm",
        "name": "System.Security.Cryptography.Algorithms.xsuke5ad0v.wasm",
        "hash": "sha256-8brmYpj54RJ9dPzGdtd27YMB5C5DFOdq5pUIjsNG2rY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Security.Cryptography.Cng.wasm",
        "name": "System.Security.Cryptography.Cng.ndxe320z8i.wasm",
        "hash": "sha256-e4tfaA5irfcscgVV4cRqaiWlBcsr0zP1faANT854sWg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Security.Cryptography.Csp.wasm",
        "name": "System.Security.Cryptography.Csp.no89tjnaev.wasm",
        "hash": "sha256-yRI1jm1MqzzqEEQSfnJJRE0jvClQRVSdWhdO+D6sCQU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.Cryptography.Encoding.wasm",
        "name": "System.Security.Cryptography.Encoding.osgg3kyud0.wasm",
        "hash": "sha256-CAxmU2PGq6NYpKX6bXtuBp7JaOfZTeGsHsN0e16Vf2Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.Cryptography.OpenSsl.wasm",
        "name": "System.Security.Cryptography.OpenSsl.4c72ule36q.wasm",
        "hash": "sha256-XHxiJSeCkN/fZp3QlWjvHt8AR5wJ92MAjOxp6NrXNMo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.Cryptography.Primitives.wasm",
        "name": "System.Security.Cryptography.Primitives.w2ggl9449l.wasm",
        "hash": "sha256-aO7XeAQi9Y9OG2RlWYfL7qEaLYFLxRG0nOHxMbqs7mA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Security.Cryptography.X509Certificates.wasm",
        "name": "System.Security.Cryptography.X509Certificates.9j290yz9ys.wasm",
        "hash": "sha256-61LusmhQGtf9t/z3T0KoicjfDJI0NVr2nhRuRkptZMk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 714320,
        "virtualPath": "System.Security.Cryptography.wasm",
        "name": "System.Security.Cryptography.i1a210nbut.wasm",
        "hash": "sha256-VnCEsMHi9UlQOh3CSSY2RjhIXIVU1hvRIIXa8iHCFew=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 27216,
        "virtualPath": "System.Security.Principal.Windows.wasm",
        "name": "System.Security.Principal.Windows.zwe20u9frn.wasm",
        "hash": "sha256-/b/64W9wB/iuGnzl/IX9DQu+BxQ8pdqFXZRwmtdRFNI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Security.Principal.wasm",
        "name": "System.Security.Principal.uuh42yjbv3.wasm",
        "hash": "sha256-mtKZLL3mHpTo38P82IZCljZP4W6iUJv24y2Jf7kWl84=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.SecureString.wasm",
        "name": "System.Security.SecureString.njfk0ojwy0.wasm",
        "hash": "sha256-sxtWMqPSk0UrJs9JfPnX3rnasrxL7T65XCCH62c9n60=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7760,
        "virtualPath": "System.Security.wasm",
        "name": "System.Security.vjk14forx6.wasm",
        "hash": "sha256-tYEVDyPk9+XTocOsidGltiVPIvUXM35vz5sZ3bHix7Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.ServiceModel.Web.wasm",
        "name": "System.ServiceModel.Web.87whrbsjnk.wasm",
        "hash": "sha256-vLuOkYeTUa+kfW0eh4FEuGztRHnTR0jw4LDYYg5iZ3I=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.ServiceProcess.wasm",
        "name": "System.ServiceProcess.31umqawihz.wasm",
        "hash": "sha256-h4PkwaJZEgAWt2tA4D+7J6nWzDYcZ9gtOhrxDHmS+2Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 731728,
        "virtualPath": "System.Text.Encoding.CodePages.wasm",
        "name": "System.Text.Encoding.CodePages.fr5b09xcqx.wasm",
        "hash": "sha256-68VRbKXyOpsWVxHWFOdpnODNmBPL7btDDRcXlj+0yXA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Text.Encoding.Extensions.wasm",
        "name": "System.Text.Encoding.Extensions.a82bzgc08i.wasm",
        "hash": "sha256-CuMnSBLcdyQ9SBG7cyzbaU618qJF9D9YZATRlPYlakw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Text.Encoding.wasm",
        "name": "System.Text.Encoding.5761jzyd1j.wasm",
        "hash": "sha256-oZRCdNardDsZU0R2N2vHwqR6tYSrhTu4mMVlRCv38FQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 55888,
        "virtualPath": "System.Text.Encodings.Web.wasm",
        "name": "System.Text.Encodings.Web.4li6ih2w4j.wasm",
        "hash": "sha256-aAZTElRBbqWFiRiEXV5xU+DzW+V7W6t8fze8Mte3bes=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 726608,
        "virtualPath": "System.Text.Json.wasm",
        "name": "System.Text.Json.wjpb7l6qic.wasm",
        "hash": "sha256-HBGKCypHHuAd3Tqb+c36iflI9eUXPwV62+p9uqyxRAM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 383568,
        "virtualPath": "System.Text.RegularExpressions.wasm",
        "name": "System.Text.RegularExpressions.t8s3ecmm5s.wasm",
        "hash": "sha256-Q/BMiHYm81Sh6kEzErPUudkQiwpAbhM1Q27MCytdrwk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 22608,
        "virtualPath": "System.Threading.AccessControl.wasm",
        "name": "System.Threading.AccessControl.f1ftqia8a6.wasm",
        "hash": "sha256-Y3NZs2gZvtA+UragAtPLgR7BlBAOqFhD0ZqoVW5VJRs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.Overlapped.wasm",
        "name": "System.Threading.Overlapped.jfb15ihe9z.wasm",
        "hash": "sha256-4dLyrO2lMvO4p/jGTGFLipbOuoE8aj7rRUz8LHQ+qWg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 175696,
        "virtualPath": "System.Threading.Tasks.Dataflow.wasm",
        "name": "System.Threading.Tasks.Dataflow.9loack8ub3.wasm",
        "hash": "sha256-/fbaS++Q35Vqlyo2ecdIJc6i+fjhKHcxYufqRtV9oi0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.Tasks.Extensions.wasm",
        "name": "System.Threading.Tasks.Extensions.68tt7cwymp.wasm",
        "hash": "sha256-yi83W3S6I/eTVFpgOFZcH418wYqdI34cm26Z2Hex7SE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 51280,
        "virtualPath": "System.Threading.Tasks.Parallel.wasm",
        "name": "System.Threading.Tasks.Parallel.2qc6rge7d8.wasm",
        "hash": "sha256-6mA2C9b/8HB8tbhwonx9Pt+CZpLAl27+lKyz2QNVtqs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Threading.Tasks.wasm",
        "name": "System.Threading.Tasks.3pytehfqvr.wasm",
        "hash": "sha256-GYn/14pQ/RfqMHi6osHpgmVnXW39xARQgYs8qje56+Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.Thread.wasm",
        "name": "System.Threading.Thread.nti1xqb4ry.wasm",
        "hash": "sha256-iy5l5eyqWtJiDfaVxhSLFAsoqooe8mL9I07H2hXxDYA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Threading.Timer.wasm",
        "name": "System.Threading.Timer.8ydtx5gkcf.wasm",
        "hash": "sha256-IB8iJXp1HlDyjMlnghStG1O1JwVcFW6uTpw+KmjeK/M=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 164432,
        "virtualPath": "System.Transactions.Local.wasm",
        "name": "System.Transactions.Local.hl6ib5y7r3.wasm",
        "hash": "sha256-5fA2m5duN5cPBOLTdK8y5V/T03koB33G2b022A46Pb0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Transactions.wasm",
        "name": "System.Transactions.rwt58gs2vh.wasm",
        "hash": "sha256-VVGfuvMaHnfmbhFUvkJS04gcTU7RRtHfuh05J8d5DAo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.ValueTuple.wasm",
        "name": "System.ValueTuple.hulil8f7e7.wasm",
        "hash": "sha256-GUTso6I4LCwRktZ2u10/7gJTKVhLq49cIB7Jk+cazpc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 19536,
        "virtualPath": "System.Web.HttpUtility.wasm",
        "name": "System.Web.HttpUtility.dfcbpx10ou.wasm",
        "hash": "sha256-qQBnXxHmBjE6pSLjETsM82sC05hM0l1uGR9R10tr7fg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Web.wasm",
        "name": "System.Web.smymmztejr.wasm",
        "hash": "sha256-1OqTnjoYagwxwd6u5DrJAdRDX3Szhijp/1XqQI2tnjw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Windows.wasm",
        "name": "System.Windows.h6lp75ofvf.wasm",
        "hash": "sha256-eRLl5R1Uw50+wQhhe5gxodLwRaaavgFpq8sJzQ2Gaas=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.Linq.wasm",
        "name": "System.Xml.Linq.x53kodyxwj.wasm",
        "hash": "sha256-BRmSig9o+ApT5LD/6TD4TzvaH1c6baPtkagIGJenXTA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11344,
        "virtualPath": "System.Xml.ReaderWriter.wasm",
        "name": "System.Xml.ReaderWriter.j1kl77a74w.wasm",
        "hash": "sha256-SWTUdR4siQ6Ju3ZLy7ww2xIfG+yYlWhiyITZH6EcNsA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Xml.Serialization.wasm",
        "name": "System.Xml.Serialization.cmdpkiv6yp.wasm",
        "hash": "sha256-zGKv9lDZI6m11NK0R7TIO+Alr9+xRmPqG+ylyztM1K4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XDocument.wasm",
        "name": "System.Xml.XDocument.8hmi9ohqyj.wasm",
        "hash": "sha256-TNtTrVEemBM8EMEB0NNOkDcGP2y+LwdJjGWVu1Sg+po=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XPath.XDocument.wasm",
        "name": "System.Xml.XPath.XDocument.9d1r7gu43t.wasm",
        "hash": "sha256-rcZUW3Du+asTpFh8nYvnAGTRXOW7hDUBnE+KtDwkYZI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XPath.wasm",
        "name": "System.Xml.XPath.3nzq2c3fgr.wasm",
        "hash": "sha256-EecKDsJcEOG359a1n6k5y/rpFSFJ5KOGS4yW+kDv654=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XmlDocument.wasm",
        "name": "System.Xml.XmlDocument.a7wf8hdr3u.wasm",
        "hash": "sha256-OjNzPb3C6DLrLVA8DLhcUMlmlMOn5SGIKzlpJAjvz64=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7248,
        "virtualPath": "System.Xml.XmlSerializer.wasm",
        "name": "System.Xml.XmlSerializer.kjs6b3ygbu.wasm",
        "hash": "sha256-AM2FPYTz2OByOgLrlNTLEB3gyjPUPL2B2ygKyGGfVfQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12880,
        "virtualPath": "System.Xml.wasm",
        "name": "System.Xml.wznjh9nbh7.wasm",
        "hash": "sha256-xFpa5HTk5IfOcXTZ41SRe+LqcMG6B6Vq1Qy/DnbcaeE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 39504,
        "virtualPath": "System.wasm",
        "name": "System.bzy1hov9x6.wasm",
        "hash": "sha256-qVffrugtmJ7flqUaA4hNbb8pSNUq1N/QzWigWY3S5+o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "WindowsBase.wasm",
        "name": "WindowsBase.cu0rwxf2vb.wasm",
        "hash": "sha256-/A5QExb9kYDMbvfHZHmBW+Fetid5AdpbEnaIaqw4cG8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 49232,
        "virtualPath": "mscorlib.wasm",
        "name": "mscorlib.5jsf777jqj.wasm",
        "hash": "sha256-MVFXOWSfsRxxY+4pv7UTYY4JkUHUyp7nnZRNx1Q4JDg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 90704,
        "virtualPath": "netstandard.wasm",
        "name": "netstandard.qs84hj5drl.wasm",
        "hash": "sha256-do373qXvDCGKEDGkpd+yk+rVC8HL9pYHbPqS24n3UPo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 26704,
        "virtualPath": "System.Console.wasm",
        "name": "System.Console.0ovthr8mwe.wasm",
        "hash": "sha256-kEIC2iFUfalfhTJbr4P4qE5+GVuLRmXPNRh5LT0esOs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 10320,
        "virtualPath": "System.Diagnostics.FileVersionInfo.wasm",
        "name": "System.Diagnostics.FileVersionInfo.z2x0q3u42n.wasm",
        "hash": "sha256-e80VezmRZld+TI34HBHpilvaYqfT4vOyCIp8Wq1sLlU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 23632,
        "virtualPath": "System.Diagnostics.Process.wasm",
        "name": "System.Diagnostics.Process.k23yhp0tc7.wasm",
        "hash": "sha256-DDmb2bEBe3wz4UJWKzPRe7+x5DtV/oyCwJoXtqD0bzc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11344,
        "virtualPath": "System.IO.FileSystem.Watcher.wasm",
        "name": "System.IO.FileSystem.Watcher.bdn8jea7mk.wasm",
        "hash": "sha256-T3PSUJdEaj5bD7ZH0cNgohTW5a3+pjd4WVA8oOsRnyc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 191568,
        "virtualPath": "BuildWorker.wasm",
        "name": "BuildWorker.3rifgta1eg.wasm",
        "hash": "sha256-UW/zJ2Z0gfzXiXHzJgJkQWEmcCRihvMzyMxIZNxv9Xw=",
        "cache": "force-cache"
      }
    ]
  },
  "debugLevel": 0,
  "globalizationMode": "invariant",
  "runtimeConfig": {
    "runtimeOptions": {
      "configProperties": {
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
        "System.Resources.UseSystemResourceKeys": false,
        "System.Runtime.Serialization.EnableUnsafeBinaryFormatterSerialization": false,
        "System.Text.Encoding.EnableUnsafeUTF7Encoding": false,
        "System.Diagnostics.StackTrace.IsLineNumberSupported": false,
        "System.Runtime.CompilerServices.RuntimeFeature.IsMultithreadingSupported": true
      }
    }
  }
}/*json-end*/);export{bo as default,po as dotnet,ho as exit};
