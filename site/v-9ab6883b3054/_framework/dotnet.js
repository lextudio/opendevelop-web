//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.

const e=()=>(async()=>{try{return new WebAssembly.Module(Uint8Array.from(atob("AGFzbQEAAAABBAFgAAADAgEAChABDgACaR9AAQMAAAsACxoL"),e=>e.codePointAt(0))),!0}catch(e){return!1}})(),o=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11])),t=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),n=Symbol.for("wasm promise_control");function r(e,o){let t=null;const r=new Promise(function(n,r){t={isDone:!1,promise:null,resolve:o=>{t.isDone||(t.isDone=!0,n(o),e&&e())},reject:e=>{t.isDone||(t.isDone=!0,r(e),o&&o())}}});t.promise=r;const s=r;return s[n]=t,{promise:s,promise_control:t}}function s(e){return e[n]}function i(e){e&&function(e){return void 0!==e[n]}(e)||We(!1,"Promise is not controllable")}const a="__mono_message__",l=["debug","log","trace","warn","info","error"],c="MONO_WASM: ";let d,u,f,m,g,p;function h(e){m=e}function b(e){if(ke.diagnosticTracing){const o="function"==typeof e?e():e;console.debug(c+o)}}function w(e,...o){console.info(c+e,...o)}function y(e,...o){console.info(e,...o)}function v(e,...o){console.warn(c+e,...o)}function _(e,...o){if(o&&o.length>0&&o[0]&&"object"==typeof o[0]){if(o[0].silent)return;if(o[0].toString)return void console.error(c+e,o[0].toString())}console.error(c+e,...o)}function A(e,o,t){return function(...n){try{let r=n[0];if(void 0===r)r="undefined";else if(null===r)r="null";else if("function"==typeof r)r=r.toString();else if("string"!=typeof r)try{r=JSON.stringify(r)}catch(e){r=r.toString()}o(t?JSON.stringify({method:e,payload:r,arguments:n.slice(1)}):[e+r,...n.slice(1)])}catch(e){f.error(`proxyConsole failed: ${e}`)}}}function x(e,o,t){u=o,m=e,f={...o};const n=`${t}/console`.replace("https://","wss://").replace("http://","ws://");d=new WebSocket(n),d.addEventListener("error",R),d.addEventListener("close",j),function(){for(const e of l)u[e]=A(`console.${e}`,E,!0)}()}function T(e){let o=30;const t=()=>{d?0==d.bufferedAmount||0==o?(e&&y(e),function(){for(const e of l)u[e]=A(`console.${e}`,f.log,!1)}(),d.removeEventListener("error",R),d.removeEventListener("close",j),d.close(1e3,e),d=void 0):(o--,globalThis.setTimeout(t,100)):e&&f&&f.log(e)};t()}function E(e){d&&d.readyState===WebSocket.OPEN?d.send(e):f.log(e)}function R(e){f.error(`[${m}] proxy console websocket error: ${e}`,e)}function j(e){f.debug(`[${m}] proxy console websocket closed: ${e}`,e)}function D(){ke.preferredIcuAsset=C(ke.config);let e="invariant"==ke.config.globalizationMode;if(!e)if(ke.preferredIcuAsset)ke.diagnosticTracing&&b("ICU data archive(s) available, disabling invariant mode");else{if("custom"===ke.config.globalizationMode||"all"===ke.config.globalizationMode||"sharded"===ke.config.globalizationMode){const e="invariant globalization mode is inactive and no ICU data archives are available";throw _(`ERROR: ${e}`),new Error(e)}ke.diagnosticTracing&&b("ICU data archive(s) not available, using invariant globalization mode"),e=!0,ke.preferredIcuAsset=null}const o="DOTNET_SYSTEM_GLOBALIZATION_INVARIANT",t=ke.config.environmentVariables;if(void 0===t[o]&&e&&(t[o]="1"),void 0===t.TZ)try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone||null;e&&(t.TZ=e)}catch(e){w("failed to detect timezone, will fallback to UTC")}}function C(e){var o;if((null===(o=e.resources)||void 0===o?void 0:o.icu)&&"invariant"!=e.globalizationMode){const o=e.applicationCulture||(Me?globalThis.navigator&&globalThis.navigator.languages&&globalThis.navigator.languages[0]:Intl.DateTimeFormat().resolvedOptions().locale);e.applicationCulture||(e.applicationCulture=o);const t=e.resources.icu;let n=null;if("custom"===e.globalizationMode){if(t.length>=1)return t[0].name}else o&&"all"!==e.globalizationMode?"sharded"===e.globalizationMode&&(n=function(e){const o=e.split("-")[0];return"en"===o||["fr","fr-FR","it","it-IT","de","de-DE","es","es-ES"].includes(e)?"icudt_EFIGS.dat":["zh","ko","ja"].includes(o)?"icudt_CJK.dat":"icudt_no_CJK.dat"}(o)):n="icudt.dat";if(n)for(let e=0;e<t.length;e++){const o=t[e];if(o.virtualPath===n)return o.name}}return e.globalizationMode="invariant",null}(new Date).valueOf();const M=class{constructor(e){this.url=e}toString(){return this.url}};async function S(e){if(Se&&"function"!=typeof globalThis.atob){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";globalThis.atob=o=>{const t=String(o).replace(/=+$/,"");let n="";for(let o=0,r=0,s=0;s<t.length;s++){const i=e.indexOf(t.charAt(s));-1!==i&&(r=o%4?64*r+i:i,o++%4&&(n+=String.fromCharCode(255&r>>(-2*o&6))))}return n}}if(Re){const e=await import(/*! webpackIgnore: true */"process"),o=14;if(e.versions.node.split(".")[0]<o)throw new Error(`NodeJS at '${e.execPath}' has too low version '${e.versions.node}', please use at least ${o}.`)}const o=/*! webpackIgnore: true */import.meta.url,t=o.indexOf("?");var n;if(t>0&&(ke.modulesUniqueQuery=o.substring(t)),ke.scriptUrl=o.replace(/\\/g,"/").replace(/[?#].*/,""),ke.scriptDirectory=(n=ke.scriptUrl).slice(0,n.lastIndexOf("/"))+"/",ke.locateFile=e=>"URL"in globalThis&&globalThis.URL!==M?new URL(e,ke.scriptDirectory).toString():I(e)?e:ke.scriptDirectory+e,ke.fetch_like=U,ke.out=console.log,ke.err=console.error,ke.onDownloadResourceProgress=e.onDownloadResourceProgress,Me&&globalThis.navigator){const e=globalThis.navigator,o=e.userAgentData&&e.userAgentData.brands;o&&o.length>0?ke.isChromium=o.some(e=>"Google Chrome"===e.brand||"Microsoft Edge"===e.brand||"Chromium"===e.brand):e.userAgent&&(ke.isChromium=e.userAgent.includes("Chrome"),ke.isFirefox=e.userAgent.includes("Firefox"))}void 0===globalThis.URL&&(globalThis.URL=M)}async function U(e,o){try{const t="function"==typeof globalThis.fetch;if(Re){const n=e.startsWith("file://");if(!n&&t)return globalThis.fetch(e,o||{credentials:"same-origin"});g||(p=await import(/*! webpackIgnore: true */"url"),g=await import(/*! webpackIgnore: true */"fs")),n&&(e=p.fileURLToPath(e));const r=await g.promises.readFile(e);return{ok:!0,headers:{length:0,get:()=>null},url:e,arrayBuffer:()=>r,json:()=>JSON.parse(r),text:()=>{throw new Error("NotImplementedException")}}}if(t)return globalThis.fetch(e,o||{credentials:"same-origin"});if("function"==typeof read)return{ok:!0,url:e,headers:{length:0,get:()=>null},arrayBuffer:()=>new Uint8Array(read(e,"binary")),json:()=>JSON.parse(read(e,"utf8")),text:()=>read(e,"utf8")}}catch(o){return{ok:!1,url:e,status:500,headers:{length:0,get:()=>null},statusText:"ERR28: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o},text:()=>{throw o}}}throw new Error("No fetch implementation available")}const P=/^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,k=/[a-zA-Z]:[\\/]/;function I(e){return Re||Se?e.startsWith("/")||e.startsWith("\\")||-1!==e.indexOf("///")||k.test(e):P.test(e)}let O,$=0;const L=[],N=[],z=new Map,F={"js-module-runtime":!0,"js-module-dotnet":!0,"js-module-native":!0,"js-module-diagnostics":!0},W={...F,"js-module-library-initializer":!0},V={...F,dotnetwasm:!0,heap:!0,manifest:!0},B={...W,manifest:!0},J={...W,dotnetwasm:!0},H={dotnetwasm:!0,symbols:!0},Q={...W,dotnetwasm:!0,symbols:!0},q={symbols:!0};function G(e){return!("icu"==e.behavior&&e.name!=ke.preferredIcuAsset)}function Z(e,o,t){null!=o||(o=[]),We(1==o.length,`Expect to have one ${t} asset in resources`);const n=o[0];return n.behavior=t,K(n),e.push(n),n}function K(e){V[e.behavior]&&z.set(e.behavior,e)}function X(e){We(V[e],`Unknown single asset behavior ${e}`);const o=z.get(e);if(o&&!o.resolvedUrl)if(o.resolvedUrl=ke.locateFile(o.name),F[o.behavior]){const e=me(o);e?("string"!=typeof e&&We(!1,"loadBootResource response for 'dotnetjs' type should be a URL string"),o.resolvedUrl=e):o.resolvedUrl=le(o.resolvedUrl,o.behavior)}else if("dotnetwasm"!==o.behavior)throw new Error(`Unknown single asset behavior ${e}`);return o}function Y(e){const o=X(e);return We(o,`Single asset for ${e} not found`),o}let ee=!1;async function oe(){if(!ee){ee=!0,ke.diagnosticTracing&&b("mono_download_assets");try{const e=[],o=[],t=(e,o)=>{!Q[e.behavior]&&G(e)&&ke.expected_instantiated_assets_count++,!J[e.behavior]&&G(e)&&(ke.expected_downloaded_assets_count++,o.push(se(e)))};for(const o of L)t(o,e);for(const e of N)t(e,o);ke.allDownloadsQueued.promise_control.resolve(),Promise.all([...e,...o]).then(()=>{ke.allDownloadsFinished.promise_control.resolve()}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e}),await ke.runtimeModuleLoaded.promise;const n=async e=>{const o=await e;if(H[o.behavior])return"symbols"===o.behavior&&(await Pe.instantiate_symbols_asset(o),ge(o)),void++ke.actual_downloaded_assets_count;if(o.buffer){if(!Q[o.behavior]){o.buffer&&"object"==typeof o.buffer||We(!1,"asset buffer must be array-like or buffer-like or promise of these"),"string"!=typeof o.resolvedUrl&&We(!1,"resolvedUrl must be string");const e=o.resolvedUrl,t=await o.buffer,n=new Uint8Array(t);ge(o),await Pe.beforeOnRuntimeInitialized.promise,await Pe.afterInstantiateWasm.promise,Pe.instantiate_asset(o,e,n)}}else o.isOptional||We(!1,"Expected asset to have the downloaded buffer"),!J[o.behavior]&&G(o)&&ke.expected_downloaded_assets_count--,!Q[o.behavior]&&G(o)&&ke.expected_instantiated_assets_count--},r=[],s=[];for(const o of e)r.push(n(o));for(const e of o)s.push(n(e));Promise.all(r).then(()=>{Ce||Pe.coreAssetsInMemory.promise_control.resolve()}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e}),Promise.all(s).then(async()=>{Ce||(await Pe.coreAssetsInMemory.promise,Pe.allAssetsInMemory.promise_control.resolve())}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e})}catch(e){throw ke.err("Error in mono_download_assets: "+e),e}}}let te=!1;function ne(){if(te)return;te=!0;const e=ke.config,o=[];if(e.assets)for(const o of e.assets)"object"!=typeof o&&We(!1,`asset must be object, it was ${typeof o} : ${o}`),"string"!=typeof o.behavior&&We(!1,"asset behavior must be known string"),"string"!=typeof o.name&&We(!1,"asset name must be string"),o.resolvedUrl&&"string"!=typeof o.resolvedUrl&&We(!1,"asset resolvedUrl could be string"),o.hash&&"string"!=typeof o.hash&&We(!1,"asset resolvedUrl could be string"),o.pendingDownload&&"object"!=typeof o.pendingDownload&&We(!1,"asset pendingDownload could be object"),o.isCore?L.push(o):N.push(o),K(o);else if(e.resources){const t=e.resources;t.wasmNative||We(!1,"resources.wasmNative must be defined"),t.jsModuleNative||We(!1,"resources.jsModuleNative must be defined"),t.jsModuleRuntime||We(!1,"resources.jsModuleRuntime must be defined"),Z(N,t.wasmNative,"dotnetwasm"),Z(o,t.jsModuleNative,"js-module-native"),Z(o,t.jsModuleRuntime,"js-module-runtime"),t.jsModuleDiagnostics&&Z(o,t.jsModuleDiagnostics,"js-module-diagnostics");const n=(e,o,t)=>{const n=e;n.behavior=o,t?(n.isCore=!0,L.push(n)):N.push(n)};if(t.coreAssembly)for(let e=0;e<t.coreAssembly.length;e++)n(t.coreAssembly[e],"assembly",!0);if(t.assembly)for(let e=0;e<t.assembly.length;e++)n(t.assembly[e],"assembly",!t.coreAssembly);if(0!=e.debugLevel&&ke.isDebuggingSupported()){if(t.corePdb)for(let e=0;e<t.corePdb.length;e++)n(t.corePdb[e],"pdb",!0);if(t.pdb)for(let e=0;e<t.pdb.length;e++)n(t.pdb[e],"pdb",!t.corePdb)}if(e.loadAllSatelliteResources&&t.satelliteResources)for(const e in t.satelliteResources)for(let o=0;o<t.satelliteResources[e].length;o++){const r=t.satelliteResources[e][o];r.culture=e,n(r,"resource",!t.coreAssembly)}if(t.coreVfs)for(let e=0;e<t.coreVfs.length;e++)n(t.coreVfs[e],"vfs",!0);if(t.vfs)for(let e=0;e<t.vfs.length;e++)n(t.vfs[e],"vfs",!t.coreVfs);const r=C(e);if(r&&t.icu)for(let e=0;e<t.icu.length;e++){const o=t.icu[e];o.name===r&&n(o,"icu",!1)}if(t.wasmSymbols)for(let e=0;e<t.wasmSymbols.length;e++)n(t.wasmSymbols[e],"symbols",!1)}if(e.appsettings)for(let o=0;o<e.appsettings.length;o++){const t=e.appsettings[o],n=pe(t);"appsettings.json"!==n&&n!==`appsettings.${e.applicationEnvironment}.json`||N.push({name:t,behavior:"vfs",cache:"no-cache",useCredentials:!0})}e.assets=[...L,...N,...o]}async function re(e){const o=await se(e);return await o.pendingDownloadInternal.response,o.buffer}async function se(e){try{return await ie(e)}catch(o){if(!ke.enableDownloadRetry)throw o;if(Se||Re)throw o;if(e.pendingDownload&&e.pendingDownloadInternal==e.pendingDownload)throw o;if(e.resolvedUrl&&-1!=e.resolvedUrl.indexOf("file://"))throw o;const t="force-cache"===e.cache;if(o&&404==o.status&&!t)throw o;t&&(e.cache="reload"),e.pendingDownloadInternal=void 0,await ke.allDownloadsQueued.promise;try{return ke.diagnosticTracing&&b(`Retrying download '${e.name}'`),await ie(e)}catch(o){if(t&&o instanceof Error&&"status"in o&&404===o.status)throw o;return e.pendingDownloadInternal=void 0,await new Promise(e=>globalThis.setTimeout(e,100)),ke.diagnosticTracing&&b(`Retrying download (2) '${e.name}' after delay`),await ie(e)}}}async function ie(e){for(;O;)await O.promise;try{++$,$==ke.maxParallelDownloads&&(ke.diagnosticTracing&&b("Throttling further parallel downloads"),O=r());const o=await async function(e){if(e.pendingDownload&&(e.pendingDownloadInternal=e.pendingDownload),e.pendingDownloadInternal&&e.pendingDownloadInternal.response)return e.pendingDownloadInternal.response;if(e.buffer){const o=await e.buffer;return e.resolvedUrl||(e.resolvedUrl="undefined://"+e.name),e.pendingDownloadInternal={url:e.resolvedUrl,name:e.name,response:Promise.resolve({ok:!0,arrayBuffer:()=>o,json:()=>JSON.parse(new TextDecoder("utf-8").decode(o)),text:()=>new TextDecoder("utf-8").decode(o),headers:{get:()=>{}}})},e.pendingDownloadInternal.response}const o=e.loadRemote&&ke.config.remoteSources?ke.config.remoteSources:[""];let t;for(let n of o){n=n.trim(),"./"===n&&(n="");const o=ae(e,n);e.name===o?ke.diagnosticTracing&&b(`Attempting to download '${o}'`):ke.diagnosticTracing&&b(`Attempting to download '${o}' for ${e.name}`);try{e.resolvedUrl=o;const n=ue(e);if(e.pendingDownloadInternal=n,t=await n.response,!t||!t.ok)continue;return t}catch(e){t||(t={ok:!1,url:o,status:0,statusText:""+e});continue}}const n=e.isOptional||e.name.match(/\.pdb$/)&&ke.config.ignorePdbLoadErrors;if(t||We(!1,`Response undefined ${e.name}`),!n){const o=new Error(`download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`);throw o.status=t.status,o}w(`optional download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`)}(e);if(!o)return e;const t=("force-cache"===e.cache||"reload"===e.cache)&&"vfs"!==e.behavior&&"symbols"!==e.behavior;if(t&&"0"===o.headers.get("Content-Length"))throw new Error(`Failed to load resource '${e.name}': empty response`);if(H[e.behavior])return e;const n=await o.arrayBuffer();if(t&&0===n.byteLength)throw new Error(`Failed to load resource '${e.name}': empty response`);return e.buffer=n,++ke.actual_downloaded_assets_count,e}finally{if(--$,O&&$==ke.maxParallelDownloads-1){ke.diagnosticTracing&&b("Resuming more parallel downloads");const e=O;O=void 0,e.promise_control.resolve()}}}function ae(e,o){let t;return null==o&&We(!1,`sourcePrefix must be provided for ${e.name}`),e.resolvedUrl?t=e.resolvedUrl:(t=""===o?"assembly"===e.behavior||"pdb"===e.behavior?e.name:"resource"===e.behavior&&e.culture&&""!==e.culture?`${e.culture}/${e.name}`:e.name:o+e.name,t=le(ke.locateFile(t),e.behavior)),t&&"string"==typeof t||We(!1,"attemptUrl need to be path or url string"),t}function le(e,o){return ke.modulesUniqueQuery&&B[o]&&(e+=ke.modulesUniqueQuery),e}const ce=new Set,de=new Set;function ue(e){try{e.resolvedUrl||We(!1,"Request's resolvedUrl must be set");const o=function(e){let o=e.resolvedUrl;if(ke.loadBootResource){const t=me(e);if(t instanceof Promise)return t;"string"==typeof t&&(o=t)}const t={};return e.cache?t.cache=e.cache:ke.config.disableNoCacheFetch||(t.cache="no-cache"),e.useCredentials?t.credentials="include":!ke.config.disableIntegrityCheck&&e.hash&&(t.integrity=e.hash),ke.fetch_like(o,t)}(e),t={name:e.name,url:e.resolvedUrl,response:o};return de.add(e.name),t.response=t.response.then(o=>{var t;return ce.has(e.name)||("assembly"==e.behavior&&ke.loadedAssemblies.push(e.name),null===(t=ke.onDownloadResourceProgress)||void 0===t||t.call(ke,ce.size+1,de.size),ce.add(e.name)),o}),t}catch(o){const t={ok:!1,url:e.resolvedUrl,status:500,statusText:"ERR29: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o}};return{name:e.name,url:e.resolvedUrl,response:Promise.resolve(t)}}}const fe={resource:"assembly",assembly:"assembly",pdb:"pdb",icu:"globalization",vfs:"configuration",manifest:"manifest",dotnetwasm:"dotnetwasm","js-module-dotnet":"dotnetjs","js-module-native":"dotnetjs","js-module-runtime":"dotnetjs"};function me(e){var o;if(ke.loadBootResource){const t=null!==(o=e.hash)&&void 0!==o?o:"",n=e.resolvedUrl,r=fe[e.behavior];if(r){const o=ke.loadBootResource(r,e.name,n,t,e.behavior);return"string"==typeof o?function(e){return"string"!=typeof e&&We(!1,"url must be a string"),!I(e)&&0!==e.indexOf("./")&&0!==e.indexOf("../")&&globalThis.URL&&globalThis.document&&globalThis.document.baseURI&&(e=new URL(e,globalThis.document.baseURI).toString()),e}(o):o}}}function ge(e){e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null}function pe(e){let o=e.lastIndexOf("/");return o>=0&&o++,e.substring(o)}async function he(e){e&&await Promise.all((null!=e?e:[]).map(e=>async function(e){try{const o=e.name;if(!e.moduleExports){const t=le(ke.locateFile(o),"js-module-library-initializer");ke.diagnosticTracing&&b(`Attempting to import '${t}' for ${e}`),e.moduleExports=await import(/*! webpackIgnore: true */t)}ke.libraryInitializers.push({scriptName:o,exports:e.moduleExports})}catch(o){v(`Failed to import library initializer '${e}': ${o}`)}}(e)))}async function be(e,o){if(!ke.libraryInitializers)return;const t=[];for(let n=0;n<ke.libraryInitializers.length;n++){const r=ke.libraryInitializers[n];r.exports[e]&&t.push(we(r.scriptName,e,()=>r.exports[e](...o)))}await Promise.all(t)}async function we(e,o,t){try{await t()}catch(t){throw v(`Failed to invoke '${o}' on library initializer '${e}': ${t}`),Xe(1,t),t}}function ye(e,o){if(e===o)return e;const t={...o};return void 0!==t.assets&&t.assets!==e.assets&&(t.assets=[...e.assets||[],...t.assets||[]]),void 0!==t.resources&&(t.resources=_e(e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[]},t.resources)),void 0!==t.environmentVariables&&(t.environmentVariables={...e.environmentVariables||{},...t.environmentVariables||{}}),void 0!==t.runtimeOptions&&t.runtimeOptions!==e.runtimeOptions&&(t.runtimeOptions=[...e.runtimeOptions||[],...t.runtimeOptions||[]]),Object.assign(e,t)}function ve(e,o){if(e===o)return e;const t={...o};return t.config&&(e.config||(e.config={}),t.config=ye(e.config,t.config)),Object.assign(e,t)}function _e(e,o){if(e===o)return e;const t={...o};return void 0!==t.coreAssembly&&(t.coreAssembly=[...e.coreAssembly||[],...t.coreAssembly||[]]),void 0!==t.assembly&&(t.assembly=[...e.assembly||[],...t.assembly||[]]),void 0!==t.lazyAssembly&&(t.lazyAssembly=[...e.lazyAssembly||[],...t.lazyAssembly||[]]),void 0!==t.corePdb&&(t.corePdb=[...e.corePdb||[],...t.corePdb||[]]),void 0!==t.pdb&&(t.pdb=[...e.pdb||[],...t.pdb||[]]),void 0!==t.jsModuleNative&&(t.jsModuleNative=[...e.jsModuleNative||[],...t.jsModuleNative||[]]),void 0!==t.jsModuleDiagnostics&&(t.jsModuleDiagnostics=[...e.jsModuleDiagnostics||[],...t.jsModuleDiagnostics||[]]),void 0!==t.jsModuleRuntime&&(t.jsModuleRuntime=[...e.jsModuleRuntime||[],...t.jsModuleRuntime||[]]),void 0!==t.wasmSymbols&&(t.wasmSymbols=[...e.wasmSymbols||[],...t.wasmSymbols||[]]),void 0!==t.wasmNative&&(t.wasmNative=[...e.wasmNative||[],...t.wasmNative||[]]),void 0!==t.icu&&(t.icu=[...e.icu||[],...t.icu||[]]),void 0!==t.satelliteResources&&(t.satelliteResources=function(e,o){if(e===o)return e;for(const t in o)e[t]=[...e[t]||[],...o[t]||[]];return e}(e.satelliteResources||{},t.satelliteResources||{})),void 0!==t.modulesAfterConfigLoaded&&(t.modulesAfterConfigLoaded=[...e.modulesAfterConfigLoaded||[],...t.modulesAfterConfigLoaded||[]]),void 0!==t.modulesAfterRuntimeReady&&(t.modulesAfterRuntimeReady=[...e.modulesAfterRuntimeReady||[],...t.modulesAfterRuntimeReady||[]]),void 0!==t.extensions&&(t.extensions={...e.extensions||{},...t.extensions||{}}),void 0!==t.vfs&&(t.vfs=[...e.vfs||[],...t.vfs||[]]),Object.assign(e,t)}function Ae(){const e=ke.config;if(e.environmentVariables=e.environmentVariables||{},e.runtimeOptions=e.runtimeOptions||[],e.resources=e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[],vfs:[],satelliteResources:{}},e.assets){ke.diagnosticTracing&&b("config.assets is deprecated, use config.resources instead");for(const o of e.assets){const t={};switch(o.behavior){case"assembly":t.assembly=[o];break;case"pdb":t.pdb=[o];break;case"resource":t.satelliteResources={},t.satelliteResources[o.culture]=[o];break;case"icu":t.icu=[o];break;case"symbols":t.wasmSymbols=[o];break;case"vfs":t.vfs=[o];break;case"dotnetwasm":t.wasmNative=[o];break;case"js-module-runtime":t.jsModuleRuntime=[o];break;case"js-module-native":t.jsModuleNative=[o];break;case"js-module-diagnostics":t.jsModuleDiagnostics=[o];break;case"js-module-dotnet":break;default:throw new Error(`Unexpected behavior ${o.behavior} of asset ${o.name}`)}_e(e.resources,t)}}e.debugLevel,void 0===e.virtualWorkingDirectory&&(e.virtualWorkingDirectory=Ue),e.applicationEnvironment||(e.applicationEnvironment="Production"),e.applicationCulture&&(e.environmentVariables.LANG=`${e.applicationCulture}.UTF-8`),Pe.diagnosticTracing=ke.diagnosticTracing=!!e.diagnosticTracing,Pe.waitForDebugger=e.waitForDebugger,ke.maxParallelDownloads=e.maxParallelDownloads||ke.maxParallelDownloads,ke.enableDownloadRetry=void 0!==e.enableDownloadRetry?e.enableDownloadRetry:ke.enableDownloadRetry}let xe=!1;async function Te(e){var o;if(xe)await ke.afterConfigLoaded.promise;else try{if(xe=!0,Ae(),await he(null===(o=ke.config.resources)||void 0===o?void 0:o.modulesAfterConfigLoaded),await be("onRuntimeConfigLoaded",[ke.config]),e.onConfigLoaded)try{await e.onConfigLoaded(ke.config,Oe),Ae()}catch(e){throw _("onConfigLoaded() failed",e),e}Ae(),ke.afterConfigLoaded.promise_control.resolve(ke.config)}catch(o){const t=`Failed to initialize config ${o} ${null==o?void 0:o.stack}`;throw ke.config=e.config=Object.assign(ke.config,{message:t,error:o,isError:!0}),Xe(1,new Error(t)),o}}function Ee(){return!!globalThis.navigator&&(ke.isChromium||ke.isFirefox)}"function"==typeof importScripts&&(globalThis.dotnetSidecar=!0);const Re="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,je="function"==typeof importScripts,De=je&&"undefined"!=typeof dotnetSidecar,Ce=je&&!De,Me="object"==typeof window||je&&!Re,Se=!Me&&!Re,Ue="/";let Pe={},ke={},Ie={},Oe={},$e={},Le=!1;const Ne={},ze={config:Ne},Fe={mono:{},binding:{},internal:$e,module:ze,loaderHelpers:ke,runtimeHelpers:Pe,diagnosticHelpers:Ie,api:Oe};function We(e,o){if(e)return;const t="Assert failed: "+("function"==typeof o?o():o),n=new Error(t);_(t,n),Pe.nativeAbort(n)}function Ve(){return void 0!==ke.exitCode}function Be(){return Pe.runtimeReady&&!Ve()}function Je(){Ve()&&We(!1,`.NET runtime already exited with ${ke.exitCode} ${ke.exitReason}. You can use dotnet.runMain() which doesn't exit the runtime.`),Pe.runtimeReady||We(!1,".NET runtime didn't start yet. Please call dotnet.create() first.")}function He(){Me&&(globalThis.addEventListener("unhandledrejection",eo),globalThis.addEventListener("error",oo))}let Qe,qe;function Ge(){Qe=ze.onAbort,qe=ze.onExit,ze.onAbort=Ke,ze.onExit=Ze}function Ze(e){qe&&qe(e),Xe(e,ke.exitReason)}function Ke(e){Qe&&Qe(e||ke.exitReason),Xe(1,e||ke.exitReason)}function Xe(e,o){var t;const n=o&&"object"==typeof o;e=n&&"number"==typeof o.status?o.status:void 0===e?-1:e;const r=n&&"string"==typeof o.message?o.message:""+o;(o=n?o:Pe.ExitStatus?function(e,o){const t=new Pe.ExitStatus(e);return t.message=o,t.toString=()=>o,t}(e,r):new Error("Exit with code "+e+" "+r)).status=e,o.message||(o.message=r);const s=""+(o.stack||(new Error).stack);try{Object.defineProperty(o,"stack",{get:()=>s})}catch(e){}const i=!!o.silent;if(o.silent=!0,Ve())ke.diagnosticTracing&&b("mono_exit called after exit");else{try{ze.onAbort==Ke&&(ze.onAbort=Qe),ze.onExit==Ze&&(ze.onExit=qe),Me&&(globalThis.removeEventListener("unhandledrejection",eo),globalThis.removeEventListener("error",oo)),Pe.runtimeReady?(Pe.jiterpreter_dump_stats&&Pe.jiterpreter_dump_stats(!1),0===e&&(null===(t=ke.config)||void 0===t?void 0:t.interopCleanupOnExit)&&Pe.forceDisposeProxies(!0,!0)):(ke.diagnosticTracing&&b(`abort_startup, reason: ${o}`),function(e){ke.allDownloadsQueued.promise_control.reject(e),ke.allDownloadsFinished.promise_control.reject(e),ke.afterConfigLoaded.promise_control.reject(e),ke.wasmCompilePromise.promise_control.reject(e),ke.runtimeModuleLoaded.promise_control.reject(e),Pe.dotnetReady&&(Pe.dotnetReady.promise_control.reject(e),Pe.afterInstantiateWasm.promise_control.reject(e),Pe.afterPreRun.promise_control.reject(e),Pe.beforeOnRuntimeInitialized.promise_control.reject(e),Pe.afterOnRuntimeInitialized.promise_control.reject(e),Pe.afterPostRun.promise_control.reject(e))}(o))}catch(e){v("mono_exit A failed",e)}try{i||(function(e,o){if(0!==e&&o){const e=Pe.ExitStatus&&o instanceof Pe.ExitStatus?b:_;"string"==typeof o?e(o):(void 0===o.stack&&(o.stack=(new Error).stack+""),o.message?e(Pe.stringify_as_error_with_stack?Pe.stringify_as_error_with_stack(o.message+"\n"+o.stack):o.message+"\n"+o.stack):e(JSON.stringify(o)))}!Ce&&ke.config&&(ke.config.logExitCode?ke.config.forwardConsole?T("WASM EXIT "+e):y("WASM EXIT "+e):ke.config.forwardConsole&&T())}(e,o),function(e){if(Me&&!Ce&&ke.config&&ke.config.appendElementOnExit&&document){const o=document.createElement("label");o.id="tests_done",0!==e&&(o.style.background="red"),o.innerHTML=""+e,document.body.appendChild(o)}}(e))}catch(e){v("mono_exit B failed",e)}ke.exitCode=e,ke.exitReason||(ke.exitReason=o),!Ce&&Pe.runtimeReady&&ze.runtimeKeepalivePop()}if(ke.config&&ke.config.asyncFlushOnExit&&0===e)throw(async()=>{try{await async function(){if(Re)try{const e=await import(/*! webpackIgnore: true */"process"),o=e=>new Promise((o,t)=>{e.on("error",t),e.end("","utf8",o)}),t=o(e.stderr),n=o(e.stdout);let r;const s=new Promise(e=>{r=setTimeout(()=>e("timeout"),1e3)});await Promise.race([Promise.all([n,t]),s]),clearTimeout(r)}catch(e){_(`flushing std* streams failed: ${e}`)}}()}finally{Ye(e,o)}})(),o;Ye(e,o)}function Ye(e,o){if(Pe.runtimeReady&&Pe.nativeExit)try{Pe.nativeExit(e)}catch(e){!Pe.ExitStatus||e instanceof Pe.ExitStatus||v("set_exit_code_and_quit_now failed: "+e.toString())}if(0!==e||!Me)throw Re?process.exit(e):Pe.quit&&Pe.quit(e,o),o}function eo(e){to(e,e.reason,"rejection")}function oo(e){to(e,e.error,"error")}function to(e,o,t){e.preventDefault();try{o||(o=new Error("Unhandled "+t)),void 0===o.stack&&(o.stack=(new Error).stack),o.stack=o.stack+"",o.silent||(_("Unhandled error:",o),Xe(1,o))}catch(e){}}!function(n){if(Le)throw new Error("Loader module already loaded");Le=!0,Pe=n.runtimeHelpers,ke=n.loaderHelpers,Ie=n.diagnosticHelpers,Oe=n.api,$e=n.internal,Object.assign(Oe,{INTERNAL:$e,invokeLibraryInitializers:be}),Object.assign(n.module,{config:ye(Ne,{environmentVariables:{}})});const a={mono_wasm_bindings_is_ready:!1,config:n.module.config,diagnosticTracing:!1,nativeAbort:e=>{throw e||new Error("abort")},nativeExit:e=>{throw new Error("exit:"+e)}},l={gitHash:"d203efbcc95e6e682202de9bfe890a1bfd20a3f9",config:n.module.config,diagnosticTracing:!1,maxParallelDownloads:16,enableDownloadRetry:!0,_loaded_files:[],loadedFiles:[],loadedAssemblies:[],libraryInitializers:[],workerNextNumber:1,actual_downloaded_assets_count:0,actual_instantiated_assets_count:0,expected_downloaded_assets_count:0,expected_instantiated_assets_count:0,afterConfigLoaded:r(),allDownloadsQueued:r(),allDownloadsFinished:r(),wasmCompilePromise:r(),runtimeModuleLoaded:r(),loadingWorkers:r(),is_exited:Ve,is_runtime_running:Be,assert_runtime_running:Je,mono_exit:Xe,createPromiseController:r,getPromiseController:s,assertIsControllablePromise:i,mono_download_assets:oe,resolve_single_asset_path:Y,setup_proxy_console:x,set_thread_prefix:h,installUnhandledErrorHandler:He,retrieve_asset_download:re,invokeLibraryInitializers:be,isDebuggingSupported:Ee,exceptionsFinal:e,simd:t,relaxedSimd:o};Object.assign(Pe,a),Object.assign(ke,l)}(Fe);let no,ro,so,io=!1,ao=!1;async function lo(e){if(!ao){if(ao=!0,Me&&ke.config.forwardConsole&&void 0!==globalThis.WebSocket&&x("main",globalThis.console,globalThis.location.origin),ze||We(!1,"Null moduleConfig"),ke.config||We(!1,"Null moduleConfig.config"),"function"==typeof e){const o=e(Fe.api);if(o.ready)throw new Error("Module.ready couldn't be redefined.");Object.assign(ze,o),ve(ze,o)}else{if("object"!=typeof e)throw new Error("Can't use moduleFactory callback of createDotnetRuntime function.");ve(ze,e)}await S(ze)}}async function co(e){return await lo(e),ke.config.exitOnUnhandledError&&He(),Ge(),async function(){var e;await Te(ze),ne();const o=uo();(async function(){try{const e=Y("dotnetwasm");await se(e),e&&e.pendingDownloadInternal&&e.pendingDownloadInternal.response||We(!1,"Can't load dotnet.native.wasm");const o=await e.pendingDownloadInternal.response,t=o.headers&&o.headers.get?o.headers.get("Content-Type"):void 0;let n;if("function"==typeof WebAssembly.compileStreaming&&"application/wasm"===t)n=await WebAssembly.compileStreaming(o);else{Me&&"application/wasm"!==t&&v('WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.');const e=await o.arrayBuffer();ke.diagnosticTracing&&b("instantiate_wasm_module buffered"),n=Se?await Promise.resolve(new WebAssembly.Module(e)):await WebAssembly.compile(e)}e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null,ke.wasmCompilePromise.promise_control.resolve(n)}catch(e){ke.wasmCompilePromise.promise_control.reject(e)}})(),setTimeout(async()=>{try{D(),await oe()}catch(e){Xe(1,e)}},0);const t=await Promise.all(o);return await fo(t),await Pe.dotnetReady.promise,await he(null===(e=ke.config.resources)||void 0===e?void 0:e.modulesAfterRuntimeReady),await be("onRuntimeReady",[Fe.api]),Oe}()}function uo(){const e=Y("js-module-runtime"),o=Y("js-module-native");if(no&&ro)return[no,ro,so];"object"==typeof e.moduleExports?no=e.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),no=import(/*! webpackIgnore: true */e.resolvedUrl)),"object"==typeof o.moduleExports?ro=o.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${o.resolvedUrl}' for ${o.name}`),ro=import(/*! webpackIgnore: true */o.resolvedUrl));const t=X("js-module-diagnostics");return t&&("object"==typeof t.moduleExports?so=t.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),so=import(/*! webpackIgnore: true */t.resolvedUrl))),[no,ro,so]}async function fo(e){const{initializeExports:o,initializeReplacements:t,configureRuntimeStartup:n,configureEmscriptenStartup:r,configureWorkerStartup:s,setRuntimeGlobals:i,passEmscriptenInternals:a}=e[0],{default:l}=e[1],c=e[2];i(Fe),o(Fe),c&&c.setRuntimeGlobals(Fe),await n(ze),ke.runtimeModuleLoaded.promise_control.resolve(),l(()=>(Object.assign(ze,{__dotnet_runtime:{initializeReplacements:t,configureEmscriptenStartup:r,configureWorkerStartup:s,passEmscriptenInternals:a}}),ze)).catch(e=>{if(e.message&&e.message.toLowerCase().includes("out of memory"))throw new Error(".NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize.");throw e})}Ce&&async function(){(function(){const e=new MessageChannel,o=e.port1,t=e.port2;o.addEventListener("message",e=>{!function(e){const o=JSON.parse(e.config),t=JSON.parse(e.monoThreadInfo);ze.config=o,ze.wasmModule=e.wasmModule,ze.wasmMemory=e.wasmMemory,ze.handlers=e.handlers,io?ke.diagnosticTracing&&b("mono config already received"):(ye(ke.config,o),Pe.monoThreadInfo=t,Ae(),ke.diagnosticTracing&&b("mono config received"),io=!0,ke.afterConfigLoaded.promise_control.resolve(ke.config),Me&&o.forwardConsole&&void 0!==globalThis.WebSocket&&ke.setup_proxy_console("worker-idle",console,globalThis.location.origin))}(e.data),o.close(),t.close()},{once:!0}),o.start(),self.postMessage({[a]:{monoCmd:"preload",port:t}},[t])})(),await ke.afterConfigLoaded.promise,function(){const e=ke.config;e.assets||We(!1,"config.assets must be defined");for(const o of e.assets)K(o),q[o.behavior]&&N.push(o)}();const e=uo(),o=await Promise.all(e);return globalThis.name="em-pthread",await fo(o),ke.config.exitOnUnhandledError&&He(),Ge(),Me&&ke.config.forwardConsole&&void 0!==globalThis.WebSocket&&x("main",globalThis.console,globalThis.location.origin),await S(ze),await oe(),self.dispatchEvent(new MessageEvent("message",{data:{cmd:1,handlers:ze.handlers,wasmMemory:ze.wasmMemory,wasmModule:ze.wasmModule}})),ze}().catch(e=>Xe(1,e));const mo=new class{withModuleConfig(e){try{return ve(ze,e),this}catch(e){throw Xe(1,e),e}}withInterpreterPgo(e,o){try{return ye(Ne,{interpreterPgo:e,interpreterPgoSaveDelay:o}),Ne.runtimeOptions?Ne.runtimeOptions.push("--interp-pgo-recording"):Ne.runtimeOptions=["--interp-pgo-recording"],this}catch(e){throw Xe(1,e),e}}withConfig(e){try{return ye(Ne,e),this}catch(e){throw Xe(1,e),e}}withConfigSrc(e){return this}withVirtualWorkingDirectory(e){try{return e&&"string"==typeof e||We(!1,"must be directory path"),ye(Ne,{virtualWorkingDirectory:e}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariable(e,o){try{const t={};return t[e]=o,ye(Ne,{environmentVariables:t}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariables(e){try{return e&&"object"==typeof e||We(!1,"must be dictionary object"),ye(Ne,{environmentVariables:e}),this}catch(e){throw Xe(1,e),e}}withDiagnosticTracing(e){try{return"boolean"!=typeof e&&We(!1,"must be boolean"),ye(Ne,{diagnosticTracing:e}),this}catch(e){throw Xe(1,e),e}}withDebugging(e){try{return null!=e&&"number"==typeof e||We(!1,"must be number"),ye(Ne,{debugLevel:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArguments(...e){try{return e&&Array.isArray(e)||We(!1,"must be array of strings"),ye(Ne,{applicationArguments:e}),this}catch(e){throw Xe(1,e),e}}withRuntimeOptions(e){try{return e&&Array.isArray(e)||We(!1,"must be array of strings"),Ne.runtimeOptions?Ne.runtimeOptions.push(...e):Ne.runtimeOptions=e,this}catch(e){throw Xe(1,e),e}}withMainAssembly(e){try{return ye(Ne,{mainAssemblyName:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArgumentsFromQuery(){try{if(!globalThis.window)throw new Error("Missing window to the query parameters from");if(void 0===globalThis.URLSearchParams)throw new Error("URLSearchParams is supported");const e=new URLSearchParams(globalThis.window.location.search).getAll("arg");return this.withApplicationArguments(...e)}catch(e){throw Xe(1,e),e}}withApplicationEnvironment(e){try{return ye(Ne,{applicationEnvironment:e}),this}catch(e){throw Xe(1,e),e}}withApplicationCulture(e){try{return ye(Ne,{applicationCulture:e}),this}catch(e){throw Xe(1,e),e}}withResourceLoader(e){try{return ke.loadBootResource=e,this}catch(e){throw Xe(1,e),e}}async download(){try{await async function(){lo(ze),await Te(ze),ne(),D(),oe(),await ke.allDownloadsFinished.promise}()}catch(e){throw Xe(1,e),e}}async create(){try{return this.instance||(this.instance=await async function(){return await co(ze),Fe.api}()),this.instance}catch(e){throw Xe(1,e),e}}run(){return this.runMainAndExit()}async runMainAndExit(){try{return ze.config||We(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMainAndExit()}catch(e){throw Xe(1,e),e}}async runMain(){try{return ze.config||We(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMain()}catch(e){throw Xe(1,e),e}}},go=Xe,po=co;Se||"function"==typeof globalThis.URL||We(!1,"This browser/engine doesn't support URL API. Please use a modern version."),"function"!=typeof globalThis.BigInt64Array&&We(!1,"This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://learn.microsoft.com/aspnet/core/blazor/supported-platforms"),globalThis.performance&&"function"==typeof globalThis.performance.now||We(!1,"This browser/engine doesn't support performance.now. Please use a modern version."),Se||globalThis.crypto&&"object"==typeof globalThis.crypto.subtle||We(!1,"This engine doesn't support crypto.subtle. Please use a modern version."),Se||globalThis.crypto&&"function"==typeof globalThis.crypto.getRandomValues||We(!1,"This engine doesn't support crypto.getRandomValues. Please use a modern version."),Re&&"function"!=typeof process.exit&&We(!1,"This engine doesn't support process.exit. Please use a modern version."),mo.withConfig(/*json-start*/{
  "mainAssemblyName": "OpenDevelop.Launchers.Browser",
  "resources": {
    "hash": "sha256-8AOT8/aonjALhq7Pvu6rImcWWj8f7T3AE12qaE4SYA8=",
    "jsModuleNative": [
      {
        "name": "dotnet.native.4sql7wb1xb.js"
      }
    ],
    "jsModuleRuntime": [
      {
        "name": "dotnet.runtime.er77secmon.js"
      }
    ],
    "wasmNative": [
      {
        "name": "dotnet.native.ohtm6pfefs.wasm",
        "hash": "sha256-NIczq/zb2A2VbZ5OtMoialFF0B7k5oLiECjGFB0nwhA=",
        "cache": "force-cache"
      }
    ],
    "icu": [
      {
        "virtualPath": "icudt_CJK.dat",
        "name": "icudt_CJK.5lgyv9xn0b.dat",
        "hash": "sha256-eZuX0pntrUwNrAmFCMwpxJjFA3/Myi/rW2x9mEZ+Mbg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_EFIGS.dat",
        "name": "icudt_EFIGS.xyuimhy3ww.dat",
        "hash": "sha256-SQcxb+bdx2UXUCU9tFdOWCr4Ctk64xghCnr0JGLWWKQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_no_CJK.dat",
        "name": "icudt_no_CJK.h0en30vv0c.dat",
        "hash": "sha256-T8YllylpxyWp9Aq4AiF+BMAxKXqYyzWB9RA5RqY19vs=",
        "cache": "force-cache"
      }
    ],
    "coreAssembly": [
      {
        "payloadSize": 8784,
        "virtualPath": "LeXtudio.Fonts.MapleMonoCN.wasm",
        "name": "LeXtudio.Fonts.MapleMonoCN.vey9ga545d.wasm",
        "hash": "sha256-iSGnJ0UbrWv3i3po4NGjx+OafgKLBZZkZlvNpIEXIu0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8272,
        "virtualPath": "LeXtudio.Fonts.OpenMono.wasm",
        "name": "LeXtudio.Fonts.OpenMono.dqsua5eaar.wasm",
        "hash": "sha256-CzW97fStzInYyPWRAoQbNjO46ENmRAzA+bDGrvFHUwc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8784,
        "virtualPath": "LeXtudio.Fonts.OpenMonoNerd.wasm",
        "name": "LeXtudio.Fonts.OpenMonoNerd.bxkunhedbx.wasm",
        "hash": "sha256-b0CTefEEJ1p5RwqDWqxVws03MNVute+KLR4d+QalrM8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 168016,
        "virtualPath": "LeXtudio.UI.DataTransfer.wasm",
        "name": "LeXtudio.UI.DataTransfer.1wjh67lo5m.wasm",
        "hash": "sha256-8RBAjm4jxEZpAkDkGr44gnf66EgxZvqYhO17tihnzo0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 114768,
        "virtualPath": "LeXtudio.UI.Text.Core.wasm",
        "name": "LeXtudio.UI.Text.Core.fekcx96g5u.wasm",
        "hash": "sha256-uSguRWKmg5z336qKI5aNEVOHULLmQJOfAy4QpHwSwW8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 83024,
        "virtualPath": "LibGhostty.Net.wasm",
        "name": "LibGhostty.Net.n9vzmwbw4q.wasm",
        "hash": "sha256-9XD0gOXeTrHHqZKMwzkfikutIIUDpgWYn2RxaeWtd0A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12880,
        "virtualPath": "Microsoft.DotNet.PlatformAbstractions.wasm",
        "name": "Microsoft.DotNet.PlatformAbstractions.8jyi3gfgbc.wasm",
        "hash": "sha256-rG2q99mYM3HEcrMbBWTVWVuX646i1If5GrMp/fP2LXI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 71760,
        "virtualPath": "Microsoft.Extensions.DependencyModel.wasm",
        "name": "Microsoft.Extensions.DependencyModel.wnd342ih1v.wasm",
        "hash": "sha256-7JPcfh12Ejh4AZAOKAmHXm+5/d6DxeAij3ra/6Rvdbw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 656464,
        "virtualPath": "NWayland.wasm",
        "name": "NWayland.pgx611gtvr.wasm",
        "hash": "sha256-F4z9uVa95ZqdVYa88HjXr0Yu7L1xw2uz3rt4VTOGj10=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 96336,
        "virtualPath": "OpenAvalon.Browser.wasm",
        "name": "OpenAvalon.Browser.ks0zjwjxga.wasm",
        "hash": "sha256-xNHgEbTQC2ZDxkduv3bLFCU0Sk6MCMkCQ0ESeFGJpbQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7744,
        "virtualPath": "Accessibility.wasm",
        "name": "Accessibility.3v2e72o5d4.wasm",
        "hash": "sha256-/3QA3OFzcHcsmK9FHUjOAsBqYcUDMzxor1t+R3D42RE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 319568,
        "virtualPath": "OpenAvalon.Abstractions.wasm",
        "name": "OpenAvalon.Abstractions.up6nwq9cnc.wasm",
        "hash": "sha256-wtlyo9lZdJwhC5XH0eX8fXoxa/WFgA+7T5y8Ya6v4jk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 718928,
        "virtualPath": "OpenAvalon.Desktop.wasm",
        "name": "OpenAvalon.Desktop.wa90l50n3y.wasm",
        "hash": "sha256-6Ketc6R5gcrKEPSLi29dBxpCTnOaghBnoRDHWIAF5IE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 125008,
        "virtualPath": "OpenAvalon.Graphics.Dawn.wasm",
        "name": "OpenAvalon.Graphics.Dawn.ay40leck1j.wasm",
        "hash": "sha256-EgbOPNy8aHIeboeTxzaMaG+gTAoZPrgbO1+zLRdJHTY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 649808,
        "virtualPath": "OpenAvalon.Graphics.Native.wasm",
        "name": "OpenAvalon.Graphics.Native.citwq9nkq4.wasm",
        "hash": "sha256-ZOuCvpnw/rBhHLku40dYNAnjZMAH7d5uUhLjbb9qAao=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1716304,
        "virtualPath": "OpenAvalon.Graphics.wasm",
        "name": "OpenAvalon.Graphics.mwspzn1v6j.wasm",
        "hash": "sha256-lu2i71HFTXI9ZK2IgVuzFOpjijtm13TcKHBV/7pAs20=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 2394704,
        "virtualPath": "OpenAvalon.Rendering.wasm",
        "name": "OpenAvalon.Rendering.kzbi4tx9vm.wasm",
        "hash": "sha256-MHWgQId1kHw1+UfqLd90jBI7tQAJL1b6k2CJskW2sX4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1411664,
        "virtualPath": "OpenAvalon.Text.wasm",
        "name": "OpenAvalon.Text.xf2dbjo82q.wasm",
        "hash": "sha256-neSinvnlz3MQcWuVHERHpSqK3Lf0GgCAoPFVZI2XkHM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 197200,
        "virtualPath": "OpenAvalon.Web.WebView2.Core.wasm",
        "name": "OpenAvalon.Web.WebView2.Core.4iosohlfid.wasm",
        "hash": "sha256-9Ij3rE4SY5CP1+dVZtMBYWzJAjVnHwdJZHTkncejvlg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1203280,
        "virtualPath": "System.Private.Windows.Core.wasm",
        "name": "System.Private.Windows.Core.6jrq6jimvf.wasm",
        "hash": "sha256-4p9ad/LGygZjyHlAs77xJVfhG1Tw4vUY6+A1ha2bhDI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 23120,
        "virtualPath": "Microsoft.Win32.SystemEvents.wasm",
        "name": "Microsoft.Win32.SystemEvents.1bxamqoopm.wasm",
        "hash": "sha256-HcVQnsZ1f9g9U0qUIdG/o2XkzL7pkw6B+lWYqcqjn7I=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 187984,
        "virtualPath": "OpenAvalon.Printing.wasm",
        "name": "OpenAvalon.Printing.nfm9yhkm1p.wasm",
        "hash": "sha256-LSBBBl8XTTST+5/VCITBPZLejdtkqbemGl/OOnpzNJc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 28752,
        "virtualPath": "OpenAvalon.Web.WebView2.Wpf.wasm",
        "name": "OpenAvalon.Web.WebView2.Wpf.j4p95lj7pb.wasm",
        "hash": "sha256-c3AN6AqBXsleHWeMYZGf75JAzOvsosVuzQ7MCnAaXPU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1126480,
        "virtualPath": "OpenAvalon.Wpf.wasm",
        "name": "OpenAvalon.Wpf.wnwyvj47y3.wasm",
        "hash": "sha256-JHtUxF6MqcWaNzRm8LRHVqFkyhvvJ23Te+ZnOzjZtuM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4048976,
        "virtualPath": "PresentationCore.wasm",
        "name": "PresentationCore.owoypkj609.wasm",
        "hash": "sha256-mOsVpxHUf3Mu/fxxnHOpfTewjpchdvIKe9RTBqZ7IPE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8784,
        "virtualPath": "PresentationFramework-SystemCore.wasm",
        "name": "PresentationFramework-SystemCore.cdd3ay1n9s.wasm",
        "hash": "sha256-cEic5Pv6QvdMThRFTkODfCottSISoF2Nk7O+wvbgpcA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7760,
        "virtualPath": "PresentationFramework-SystemData.wasm",
        "name": "PresentationFramework-SystemData.blobsmzyar.wasm",
        "hash": "sha256-P7U5M2dTQmgXhjKwu9KkIoFtCDd5Bl5I78zhX93cQpE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7248,
        "virtualPath": "PresentationFramework-SystemDrawing.wasm",
        "name": "PresentationFramework-SystemDrawing.yc2nsr8beb.wasm",
        "hash": "sha256-Tmwje4xQiGLeDxhLtpSbwOfZTlhSL/KfDOy+MI/cobI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7760,
        "virtualPath": "PresentationFramework-SystemXml.wasm",
        "name": "PresentationFramework-SystemXml.tj1jpc0qld.wasm",
        "hash": "sha256-Z4j2CvZmLJ6asT17VyjD1y58kQis1K8h8DMsmhMNuls=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "PresentationFramework-SystemXmlLinq.wasm",
        "name": "PresentationFramework-SystemXmlLinq.da3h5zuj1k.wasm",
        "hash": "sha256-G6Rb/FY5bkqT1d/mdVZ9Qmwcbkm+l6ANquqx3HKVvN8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 486992,
        "virtualPath": "PresentationFramework.Aero.wasm",
        "name": "PresentationFramework.Aero.7c7fbr6iod.wasm",
        "hash": "sha256-5+mq0mKkltNGho39rr9nJf5AjTn8yTnmzlJEc28phJY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 474704,
        "virtualPath": "PresentationFramework.Aero2.wasm",
        "name": "PresentationFramework.Aero2.8ndgoe0p2t.wasm",
        "hash": "sha256-7AZOB33DDx66ouAlEGUN8oa+0L8bupxkgArKU5ZfeQU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 384080,
        "virtualPath": "PresentationFramework.AeroLite.wasm",
        "name": "PresentationFramework.AeroLite.23ahypl9c6.wasm",
        "hash": "sha256-srwR9MYo1VWNsNKetNnBGP4YLGd/pb5whFwkQjpps50=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 391760,
        "virtualPath": "PresentationFramework.Classic.wasm",
        "name": "PresentationFramework.Classic.d1dxr5ut75.wasm",
        "hash": "sha256-QQ9N4/6MiMdedPKsKrDDfn22TwschVl9Ji5cNeBFMSs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1695312,
        "virtualPath": "PresentationFramework.Fluent.wasm",
        "name": "PresentationFramework.Fluent.nyafvvtg7e.wasm",
        "hash": "sha256-we8oKAoooHSXk4suSJzoQSae2k+LbsZEuTUmNAoJc2I=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1100880,
        "virtualPath": "PresentationFramework.Luna.wasm",
        "name": "PresentationFramework.Luna.esviyrdpn2.wasm",
        "hash": "sha256-ktAECvaFibDW5CTv4zMYUkp89iFiklzVabkuCB23zsc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 429136,
        "virtualPath": "PresentationFramework.Royale.wasm",
        "name": "PresentationFramework.Royale.y8o3izs8yb.wasm",
        "hash": "sha256-fuS1Z8CqzMifg7tsJqI7zPSEM9N1zRCwbLGiHJcj088=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6508112,
        "virtualPath": "PresentationFramework.wasm",
        "name": "PresentationFramework.egdnyeg6h7.wasm",
        "hash": "sha256-3n2AE9VIVZ4eLPBW8hogZNRlD/31zN2f9FgGEnXi9LY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 728144,
        "virtualPath": "PresentationUI.wasm",
        "name": "PresentationUI.z2ft06y83q.wasm",
        "hash": "sha256-m+khijujGkcq0nwN9rIVEJ5MEQTzhQRgAODLW0deVT8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 617040,
        "virtualPath": "ReachFramework.wasm",
        "name": "ReachFramework.iccmy15skz.wasm",
        "hash": "sha256-/sGTsfjX9W+viPYl37h5ycN6JOpZbztBDwNYjLGcWJ4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 70736,
        "virtualPath": "System.Printing.wasm",
        "name": "System.Printing.lvwtik5knl.wasm",
        "hash": "sha256-T0JFrtw0TWjw5+YNBod6O+aAVgBN85VqitNXguvWMIA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 733264,
        "virtualPath": "System.Windows.Controls.Ribbon.wasm",
        "name": "System.Windows.Controls.Ribbon.k5aww46m9l.wasm",
        "hash": "sha256-aIt2qs3diU0ln9tGzfa9TMWs6jeN+52QBtE8BAZ1YT0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 52304,
        "virtualPath": "System.Windows.Input.Manipulations.wasm",
        "name": "System.Windows.Input.Manipulations.e07zkew4wd.wasm",
        "hash": "sha256-wmUyDg/9ctXCkAPYlnWI9pmYlUl3DoEV6dZjE+4cvRY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Windows.Presentation.wasm",
        "name": "System.Windows.Presentation.oxx5b75f3l.wasm",
        "hash": "sha256-9E0fzlxAoHrW8miR7tKhEjkdSXSoBB1OPIhDiJsXQT8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 250448,
        "virtualPath": "System.Windows.Primitives.wasm",
        "name": "System.Windows.Primitives.f6tjaa62s8.wasm",
        "hash": "sha256-iVPkv4coHzDL7xkmC+2T5WHn0iOdJa+T5NfmtWMiH/A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 558160,
        "virtualPath": "System.Xaml.wasm",
        "name": "System.Xaml.g6i590rc53.wasm",
        "hash": "sha256-uLtSGIEL+r7pTLbt9NJ3yZMPs//uQWaOmM6X9uwO7po=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 32336,
        "virtualPath": "UIAutomationProvider.wasm",
        "name": "UIAutomationProvider.lcen86poc6.wasm",
        "hash": "sha256-ZRigtUhY5ChvkWQSJrffiRgSuvBBdVb5oxS0O6/de34=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 222800,
        "virtualPath": "UIAutomationTypes.wasm",
        "name": "UIAutomationTypes.62yig7rbnq.wasm",
        "hash": "sha256-7ni0ERZi2CVuIx5ORtDFe5h57haZyrsRiZAlAM7sJUk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1262160,
        "virtualPath": "WindowsBase.wasm",
        "name": "WindowsBase.gt4ee7w8d3.wasm",
        "hash": "sha256-HKbnSHDkGtWUHL4azCVnQ1jd2F+RPr//LgNSSJDModo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 653392,
        "virtualPath": "OpenFontSharp.wasm",
        "name": "OpenFontSharp.1xb1hm8u22.wasm",
        "hash": "sha256-a0QDfR/osbm2aXk3n7oViT35fRpJz+ozpwTauGJvHco=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 294992,
        "virtualPath": "Silk.NET.Core.wasm",
        "name": "Silk.NET.Core.rv4i6vd7he.wasm",
        "hash": "sha256-yeS+Nim4kZiEtUkovnyA+cSulY34F4+hQoWk4cmQj8E=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 71248,
        "virtualPath": "Silk.NET.GLFW.wasm",
        "name": "Silk.NET.GLFW.74k9jpu0hm.wasm",
        "hash": "sha256-6VrrzBKhYOD+YigAzVy/riZPoxPlVfzUm+xPz0GXMc8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 28752,
        "virtualPath": "Silk.NET.Input.Common.wasm",
        "name": "Silk.NET.Input.Common.oo6vaup17f.wasm",
        "hash": "sha256-aHrgfmnbbNn8HrI5ysKD/KQS06Mogz6f2sHPYlAzH7o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 35920,
        "virtualPath": "Silk.NET.Input.Glfw.wasm",
        "name": "Silk.NET.Input.Glfw.319af2c2a0.wasm",
        "hash": "sha256-N0M4ykEeCtI36a0SJYgllQFIEeZXmoSsxaQXoVd7jrw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 306768,
        "virtualPath": "Silk.NET.Maths.wasm",
        "name": "Silk.NET.Maths.p6aemqss26.wasm",
        "hash": "sha256-EWlhAmDSdvBkxGeR6kv4DdUKfcikOgedCG91+VBfILw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 254032,
        "virtualPath": "Silk.NET.WebGPU.wasm",
        "name": "Silk.NET.WebGPU.p2pbdtpee5.wasm",
        "hash": "sha256-T9sjhO3KXim8YOp8OGL5VjEf/kztpRvdVPYCaok2Piw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 40528,
        "virtualPath": "Silk.NET.Windowing.Common.wasm",
        "name": "Silk.NET.Windowing.Common.ua404jshn3.wasm",
        "hash": "sha256-xsVrrcu1/zFrcJj+X0QjR0pTQkBUqH4kPe8dGxlSNDA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 28240,
        "virtualPath": "Silk.NET.Windowing.Glfw.wasm",
        "name": "Silk.NET.Windowing.Glfw.f0hyafwqnu.wasm",
        "hash": "sha256-n/D7XqZr/NpS3huRMznLYau2RJ0wxbz/U5NJ4no2Y/o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 75344,
        "virtualPath": "StbImageSharp.wasm",
        "name": "StbImageSharp.2y4111j4c6.wasm",
        "hash": "sha256-SkTA1CiMtx8fAYVPFFDGBf82awnYXrPSmXFhcg6MRrY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 429136,
        "virtualPath": "System.Configuration.ConfigurationManager.wasm",
        "name": "System.Configuration.ConfigurationManager.6xog60cz6p.wasm",
        "hash": "sha256-KigHQjuLvd9+iHGrx88RB4r8K+520VS9D5qib6dm+xw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 36432,
        "virtualPath": "System.Diagnostics.EventLog.wasm",
        "name": "System.Diagnostics.EventLog.knzawhwat0.wasm",
        "hash": "sha256-AKnRjImBBlyDCPLOFlvc8YLTd46jxNRLvoUmRW7OWLs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 53328,
        "virtualPath": "System.Formats.Nrbf.wasm",
        "name": "System.Formats.Nrbf.2ugru3qfm1.wasm",
        "hash": "sha256-BkhUwtHbxBXh4T7c/+BQu1Vd1DGw0zD71ieGkHuN1PA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 147536,
        "virtualPath": "System.IO.Packaging.wasm",
        "name": "System.IO.Packaging.v7byxs1b5g.wasm",
        "hash": "sha256-tRFPxlrrq0fFY2LzKbI497eaMukpJ+i78X/EaieUcs0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 309328,
        "virtualPath": "System.Security.Cryptography.Pkcs.wasm",
        "name": "System.Security.Cryptography.Pkcs.c15u3gaxkx.wasm",
        "hash": "sha256-AHjB8iVUBT0dLSstszOq99sovvRRT7pRDTUBTF4+gBY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 27216,
        "virtualPath": "System.Security.Cryptography.ProtectedData.wasm",
        "name": "System.Security.Cryptography.ProtectedData.j1d1iuezzu.wasm",
        "hash": "sha256-ud0RWG94kX76ABlTJ9AhXPEE5I1l9N9k6lX52PPD4Ak=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 202832,
        "virtualPath": "System.Security.Cryptography.Xml.wasm",
        "name": "System.Security.Cryptography.Xml.i871bfb966.wasm",
        "hash": "sha256-4lGeHTgFkSERLxe0uTgQyiERLnG/lXjiHGIrhsQXJbA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 101456,
        "virtualPath": "System.Security.Permissions.wasm",
        "name": "System.Security.Permissions.h6oaihjt7e.wasm",
        "hash": "sha256-6T7E/AaBrGIMqOb+xyS4UnGfvhKqG30lHYpaf7CcAHI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14928,
        "virtualPath": "System.Windows.Extensions.wasm",
        "name": "System.Windows.Extensions.kno21ia7kc.wasm",
        "hash": "sha256-UHKJC6B6ZF8dEJycLUNAA/pnyvhMD1ZqU63nST86AQE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 229456,
        "virtualPath": "Tmds.DBus.Protocol.wasm",
        "name": "Tmds.DBus.Protocol.vl8dyzxamn.wasm",
        "hash": "sha256-LTVpbD/M1d+rf7NS6G4v7XX/nsrKRC4jkUeNC9WHW28=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 208464,
        "virtualPath": "WebGpuSharp.wasm",
        "name": "WebGpuSharp.1rrwk0514a.wasm",
        "hash": "sha256-g4cyXyNZIZOzCc9bRe5R6zXf9Lt62eTWf9V4Ah4jqM0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 298576,
        "virtualPath": "Microsoft.CSharp.wasm",
        "name": "Microsoft.CSharp.ditjv0fyjy.wasm",
        "hash": "sha256-2/RVaVKp6t20CQeyQc9miSQEX8eCA4TA/qduiZjt/Uo=",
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
        "payloadSize": 14928,
        "virtualPath": "Microsoft.Extensions.Configuration.Abstractions.wasm",
        "name": "Microsoft.Extensions.Configuration.Abstractions.60gd9cey1e.wasm",
        "hash": "sha256-RkvA7gSmSaNLOPgfQrzJj5gwgvhS2Md0kVdlfKXV8Gc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 54352,
        "virtualPath": "Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.Abstractions.a21y9agc9u.wasm",
        "hash": "sha256-HrUpM0OepRSIe9DPwffkqO5/xQFKT+LAEBveKktTb/o=",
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
        "payloadSize": 9808,
        "virtualPath": "Microsoft.Extensions.FileProviders.Abstractions.wasm",
        "name": "Microsoft.Extensions.FileProviders.Abstractions.r4asy9fym9.wasm",
        "hash": "sha256-S7grj1GjQ8Vtvolkqm97tKymccb0KDrjU0pqCi7oWW0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 20560,
        "virtualPath": "Microsoft.Extensions.Hosting.Abstractions.wasm",
        "name": "Microsoft.Extensions.Hosting.Abstractions.plnffs8u5r.wasm",
        "hash": "sha256-w3ulMKSZXGjqS+dEasDW05+4RB6KUN191d0ZCPdM6wg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 53840,
        "virtualPath": "Microsoft.Extensions.Logging.Abstractions.wasm",
        "name": "Microsoft.Extensions.Logging.Abstractions.ltjn3ax4lr.wasm",
        "hash": "sha256-GR/jqPBVhCY1m9KmyCHBYWeB+Q3kmrP8LZ9VQJxT8hI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 95824,
        "virtualPath": "Microsoft.Extensions.Options.wasm",
        "name": "Microsoft.Extensions.Options.he03u0i19o.wasm",
        "hash": "sha256-yWJp3fbnvyN+DYvQkqTem/BRubX0p0zZDg3gK0RHC7w=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 33360,
        "virtualPath": "Microsoft.Extensions.Primitives.wasm",
        "name": "Microsoft.Extensions.Primitives.xyxc95o29l.wasm",
        "hash": "sha256-B+wH0CiwfXDv64ytNjnS/gW+74rtw+LZrCUgL6lTSV8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 415824,
        "virtualPath": "Microsoft.VisualBasic.Core.wasm",
        "name": "Microsoft.VisualBasic.Core.poz6ushc1t.wasm",
        "hash": "sha256-KdhPIo71T6Jue7orBf7ke+MwDbMaa6mWyu3j/szpKts=",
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
        "payloadSize": 19024,
        "virtualPath": "Microsoft.Win32.Registry.wasm",
        "name": "Microsoft.Win32.Registry.2yd1iicyf0.wasm",
        "hash": "sha256-JukZ8kvNaDTS2d2+0v21rqVf+GzL25Da1iNBqH0sbEk=",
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
        "payloadSize": 50256,
        "virtualPath": "System.Collections.Concurrent.wasm",
        "name": "System.Collections.Concurrent.z06r98ut6t.wasm",
        "hash": "sha256-vb8FxBWmbaG/Ei6J0sUWUzyTaB8p5PdtA3T0+a3G3Mc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 238672,
        "virtualPath": "System.Collections.Immutable.wasm",
        "name": "System.Collections.Immutable.3jq5zo4u6m.wasm",
        "hash": "sha256-ccd1tSES4Rej8a6IoG6ZuSuxbzMspPduNtfYfIGmLQI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 35408,
        "virtualPath": "System.Collections.NonGeneric.wasm",
        "name": "System.Collections.NonGeneric.xupd74pc79.wasm",
        "hash": "sha256-KUv2NlIs9NUtnbNTjKAsKozrqcJMzCl7VMhvEuEfZkg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 35920,
        "virtualPath": "System.Collections.Specialized.wasm",
        "name": "System.Collections.Specialized.g2s13nme9v.wasm",
        "hash": "sha256-qDxVzgHYj3vPVbjpu6PeyecB8wWOOuO1tRxEsGNK4FU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 99920,
        "virtualPath": "System.Collections.wasm",
        "name": "System.Collections.nke5bsaham.wasm",
        "hash": "sha256-+WstbsC5rzag7clRppFZ8T2TC1Nhlp3v7ot/LWIobFw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 107088,
        "virtualPath": "System.ComponentModel.Annotations.wasm",
        "name": "System.ComponentModel.Annotations.vdtowh47ej.wasm",
        "hash": "sha256-w65EueH0mpI+qpjv1BMOWbJo0wxppAZ7OoocG5L2FKw=",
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
        "payloadSize": 14416,
        "virtualPath": "System.ComponentModel.EventBasedAsync.wasm",
        "name": "System.ComponentModel.EventBasedAsync.mqefn3t7bw.wasm",
        "hash": "sha256-ohRUh6m/ex//RU3dvqKXEOPABEvkepHijpWDVm14UZo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 30288,
        "virtualPath": "System.ComponentModel.Primitives.wasm",
        "name": "System.ComponentModel.Primitives.co83mvagz1.wasm",
        "hash": "sha256-VF/ebGSrrTrlNRgcbDsUl3IWQGc2NPlCr5Qj5vcYJ/4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 303696,
        "virtualPath": "System.ComponentModel.TypeConverter.wasm",
        "name": "System.ComponentModel.TypeConverter.8zuvvpfkjw.wasm",
        "hash": "sha256-bN5CJrl+H2OTOOizH7yI+d6izIVcsRqG/JSZnklbW64=",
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
        "name": "System.Configuration.rvqojwv0bi.wasm",
        "hash": "sha256-FwFT71yPFGY1DAbBgYKSAsKDOZJ30Uhq7yAXg4blLGk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 41552,
        "virtualPath": "System.Console.wasm",
        "name": "System.Console.v76chpkr1n.wasm",
        "hash": "sha256-e19BBXHPDfdRmaoiwrbDx3wgJ1Qg3DzfGPG1o0fG+Zo=",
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
        "payloadSize": 1002064,
        "virtualPath": "System.Data.Common.wasm",
        "name": "System.Data.Common.ptlasxm4g0.wasm",
        "hash": "sha256-A1OnHM+W/AfbtsCYlpNjKaLjXiI6nFjChbBMHMoElWM=",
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
        "name": "System.Data.db8fp311dh.wasm",
        "hash": "sha256-JzMGPcTwRgmE6BBc01gAMSCxv0FKP0p9L+F4G1JS2W4=",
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
        "payloadSize": 183376,
        "virtualPath": "System.Diagnostics.DiagnosticSource.wasm",
        "name": "System.Diagnostics.DiagnosticSource.mqnaa527n1.wasm",
        "hash": "sha256-UgtWhRoAC473UOgZAV+zLVQskOzonoMPb/KEG4PcRZI=",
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
        "payloadSize": 19536,
        "virtualPath": "System.Diagnostics.TextWriterTraceListener.wasm",
        "name": "System.Diagnostics.TextWriterTraceListener.cx1ch4g9tw.wasm",
        "hash": "sha256-wBUV3+vvnVp20nmCuCyShmcHeL4l++weho0n5pbjJAA=",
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
        "payloadSize": 46672,
        "virtualPath": "System.Diagnostics.TraceSource.wasm",
        "name": "System.Diagnostics.TraceSource.6kquf59253.wasm",
        "hash": "sha256-CmsvWoxcAoLEGI52CNqJmjf4nKTlnM81UsiHFK1VFm8=",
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
        "payloadSize": 52304,
        "virtualPath": "System.Drawing.Primitives.wasm",
        "name": "System.Drawing.Primitives.zpa3hkrgwb.wasm",
        "hash": "sha256-+XXeKzbX20Khqs7fu3V51TUAC3MGa29KmHF83MGWtDM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9808,
        "virtualPath": "System.Drawing.wasm",
        "name": "System.Drawing.grd6noyvxf.wasm",
        "hash": "sha256-LEKISln25yAceYgwuDhIwgFdgDgJT096X51MIU4hIJM=",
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
        "payloadSize": 94800,
        "virtualPath": "System.Formats.Asn1.wasm",
        "name": "System.Formats.Asn1.hy7u30hsob.wasm",
        "hash": "sha256-yXZlth9O0noeMGcCwK+Gs9bnqUomR4AtijoYuy2lz2Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 26704,
        "virtualPath": "System.Formats.Tar.wasm",
        "name": "System.Formats.Tar.6x9lvyigor.wasm",
        "hash": "sha256-hnN1Wb+6e4aje6vu/bUzb+yYUQknAPeb1VAX6sJTqlo=",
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
        "payloadSize": 14416,
        "virtualPath": "System.IO.Compression.Brotli.wasm",
        "name": "System.IO.Compression.Brotli.1w2y08yzm2.wasm",
        "hash": "sha256-IUM+2be1JPpDWGO426CjJgbcRYX6g2XQnREJo0g9Ick=",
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
        "payloadSize": 54352,
        "virtualPath": "System.IO.Compression.ZipFile.wasm",
        "name": "System.IO.Compression.ZipFile.bfjvb3u2ey.wasm",
        "hash": "sha256-F6v2dA34zWcIZyw//Zke9CLv0d5HhFhKD3qJ2xZcgBE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 207952,
        "virtualPath": "System.IO.Compression.wasm",
        "name": "System.IO.Compression.9gcfbays7v.wasm",
        "hash": "sha256-yV8hiAvcbYw5gdDKavImRUal1ZqBzDfdGlLz8oHwQMM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 18000,
        "virtualPath": "System.IO.FileSystem.AccessControl.wasm",
        "name": "System.IO.FileSystem.AccessControl.ae9dn4l4h9.wasm",
        "hash": "sha256-LjjEhqeYxQCTf/2ZGyfBBcWyw1vxpOe1RuX5MZ5eb8c=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11856,
        "virtualPath": "System.IO.FileSystem.DriveInfo.wasm",
        "name": "System.IO.FileSystem.DriveInfo.z2lzvktti6.wasm",
        "hash": "sha256-e7R0G2KRKOVhg6XAxsWMcVRyJgnvfHWTp8WlV8YZub8=",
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
        "payloadSize": 20560,
        "virtualPath": "System.IO.IsolatedStorage.wasm",
        "name": "System.IO.IsolatedStorage.hml0fameaz.wasm",
        "hash": "sha256-eSR0Jv24QhM8GSTg+7rbaFY/B8pYVTr6pAGMlydPBDI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 36944,
        "virtualPath": "System.IO.MemoryMappedFiles.wasm",
        "name": "System.IO.MemoryMappedFiles.p1wqk8y5mt.wasm",
        "hash": "sha256-Q8clEwTwfCOjVunRsg7Kb/dZTiO+uri6pHzd9bJmyAo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 70736,
        "virtualPath": "System.IO.Pipelines.wasm",
        "name": "System.IO.Pipelines.azvqp07ph7.wasm",
        "hash": "sha256-Zo3OAD2DrSlhdE281aZSIddEqMiZqaNjiW1BQBy6eVI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9808,
        "virtualPath": "System.IO.Pipes.AccessControl.wasm",
        "name": "System.IO.Pipes.AccessControl.9n2j38bacg.wasm",
        "hash": "sha256-2zjAoiMAXKeS4q5TxLAa6t4s6N06S+kobkODT6/dbxY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 28752,
        "virtualPath": "System.IO.Pipes.wasm",
        "name": "System.IO.Pipes.udj8inwm42.wasm",
        "hash": "sha256-3l1AhUHZIwTLeDW0knt2Y9ihBvsFUZQP+E+gGUS92zI=",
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
        "payloadSize": 491600,
        "virtualPath": "System.Linq.AsyncEnumerable.wasm",
        "name": "System.Linq.AsyncEnumerable.2ex99jwsc2.wasm",
        "hash": "sha256-SubsGEoK4DIBnOLcpGGhcBRSOogB0kqHmYuislQIPkI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 558672,
        "virtualPath": "System.Linq.Expressions.wasm",
        "name": "System.Linq.Expressions.wzhncs7i4a.wasm",
        "hash": "sha256-JNkri6sA6vTrQEkmCm+puXsMAS/8HLffBfRrD0FGkXo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 210000,
        "virtualPath": "System.Linq.Parallel.wasm",
        "name": "System.Linq.Parallel.cuv6sdgod4.wasm",
        "hash": "sha256-tNZQEZI9c8wwLQSyfzrrKlDwqY5EhvuY5zcf77+KOwk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 58960,
        "virtualPath": "System.Linq.Queryable.wasm",
        "name": "System.Linq.Queryable.enywki8vem.wasm",
        "hash": "sha256-lixwVprtZ8nKZZr6x2XCiwiKrzy/i8Bdc1k6Slcs7+4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 198224,
        "virtualPath": "System.Linq.wasm",
        "name": "System.Linq.v64fi4cgq5.wasm",
        "hash": "sha256-92S5aTwp5t83i/kvFUK6pP4b6QD32+pudvc6pqTUu8E=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 47184,
        "virtualPath": "System.Memory.wasm",
        "name": "System.Memory.dm47to7j9k.wasm",
        "hash": "sha256-2x+je4OdY93IYnFpMrLuFD2QKRFXkFx1ZgV6R5aihRA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 44112,
        "virtualPath": "System.Net.Http.Json.wasm",
        "name": "System.Net.Http.Json.ss9av4drp6.wasm",
        "hash": "sha256-HO8RrSaiCa1uUYWKbPUAlPBnmHPVbWpPHwIGtEdGKe4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 286288,
        "virtualPath": "System.Net.Http.wasm",
        "name": "System.Net.Http.vuo56mjq8p.wasm",
        "hash": "sha256-F5sEPIWeaoI8VWlY8BXXOrfz58J0XTLPyjxHZnxUOFk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 41552,
        "virtualPath": "System.Net.HttpListener.wasm",
        "name": "System.Net.HttpListener.yv32akx3ml.wasm",
        "hash": "sha256-Lmrch/KIdNsOi/sfjyrW9tc9kqoaCKQR8z6tBnT3Zns=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 123984,
        "virtualPath": "System.Net.Mail.wasm",
        "name": "System.Net.Mail.h0xygu9ylo.wasm",
        "hash": "sha256-X8wcFVnHDcW/v+x+AS3uFMHefXd/SkJGm3uXgnbiro4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 16976,
        "virtualPath": "System.Net.NameResolution.wasm",
        "name": "System.Net.NameResolution.wt586lpz8z.wasm",
        "hash": "sha256-hFnehK3KM39NpLkl9RpgwuiJ04/fEQ74fI6KowmcZx4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 28240,
        "virtualPath": "System.Net.NetworkInformation.wasm",
        "name": "System.Net.NetworkInformation.1dkexi8k1n.wasm",
        "hash": "sha256-lSd61CFMzxs/Sk9DvnkJb7yj+Kr9Bbh31nmi6nfoae4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14416,
        "virtualPath": "System.Net.Ping.wasm",
        "name": "System.Net.Ping.66d1e6hpdw.wasm",
        "hash": "sha256-7u64hoeSNPBhGdaXY2sxgVy257fzZ4lSH2bnKjf2KPg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 93776,
        "virtualPath": "System.Net.Primitives.wasm",
        "name": "System.Net.Primitives.yeqnqoc4ju.wasm",
        "hash": "sha256-hqAM5HmoKvX5MbC+ji+9h3r5Fm05usBvMJw95kRzw0Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 25168,
        "virtualPath": "System.Net.Quic.wasm",
        "name": "System.Net.Quic.6ofa92k2v2.wasm",
        "hash": "sha256-KuG7L6vTU4XDNNNZ9lCdDcQpZd0SxcBNBLCgYnh5uZs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 48208,
        "virtualPath": "System.Net.Requests.wasm",
        "name": "System.Net.Requests.wdgktkoa38.wasm",
        "hash": "sha256-DGMa97Glq1PeJdifiUNotcHh8oPieGUzR4yjs1r9Bso=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 107088,
        "virtualPath": "System.Net.Security.wasm",
        "name": "System.Net.Security.9xfoa5lmpx.wasm",
        "hash": "sha256-Y0um1ye25uyXCb8mtQlFacWSfyVx5MMus62tGDOoSTk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 29776,
        "virtualPath": "System.Net.ServerSentEvents.wasm",
        "name": "System.Net.ServerSentEvents.n1jt2kpf66.wasm",
        "hash": "sha256-VZjGImlTY7Sb5hqiWQROLoNBA95lJAkoY/gGIIIKwTs=",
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
        "payloadSize": 55376,
        "virtualPath": "System.Net.Sockets.wasm",
        "name": "System.Net.Sockets.814qoe5xon.wasm",
        "hash": "sha256-FMmbsyJNlR/4uBv1It5Uy/ZUS4HXLvk1ZcYE0bqtJzk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 42064,
        "virtualPath": "System.Net.WebClient.wasm",
        "name": "System.Net.WebClient.l6crfdts96.wasm",
        "hash": "sha256-bQkzwvVkydVmtvFvjGCT+OC5XADLa8oLa2QQ9g3Hvec=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21072,
        "virtualPath": "System.Net.WebHeaderCollection.wasm",
        "name": "System.Net.WebHeaderCollection.6pcoy60zp7.wasm",
        "hash": "sha256-SlBA2guqKJ9y8Jb2MVwWUbCssRVib70KOu+8xqO3ZS4=",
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
        "payloadSize": 39504,
        "virtualPath": "System.Net.WebSockets.Client.wasm",
        "name": "System.Net.WebSockets.Client.hf999xmzil.wasm",
        "hash": "sha256-A3tv+5yPJHDD6UQqwqLqDkfLXyJZzlAFWST209/btdA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 90704,
        "virtualPath": "System.Net.WebSockets.wasm",
        "name": "System.Net.WebSockets.hnfa4xbfj3.wasm",
        "hash": "sha256-vYVXIZH5ZxsXIHiSc9lJPrU/wJSUpMEkuvA9JjKQ5hg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Net.wasm",
        "name": "System.Net.22x4uqzeff.wasm",
        "hash": "sha256-pklF4Akl51TnPMx3b95688VgvkxAuUYn3nLDC7M7dIY=",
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
        "payloadSize": 28752,
        "virtualPath": "System.ObjectModel.wasm",
        "name": "System.ObjectModel.7vb0lo42w1.wasm",
        "hash": "sha256-7W6pdzKfKXz4Od2wtsnFZeJ3wxRSSFYogy8g2lKmbos=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 840272,
        "virtualPath": "System.Private.DataContractSerialization.wasm",
        "name": "System.Private.DataContractSerialization.3sk5ivnpvj.wasm",
        "hash": "sha256-jSmbKmEoe8yd/t2grutMnttUTmwZ0zLhg7oP6RqRR78=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 90704,
        "virtualPath": "System.Private.Uri.wasm",
        "name": "System.Private.Uri.381kuvel0x.wasm",
        "hash": "sha256-zeJkDkH39qbBJc1SVtBlLSd99wXFnaV959aVRhutdZs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 141904,
        "virtualPath": "System.Private.Xml.Linq.wasm",
        "name": "System.Private.Xml.Linq.akf0mii2u5.wasm",
        "hash": "sha256-NrPOeTeVlpW/zygODSS5/PO9oGLRGf3KDLjBbO7JLEI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 3102288,
        "virtualPath": "System.Private.Xml.wasm",
        "name": "System.Private.Xml.mhfbx8e3n3.wasm",
        "hash": "sha256-1ltUTTf+jNT9S56I855Q/zVnCtury3GYhxxI4n8CqQg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 26192,
        "virtualPath": "System.Reflection.DispatchProxy.wasm",
        "name": "System.Reflection.DispatchProxy.yjwudf8kha.wasm",
        "hash": "sha256-TknhJgcaMfdEkIYkK6SiWgbQ44TxhqdDlYKoD9ujbd8=",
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
        "payloadSize": 122448,
        "virtualPath": "System.Reflection.Emit.wasm",
        "name": "System.Reflection.Emit.e7z1dx1vot.wasm",
        "hash": "sha256-eonyJKf2REZpre5zeSrrMXSqOgtOqIBqStK0tQxoeP8=",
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
        "payloadSize": 490576,
        "virtualPath": "System.Reflection.Metadata.wasm",
        "name": "System.Reflection.Metadata.bca72kulc8.wasm",
        "hash": "sha256-5Z33bJVFms/+9iIHH6pGBrA3QAloNlPPeTQYFEhZ+IU=",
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
        "payloadSize": 12368,
        "virtualPath": "System.Reflection.TypeExtensions.wasm",
        "name": "System.Reflection.TypeExtensions.jh58up9hwk.wasm",
        "hash": "sha256-OYCF3iorxJLmXEmM0mDSNQZ/hsWWk9GIl25dA9nKfT0=",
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
        "payloadSize": 14928,
        "virtualPath": "System.Resources.Writer.wasm",
        "name": "System.Resources.Writer.cn6lrrvges.wasm",
        "hash": "sha256-GLRIKMRSmGKuQysle9hwNlFL+ncS4VeP74QI7BlRH1c=",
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
        "payloadSize": 78416,
        "virtualPath": "System.Runtime.InteropServices.JavaScript.wasm",
        "name": "System.Runtime.InteropServices.JavaScript.zm5r0eg11l.wasm",
        "hash": "sha256-tXJTADasRy/tAHsSufDQGfbBIHI27M4b7wSs9Y1SeSo=",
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
        "payloadSize": 52304,
        "virtualPath": "System.Runtime.InteropServices.wasm",
        "name": "System.Runtime.InteropServices.5uwy1s84wx.wasm",
        "hash": "sha256-vesxORl1VJ8CG1uyauIHWqiSCUsM0nZ8SPBVD+IzLLE=",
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
        "payloadSize": 170576,
        "virtualPath": "System.Runtime.Numerics.wasm",
        "name": "System.Runtime.Numerics.wla6zfcfx0.wasm",
        "hash": "sha256-NJpATelUpQo5h0j60e1WB++QhtHfMHTHmNkcws8MTZ0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 53840,
        "virtualPath": "System.Runtime.Serialization.Formatters.wasm",
        "name": "System.Runtime.Serialization.Formatters.2v4z3xr5ta.wasm",
        "hash": "sha256-XvrHL8252WJ+FhyCFMp7zbsaMPupiK6SQQgS7G/IaiU=",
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
        "payloadSize": 11344,
        "virtualPath": "System.Runtime.Serialization.Primitives.wasm",
        "name": "System.Runtime.Serialization.Primitives.moaat89ozt.wasm",
        "hash": "sha256-ar4nrgEeqa3JbLlVNz2pmMJdt6+1JZUsIhPat5+JFJg=",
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
        "payloadSize": 41040,
        "virtualPath": "System.Security.AccessControl.wasm",
        "name": "System.Security.AccessControl.m4e890iz96.wasm",
        "hash": "sha256-hoJParNA0ZJMpgtVydISfBaXVAGyoWv5MsGElMXiu2Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 42576,
        "virtualPath": "System.Security.Claims.wasm",
        "name": "System.Security.Claims.9ht7jmq3eh.wasm",
        "hash": "sha256-/ftKLtPGgatBcl/fuC6HnQOax+3bbW6Lptl1CvTrjAw=",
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
        "payloadSize": 710736,
        "virtualPath": "System.Security.Cryptography.wasm",
        "name": "System.Security.Cryptography.0qcje6dovm.wasm",
        "hash": "sha256-KD2lBRBKhAwFmTfaj64tsftk0xlKaLNAC/D/xvGKE+U=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 23120,
        "virtualPath": "System.Security.Principal.Windows.wasm",
        "name": "System.Security.Principal.Windows.1p7qpahrv8.wasm",
        "hash": "sha256-dZrt8zLL1P8VPH3DntvRtPkeMYozfocvSQjow7gfQUI=",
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
        "name": "System.Security.mwzv4qus6k.wasm",
        "hash": "sha256-htO6D2N3wXZIjykehtZKSo4yhVzAYCqKuuzIeMZkeVU=",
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
        "name": "System.ServiceProcess.tgpbsettxc.wasm",
        "hash": "sha256-rfl9Q24ACYRnBk9LA7iRB97QPs5FIbD8Aq/bJAp3o0I=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 729168,
        "virtualPath": "System.Text.Encoding.CodePages.wasm",
        "name": "System.Text.Encoding.CodePages.rpzano51b7.wasm",
        "hash": "sha256-scVKEhWtpyPkZpCmyega9VYKDIA5cstWILRPI+jGuLA=",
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
        "payloadSize": 53840,
        "virtualPath": "System.Text.Encodings.Web.wasm",
        "name": "System.Text.Encodings.Web.f39600nwzu.wasm",
        "hash": "sha256-i+NxRpLwZiIPGCK/ZkL5mXhiDyMbiF8Om/IDj8B2nCA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 722512,
        "virtualPath": "System.Text.Json.wasm",
        "name": "System.Text.Json.i38d4hefmh.wasm",
        "hash": "sha256-wo04dY5KcHv1QN2Cr3igLYcJEjctDYwybhMasARKH08=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 380496,
        "virtualPath": "System.Text.RegularExpressions.wasm",
        "name": "System.Text.RegularExpressions.vxzxy0lst5.wasm",
        "hash": "sha256-zRkUMwnxiJeV2WDsNnJE2Z6Ab4OCHiMYR2UaCQnMvDk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 19024,
        "virtualPath": "System.Threading.AccessControl.wasm",
        "name": "System.Threading.AccessControl.3rcw86w9en.wasm",
        "hash": "sha256-cdev5+U7FuOMnbGnjYFhHoLb2Dl0o0a190peqDgvqaI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 53328,
        "virtualPath": "System.Threading.Channels.wasm",
        "name": "System.Threading.Channels.shpn8aet2f.wasm",
        "hash": "sha256-MI9pST7/fMmlnXWe2GdgBI6kj1p0+CMHAqaQbdhK/i4=",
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
        "payloadSize": 168528,
        "virtualPath": "System.Threading.Tasks.Dataflow.wasm",
        "name": "System.Threading.Tasks.Dataflow.fhpsi5zvm0.wasm",
        "hash": "sha256-A+aFRAsnN1l9qT2b9Mna1usIv7DSKx21LiEvIGW0JWM=",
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
        "payloadSize": 44624,
        "virtualPath": "System.Threading.Tasks.Parallel.wasm",
        "name": "System.Threading.Tasks.Parallel.35tm2xzelj.wasm",
        "hash": "sha256-+aylGRG8XkX50eIhRTGwrnL1gZdGWnVBvYBexAsFXXo=",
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
        "payloadSize": 32336,
        "virtualPath": "System.Threading.wasm",
        "name": "System.Threading.vtzjie84xk.wasm",
        "hash": "sha256-IwaTGyLVwLk1cC693p6XYPBZe92OMyj1S1kzbJGFj+c=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 123472,
        "virtualPath": "System.Transactions.Local.wasm",
        "name": "System.Transactions.Local.14vilbqthm.wasm",
        "hash": "sha256-AY+KhIC0TI1zfGjZKFC5x9Uam/t0PdQo9WPn0HZ21TA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Transactions.wasm",
        "name": "System.Transactions.fc6fvomrvx.wasm",
        "hash": "sha256-ITO8QEoKRovIVB9H8i+LC52Luegp2a5bb+as5rKTp6U=",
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
        "name": "System.i986oou55u.wasm",
        "hash": "sha256-VgfDWtjeDuNcXDyXCEoUoT6YXjf5Jy4DoEYzO54SvVo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 49232,
        "virtualPath": "mscorlib.wasm",
        "name": "mscorlib.baak8pqf7u.wasm",
        "hash": "sha256-E92xXfXpgddEbxJgG28eEu4coNRMaXtKjfp3PQHtbTo=",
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
        "payloadSize": 5284944,
        "virtualPath": "System.Private.CoreLib.wasm",
        "name": "System.Private.CoreLib.gqt6yjcql9.wasm",
        "hash": "sha256-+FW5vop/vTb4OncpN4TtUReaMVLb7g+4kPxGvWDP6Wo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9808,
        "virtualPath": "System.Diagnostics.FileVersionInfo.wasm",
        "name": "System.Diagnostics.FileVersionInfo.2cicqqfaz2.wasm",
        "hash": "sha256-LqZM3ulLYMe898ccRMMxOZKMTgesDzidZHHFxk19/7U=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 23120,
        "virtualPath": "System.Diagnostics.Process.wasm",
        "name": "System.Diagnostics.Process.pa2efvd3h3.wasm",
        "hash": "sha256-Id7ve04TARFk3ypYxEYvLOPD42e4KqQ6vpbgidQCv0s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11344,
        "virtualPath": "System.IO.FileSystem.Watcher.wasm",
        "name": "System.IO.FileSystem.Watcher.pxx3ipmfe2.wasm",
        "hash": "sha256-c7uODQHOLwHyV1XRj673xv8bEl+Z3azByvWqbJUm1bE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 140880,
        "virtualPath": "OpenDevelop.Launchers.Browser.wasm",
        "name": "OpenDevelop.Launchers.Browser.m0yyhxt1ak.wasm",
        "hash": "sha256-SjrHLpxr+Pigjb63OYwGoFS3K2Pp5AL3Z1MzXXE07cs=",
        "cache": "force-cache"
      }
    ],
    "assembly": []
  },
  "debugLevel": 0,
  "globalizationMode": "sharded",
  "environmentVariables": {
    "MONO_INTERPRETER_OPTIONS": "-precise"
  },
  "runtimeConfig": {
    "runtimeOptions": {
      "configProperties": {
        "Microsoft.Extensions.DependencyInjection.VerifyOpenGenericServiceTrimmability": true,
        "System.ComponentModel.DefaultValueAttribute.IsSupported": true,
        "System.ComponentModel.Design.IDesignerHost.IsSupported": true,
        "System.ComponentModel.TypeConverter.EnableUnsafeBinaryFormatterInDesigntimeLicenseContextSerialization": false,
        "System.ComponentModel.TypeDescriptor.IsComObjectDescriptorSupported": false,
        "System.Data.DataSet.XmlSerializationIsSupported": false,
        "System.Diagnostics.Debugger.IsSupported": false,
        "System.Diagnostics.Metrics.Meter.IsSupported": false,
        "System.Diagnostics.Tracing.EventSource.IsSupported": false,
        "System.Globalization.Invariant": false,
        "System.TimeZoneInfo.Invariant": false,
        "System.Linq.Enumerable.IsSizeOptimized": true,
        "System.Net.Http.EnableActivityPropagation": false,
        "System.Net.Http.WasmEnableStreamingResponse": false,
        "System.Net.SocketsHttpHandler.Http3Support": false,
        "System.Reflection.Metadata.MetadataUpdater.IsSupported": false,
        "System.Resources.ResourceManager.AllowCustomResourceTypes": false,
        "System.Resources.UseSystemResourceKeys": false,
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
