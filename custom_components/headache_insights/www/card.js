var X=globalThis,ee=X.ShadowRoot&&(X.ShadyCSS===void 0||X.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,me=Symbol(),Le=new WeakMap,F=class{constructor(a,e,t){if(this._$cssResult$=!0,t!==me)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=a,this.t=e}get styleSheet(){let a=this.o,e=this.t;if(ee&&a===void 0){let t=e!==void 0&&e.length===1;t&&(a=Le.get(e)),a===void 0&&((this.o=a=new CSSStyleSheet).replaceSync(this.cssText),t&&Le.set(e,a))}return a}toString(){return this.cssText}},He=o=>new F(typeof o=="string"?o:o+"",void 0,me),w=(o,...a)=>{let e=o.length===1?o[0]:a.reduce((t,s,n)=>t+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+o[n+1],o[0]);return new F(e,o,me)},Ne=(o,a)=>{if(ee)o.adoptedStyleSheets=a.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of a){let t=document.createElement("style"),s=X.litNonce;s!==void 0&&t.setAttribute("nonce",s),t.textContent=e.cssText,o.appendChild(t)}},ge=ee?o=>o:o=>o instanceof CSSStyleSheet?(a=>{let e="";for(let t of a.cssRules)e+=t.cssText;return He(e)})(o):o;var{is:wt,defineProperty:kt,getOwnPropertyDescriptor:_t,getOwnPropertyNames:St,getOwnPropertySymbols:At,getPrototypeOf:Ct}=Object,te=globalThis,Ve=te.trustedTypes,xt=Ve?Ve.emptyScript:"",Tt=te.reactiveElementPolyfillSupport,B=(o,a)=>o,pe={toAttribute(o,a){switch(a){case Boolean:o=o?xt:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,a){let e=o;switch(a){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},Ue=(o,a)=>!wt(o,a),Ie={attribute:!0,type:String,converter:pe,reflect:!1,useDefault:!1,hasChanged:Ue};Symbol.metadata??=Symbol("metadata"),te.litPropertyMetadata??=new WeakMap;var A=class extends HTMLElement{static addInitializer(a){this._$Ei(),(this.l??=[]).push(a)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(a,e=Ie){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(a)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(a,e),!e.noAccessor){let t=Symbol(),s=this.getPropertyDescriptor(a,t,e);s!==void 0&&kt(this.prototype,a,s)}}static getPropertyDescriptor(a,e,t){let{get:s,set:n}=_t(this.prototype,a)??{get(){return this[e]},set(l){this[e]=l}};return{get:s,set(l){let u=s?.call(this);n?.call(this,l),this.requestUpdate(a,u,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(a){return this.elementProperties.get(a)??Ie}static _$Ei(){if(this.hasOwnProperty(B("elementProperties")))return;let a=Ct(this);a.finalize(),a.l!==void 0&&(this.l=[...a.l]),this.elementProperties=new Map(a.elementProperties)}static finalize(){if(this.hasOwnProperty(B("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(B("properties"))){let e=this.properties,t=[...St(e),...At(e)];for(let s of t)this.createProperty(s,e[s])}let a=this[Symbol.metadata];if(a!==null){let e=litPropertyMetadata.get(a);if(e!==void 0)for(let[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let s=this._$Eu(e,t);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(a){let e=[];if(Array.isArray(a)){let t=new Set(a.flat(1/0).reverse());for(let s of t)e.unshift(ge(s))}else a!==void 0&&e.push(ge(a));return e}static _$Eu(a,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof a=="string"?a.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(a=>this.enableUpdating=a),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(a=>a(this))}addController(a){(this._$EO??=new Set).add(a),this.renderRoot!==void 0&&this.isConnected&&a.hostConnected?.()}removeController(a){this._$EO?.delete(a)}_$E_(){let a=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(a.set(t,this[t]),delete this[t]);a.size>0&&(this._$Ep=a)}createRenderRoot(){let a=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ne(a,this.constructor.elementStyles),a}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(a=>a.hostConnected?.())}enableUpdating(a){}disconnectedCallback(){this._$EO?.forEach(a=>a.hostDisconnected?.())}attributeChangedCallback(a,e,t){this._$AK(a,t)}_$ET(a,e){let t=this.constructor.elementProperties.get(a),s=this.constructor._$Eu(a,t);if(s!==void 0&&t.reflect===!0){let n=(t.converter?.toAttribute!==void 0?t.converter:pe).toAttribute(e,t.type);this._$Em=a,n==null?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(a,e){let t=this.constructor,s=t._$Eh.get(a);if(s!==void 0&&this._$Em!==s){let n=t.getPropertyOptions(s),l=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:pe;this._$Em=s;let u=l.fromAttribute(e,n.type);this[s]=u??this._$Ej?.get(s)??u,this._$Em=null}}requestUpdate(a,e,t,s=!1,n){if(a!==void 0){let l=this.constructor;if(s===!1&&(n=this[a]),t??=l.getPropertyOptions(a),!((t.hasChanged??Ue)(n,e)||t.useDefault&&t.reflect&&n===this._$Ej?.get(a)&&!this.hasAttribute(l._$Eu(a,t))))return;this.C(a,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(a,e,{useDefault:t,reflect:s,wrapped:n},l){t&&!(this._$Ej??=new Map).has(a)&&(this._$Ej.set(a,l??e??this[a]),n!==!0||l!==void 0)||(this._$AL.has(a)||(this.hasUpdated||t||(e=void 0),this._$AL.set(a,e)),s===!0&&this._$Em!==a&&(this._$Eq??=new Set).add(a))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let a=this.scheduleUpdate();return a!=null&&await a,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[s,n]of t){let{wrapped:l}=n,u=this[s];l!==!0||this._$AL.has(s)||u===void 0||this.C(s,void 0,n,u)}}let a=!1,e=this._$AL;try{a=this.shouldUpdate(e),a?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw a=!1,this._$EM(),t}a&&this._$AE(e)}willUpdate(a){}_$AE(a){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(a)),this.updated(a)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(a){return!0}update(a){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(a){}firstUpdated(a){}};A.elementStyles=[],A.shadowRootOptions={mode:"open"},A[B("elementProperties")]=new Map,A[B("finalized")]=new Map,Tt?.({ReactiveElement:A}),(te.reactiveElementVersions??=[]).push("2.1.2");var ve=globalThis,qe=o=>o,ie=ve.trustedTypes,Oe=ie?ie.createPolicy("lit-html",{createHTML:o=>o}):void 0,be="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,ye="?"+C,Dt=`<${ye}>`,j=document,K=()=>j.createComment(""),G=o=>o===null||typeof o!="object"&&typeof o!="function",$e=Array.isArray,Ye=o=>$e(o)||typeof o?.[Symbol.iterator]=="function",fe=`[ 	
\f\r]`,W=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Fe=/-->/g,Be=/>/g,D=RegExp(`>|${fe}(?:([^\\s"'>=/]+)(${fe}*=${fe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),We=/'/g,Ke=/"/g,Ze=/^(?:script|style|textarea|title)$/i,we=o=>(a,...e)=>({_$litType$:o,strings:a,values:e}),r=we(1),ni=we(2),ri=we(3),k=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),Ge=new WeakMap,E=j.createTreeWalker(j,129);function Qe(o,a){if(!$e(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Oe!==void 0?Oe.createHTML(a):a}var Je=(o,a)=>{let e=o.length-1,t=[],s,n=a===2?"<svg>":a===3?"<math>":"",l=W;for(let u=0;u<e;u++){let d=o[u],h,m,g=-1,p=0;for(;p<d.length&&(l.lastIndex=p,m=l.exec(d),m!==null);)p=l.lastIndex,l===W?m[1]==="!--"?l=Fe:m[1]!==void 0?l=Be:m[2]!==void 0?(Ze.test(m[2])&&(s=RegExp("</"+m[2],"g")),l=D):m[3]!==void 0&&(l=D):l===D?m[0]===">"?(l=s??W,g=-1):m[1]===void 0?g=-2:(g=l.lastIndex-m[2].length,h=m[1],l=m[3]===void 0?D:m[3]==='"'?Ke:We):l===Ke||l===We?l=D:l===Fe||l===Be?l=W:(l=D,s=void 0);let b=l===D&&o[u+1].startsWith("/>")?" ":"";n+=l===W?d+Dt:g>=0?(t.push(h),d.slice(0,g)+be+d.slice(g)+C+b):d+C+(g===-2?u:b)}return[Qe(o,n+(o[e]||"<?>")+(a===2?"</svg>":a===3?"</math>":"")),t]},Y=class o{constructor({strings:a,_$litType$:e},t){let s;this.parts=[];let n=0,l=0,u=a.length-1,d=this.parts,[h,m]=Je(a,e);if(this.el=o.createElement(h,t),E.currentNode=this.el.content,e===2||e===3){let g=this.el.content.firstChild;g.replaceWith(...g.childNodes)}for(;(s=E.nextNode())!==null&&d.length<u;){if(s.nodeType===1){if(s.hasAttributes())for(let g of s.getAttributeNames())if(g.endsWith(be)){let p=m[l++],b=s.getAttribute(g).split(C),S=/([.?@])?(.*)/.exec(p);d.push({type:1,index:n,name:S[2],strings:b,ctor:S[1]==="."?ae:S[1]==="?"?ne:S[1]==="@"?re:R}),s.removeAttribute(g)}else g.startsWith(C)&&(d.push({type:6,index:n}),s.removeAttribute(g));if(Ze.test(s.tagName)){let g=s.textContent.split(C),p=g.length-1;if(p>0){s.textContent=ie?ie.emptyScript:"";for(let b=0;b<p;b++)s.append(g[b],K()),E.nextNode(),d.push({type:2,index:++n});s.append(g[p],K())}}}else if(s.nodeType===8)if(s.data===ye)d.push({type:2,index:n});else{let g=-1;for(;(g=s.data.indexOf(C,g+1))!==-1;)d.push({type:7,index:n}),g+=C.length-1}n++}}static createElement(a,e){let t=j.createElement("template");return t.innerHTML=a,t}};function M(o,a,e=o,t){if(a===k)return a;let s=t!==void 0?e._$Co?.[t]:e._$Cl,n=G(a)?void 0:a._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(o),s._$AT(o,e,t)),t!==void 0?(e._$Co??=[])[t]=s:e._$Cl=s),s!==void 0&&(a=M(o,s._$AS(o,a.values),s,t)),a}var se=class{constructor(a,e){this._$AV=[],this._$AN=void 0,this._$AD=a,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(a){let{el:{content:e},parts:t}=this._$AD,s=(a?.creationScope??j).importNode(e,!0);E.currentNode=s;let n=E.nextNode(),l=0,u=0,d=t[0];for(;d!==void 0;){if(l===d.index){let h;d.type===2?h=new H(n,n.nextSibling,this,a):d.type===1?h=new d.ctor(n,d.name,d.strings,this,a):d.type===6&&(h=new oe(n,this,a)),this._$AV.push(h),d=t[++u]}l!==d?.index&&(n=E.nextNode(),l++)}return E.currentNode=j,s}p(a){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(a,t,e),e+=t.strings.length-2):t._$AI(a[e])),e++}},H=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(a,e,t,s){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=a,this._$AB=e,this._$AM=t,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let a=this._$AA.parentNode,e=this._$AM;return e!==void 0&&a?.nodeType===11&&(a=e.parentNode),a}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(a,e=this){a=M(this,a,e),G(a)?a===c||a==null||a===""?(this._$AH!==c&&this._$AR(),this._$AH=c):a!==this._$AH&&a!==k&&this._(a):a._$litType$!==void 0?this.$(a):a.nodeType!==void 0?this.T(a):Ye(a)?this.k(a):this._(a)}O(a){return this._$AA.parentNode.insertBefore(a,this._$AB)}T(a){this._$AH!==a&&(this._$AR(),this._$AH=this.O(a))}_(a){this._$AH!==c&&G(this._$AH)?this._$AA.nextSibling.data=a:this.T(j.createTextNode(a)),this._$AH=a}$(a){let{values:e,_$litType$:t}=a,s=typeof t=="number"?this._$AC(a):(t.el===void 0&&(t.el=Y.createElement(Qe(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===s)this._$AH.p(e);else{let n=new se(s,this),l=n.u(this.options);n.p(e),this.T(l),this._$AH=n}}_$AC(a){let e=Ge.get(a.strings);return e===void 0&&Ge.set(a.strings,e=new Y(a)),e}k(a){$e(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,s=0;for(let n of a)s===e.length?e.push(t=new o(this.O(K()),this.O(K()),this,this.options)):t=e[s],t._$AI(n),s++;s<e.length&&(this._$AR(t&&t._$AB.nextSibling,s),e.length=s)}_$AR(a=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);a!==this._$AB;){let t=qe(a).nextSibling;qe(a).remove(),a=t}}setConnected(a){this._$AM===void 0&&(this._$Cv=a,this._$AP?.(a))}},R=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(a,e,t,s,n){this.type=1,this._$AH=c,this._$AN=void 0,this.element=a,this.name=e,this._$AM=s,this.options=n,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=c}_$AI(a,e=this,t,s){let n=this.strings,l=!1;if(n===void 0)a=M(this,a,e,0),l=!G(a)||a!==this._$AH&&a!==k,l&&(this._$AH=a);else{let u=a,d,h;for(a=n[0],d=0;d<n.length-1;d++)h=M(this,u[t+d],e,d),h===k&&(h=this._$AH[d]),l||=!G(h)||h!==this._$AH[d],h===c?a=c:a!==c&&(a+=(h??"")+n[d+1]),this._$AH[d]=h}l&&!s&&this.j(a)}j(a){a===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,a??"")}},ae=class extends R{constructor(){super(...arguments),this.type=3}j(a){this.element[this.name]=a===c?void 0:a}},ne=class extends R{constructor(){super(...arguments),this.type=4}j(a){this.element.toggleAttribute(this.name,!!a&&a!==c)}},re=class extends R{constructor(a,e,t,s,n){super(a,e,t,s,n),this.type=5}_$AI(a,e=this){if((a=M(this,a,e,0)??c)===k)return;let t=this._$AH,s=a===c&&t!==c||a.capture!==t.capture||a.once!==t.once||a.passive!==t.passive,n=a!==c&&(t===c||s);s&&this.element.removeEventListener(this.name,this,t),n&&this.element.addEventListener(this.name,this,a),this._$AH=a}handleEvent(a){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,a):this._$AH.handleEvent(a)}},oe=class{constructor(a,e,t){this.element=a,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(a){M(this,a)}},Xe={M:be,P:C,A:ye,C:1,L:Je,R:se,D:Ye,V:M,I:H,H:R,N:ne,U:re,B:ae,F:oe},Et=ve.litHtmlPolyfillSupport;Et?.(Y,H),(ve.litHtmlVersions??=[]).push("3.3.3");var et=(o,a,e)=>{let t=e?.renderBefore??a,s=t._$litPart$;if(s===void 0){let n=e?.renderBefore??null;t._$litPart$=s=new H(a.insertBefore(K(),n),n,void 0,e??{})}return s._$AI(o),s};var ke=globalThis,$=class extends A{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let a=super.createRenderRoot();return this.renderOptions.renderBefore??=a.firstChild,a}update(a){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(a),this._$Do=et(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return k}};$._$litElement$=!0,$.finalized=!0,ke.litElementHydrateSupport?.({LitElement:$});var jt=ke.litElementPolyfillSupport;jt?.({LitElement:$});(ke.litElementVersions??=[]).push("4.2.2");var le={" and ":" en ","(empty header)":"(lege header)",", configured as":", ingesteld is",". Counts are starts/reference windows.":". De aantallen geven starts/referenties aan.",". Matching times disable quiet hours.":". Gelijke tijden schakelen stille uren uit.",". The analysis includes":". De analyse bevat","0 \xB7 No pain":"0 \xB7 Geen pijn","1 attack start":"1 gestarte aanval","1 record":"1 registratie","10 \xB7 Worst imaginable pain":"10 \xB7 Hoogst denkbare pijn","A Recorder import is already running for your account.":"Er loopt al een Recorder-import voor jouw account.","A condition seen more often in your previous records was measured. In both halves of the period, the value before recorded starts was":"Een conditie die in je eerdere registraties vaker voorkwam is gemeten. In beide tijdhelften was de waarde v\xF3\xF3r geregistreerde starts","A headache attack is already ongoing.":"Er loopt al een hoofdpijnaanval.","A mapped column is missing.":"Een gekoppelde kolom ontbreekt.","A mapped field is too long.":"Een gekoppeld veld is te lang.","A medication intake is incomplete or invalid.":"Een medicatie-inname is onvolledig of ongeldig.","A year earlier":"Een jaar eerder",Action:"Actie",Actions:"Acties","Activity or impact":"Activiteit of impact","Add as new":"Als nieuw toevoegen","Add intake":"Inname toevoegen","Add intake of {name}":"Inname van {name} toevoegen","Add measurement column":"Meetkolom toevoegen","Add source":"Bron toevoegen","Advanced settings":"Geavanceerde instellingen","Air pressure":"Luchtdruk","All three periods have the same number of calendar days. Days without records may still have included headaches.":"De drie perioden hebben evenveel kalenderdagen. Registratievrije dagen zeggen niets over hoofdpijn op die dagen.","All time":"Altijd","Allow pop-ups to print the consultation summary.":"Sta pop-ups toe om het consultoverzicht af te drukken.","Already recorded.":"Al eerder geregistreerd.","Ambiguous local time":"Dubbele lokale tijd","An earlier record was deleted.":"Een eerdere registratie is verwijderd.",Analysis:"Analyse","Analysis from":"Analyse vanaf","Analysis until (exclusive)":"Analyse tot (exclusief)","Another measurement already exists for this source, category and time.":"Er staat al een andere meting voor deze bron, categorie en tijd.","Apply filter":"Filter toepassen","Around left eye":"Rond oog links","Around right eye":"Rond oog rechts","Ask for correction":"Vraag correctie","Attack notes":"Aanvalsnotities","Attack starts within the period":"Starts vanaf het begin tot aan het einde van de periode","Attacks with a pain score":"Aanvallen met een pijnscore","Attacks with unknown duration":"Aanvallen met onbekende duur",Automatic:"Automatisch",Available:"Beschikbaar","Average duration of completed attacks":"Gemiddelde duur van afgesloten aanvallen","Average pain":"Gemiddelde pijn","Average pain:":"Gemiddelde pijn:",Back:"Terug","Back of head, left":"Achterhoofd links","Back of head, right":"Achterhoofd rechts","Before attacks":"V\xF3\xF3r aanvallen","Behind left ear":"Achter oor links","Behind right ear":"Achter oor rechts","Bridge of nose":"Neusbrug","Bright light":"Fel licht","Busy day":"Drukke dag","CSV file":"CSV-bestand","CSV import":"CSV-import","CSV measurements":"CSV-metingen",Calendar:"Kalender",Cancel:"Annuleren","Card sections":"Kaartonderdelen","Centre back of head":"Achterhoofd midden","Centre of neck":"Nek midden","Change in routine":"Verandering in routine","Check the date and order of the times.":"Controleer de volgorde en datum van de tijden.","Check the times. The end cannot be before the start or in the future.":"Controleer de tijden. Het einde mag niet v\xF3\xF3r de start of in de toekomst liggen.",Chin:"Kin","Choose a CSV of up to 192 KiB.":"Kies een CSV van maximaal 192 KiB.","Choose a Home Assistant source":"Kies een HA-bron","Choose a Home Assistant source for pattern notifications.":"Kies een HA-bron voor patroonmeldingen.","Choose a completed calendar month.":"Kies een afgesloten kalendermaand.","Choose a distinct column and category for each measurement column and enter its unit.":"Kies per meetkolom een verschillende kolom en categorie. Vul ook de eenheid in.","Choose a matching profile":"Kies een passend profiel","Choose a measurement source":"Kies een meetbron","Choose a numeric sensor value or attribute.":"Kies een numerieke sensorwaarde of een numeriek attribuut.","Choose a shorter date range for period comparison.":"Kies een kortere periode om periodes te vergelijken.","Choose a start time first.":"Kies eerst een begintijd.","Choose a valid period of up to 31 days.":"Kies een geldige periode van maximaal 31 dagen.","Choose a valid period of up to 366 days.":"Kies een geldige periode van maximaal 366 dagen.","Choose a weather measurement":"Kies een weermeting","Choose column":"Kies kolom","Choose or link a source for this measurement.":"Kies of koppel een bron voor deze meting.","Close CSV import":"CSV-import sluiten","Close associations":"Verbanden sluiten","Close history":"Historie sluiten","Close monthly overview":"Maandoverzicht sluiten","Close my Home Assistant sources":"Mijn HA-bronnen sluiten","Cold compress":"Koel kompres",Column:"Kolom",Comma:"Komma","Comparable moments":"Vergelijkbare momenten","Compare measurements":"Vergelijk metingen","Comparison failed. Check whether you can still access the source.":"De vergelijking kon niet worden gemaakt. Controleer of je de bron nog kunt lezen.","Comparison requires at least 20 matched starts and 40 reference windows.":"Onvoldoende gegevens voor een vergelijking. Er zijn minstens 20 gematchte starts en 40 referentievensters nodig.","Comparison with completed months":"Vergelijking met afgesloten maanden","Completed attack duration within the period, counting overlap once":"Afgesloten duur binnen de periode, met overlap \xE9\xE9n keer geteld","Completed attacks":"Afgesloten aanvallen","Completed calendar month \xB7":"Afgesloten kalendermaand \xB7","Consultation summary":"Consultoverzicht","Could not load calendar counts.":"Kalenderaantallen konden niet worden geladen.","Could not load sources.":"Bronnen konden niet worden geladen.","Could not prepare the consultation summary.":"Het consultoverzicht kon niet worden gemaakt.","Could not save notification settings.":"De meldingsinstellingen konden niet worden opgeslagen.","Could not select the latest KNMI period. Choose the dates manually.":"De recentste KNMI-periode kon niet worden geselecteerd. Kies de datums handmatig.","Custom attack type":"Eigen aanvalstype","Custom measurement category":"Eigen meetcategorie","Dark room":"Donkere ruimte",Data:"Gegevens","Date format":"Datumformaat","Dates, numbers and labels":"Datums, getallen en labels",Days:"Dagen","Days with records":"Dagen met registratie","Days without records may be unknown. If the end time is unknown, only the start day counts. Headache Insights provides descriptive diary statistics. Associations may be coincidental. The diary does not diagnose or recommend treatment.":"Dagen zonder registratie kunnen onbekend zijn. Bij onbekende eindtijd telt alleen de startdag. Headache Insights is een dagboek met beschrijvende statistiek. Verbanden kunnen toevallig zijn. Het stelt geen diagnoses en geeft geen behandeladvies.","Decimal separator":"Decimaalteken",Delete:"Verwijderen","Delete all locally stored measurements for this source?":"Alle lokaal opgeslagen metingen van deze koppeling verwijderen?","Delete source":"Bron verwijderen","Delete this import profile?":"Dit importprofiel verwijderen?","Delete this record?":"Deze registratie verwijderen?","Delete this source link and its locally stored measurements?":"Deze bronkoppeling en de lokaal opgeslagen metingen verwijderen?",Delimiter:"Scheidingsteken",Diary:"Dagboek","Difference between medians:":"Verschil tussen medianen:","Difference for the selected period:":"Verschil gekozen periode:","Difference from this month:":"Verschil met deze maand:","Difference in the first and second halves:":"Verschil in de eerste en tweede helft:","Difference unavailable because records are missing.":"Verschil onbekend door ontbrekende registraties.","Difference unavailable.":"Verschil onbekend.","Difficulty concentrating":"Moeite met concentreren",Disabled:"Uitgeschakeld","Dismiss notification":"Melding sluiten","Disrupted sleep":"Slaap verstoord","Distinct local calendar days with recorded headache":"Unieke lokale kalenderdagen met geregistreerde hoofdpijn",Dizziness:"Duizelig",Dose:"Dosis",Dot:"Punt","Download my diary as CSV":"Mijn dagboek als CSV downloaden","Download next CSV part":"Volgend CSV-deel downloaden","Downloaded CSV with 1 record.":"CSV met 1 registratie gedownload.","Downloaded CSV with {count} records.":"CSV met {count} registraties gedownload.",Duplicate:"Dubbel",Duration:"Duur","Duration unit":"Duureenheid","Early symptoms":"Voorafgaande verschijnselen",Edit:"Aanpassen","Edit attack":"Aanval aanpassen","Edit details":"Details aanpassen","Edit source":"Bron aanpassen","Enable pattern notifications":"Patroonmeldingen inschakelen","Enable the source to fetch Recorder history.":"Schakel de bron in om Recorder-historie op te halen.",Enabled:"Ingeschakeld",End:"Einde","End attack":"Aanval stoppen","End date missing.":"Einddatum ontbreekt.","End offset (minutes or +hh:mm)":"Eindoffset (minuten of +uu:mm)","End time (optional)":"Eindtijd (optioneel)","End time unknown":"Eindtijd onbekend","Ended just now":"Zojuist ge\xEBindigd","Enter a name, dose, unit and time for each intake. The time cannot be in the future.":"Vul per inname een naam, dosis, eenheid en tijd in. De tijd mag niet in de toekomst liggen.","Enter a valid date and time, for example 2026-02-01T10:30.":"Vul een geldige datum en tijd in, bijvoorbeeld 2026-02-01T10:30.","Enter an ISO time with an explicit UTC offset":"ISO-tijd met expliciete UTC-offset invoeren","Entered for":"Ingevuld bij","Entity ID":"Entiteits-ID","Entity value":"Entiteitswaarde","Erase my diary":"Mijn dagboek wissen","Erase stored measurements":"Opgeslagen metingen wissen","Existing measurement \xB7":"Bestaande meting \xB7","Exploratory associations":"Verkennende verbanden",Fatigue:"Vermoeidheid","Fetch Recorder history":"Recorder-historie ophalen","File and settings":"Bestand en instellingen","First data row":"Eerste gegevensregel","First occurrence":"Eerste voorkomen","Fixed measurement category":"Vaste meetcategorie","Fixed source name":"Vaste bronnaam","Fixed unit":"Vaste eenheid","For each source, compare the median over the 24 full hours before the start hour with reference windows at the same local time and weekday. Each window requires at least 20 hourly values.":"Vergelijk per bron de mediaan van 24 volledige uren v\xF3\xF3r het startuur met referentievensters op dezelfde weekdag en lokale tijd. Per venster moeten minstens 20 uurwaarden bekend zijn.","For example, 2025-10-26T02:30:00+02:00.":"Bijvoorbeeld 2025-10-26T02:30:00+02:00.","For example, sleep duration":"Bijvoorbeeld slaapduur","For weather analysis, link a weather measurement or a numeric weather sensor. Enable local storage for new readings, or fetch available Recorder history under View history. Then open Analysis and View associations.":"Koppel voor weeranalyse een weermeting of een numerieke weersensor. Zet lokale opslag aan voor nieuwe metingen of haal beschikbare Recorder-historie op via Historie bekijken. Kies daarna Analyse en Verbanden bekijken.",Forehead:"Voorhoofd",From:"Vanaf","From Recorder":"Uit Recorder",Front:"Voorkant","Front crown":"Kruin voor","Full duration of completed attacks that started within the period":"Volledige duur van afgesloten aanvallen die in de periode begonnen","Generate a new preview after making changes.":"Maak een nieuwe preview na je wijzigingen.","Generic CSV":"Generieke CSV",Headache:"Hoofdpijn","Headache Insights has not been set up or is temporarily unavailable.":"Headache Insights is nog niet ingesteld of tijdelijk niet beschikbaar.","Headache attacks":"Hoofdpijnaanvallen","Headache days":"Hoofdpijndagen","Header row":"Headerregel",Heat:"Warmte","Highest pain per day":"Hoogste pijnscore per dag","Highest pain: {pain}/10":"Hoogste pijnscore: {pain}/10","Historical sensor measurements":"Historische sensormetingen","Host administrators and Home Assistant backups can access stored diary data.":"Hostbeheerders en Home Assistant-back-ups kunnen opgeslagen dagboekgegevens inzien.",Hours:"Uren","How to use weather data":"Weergegevens gebruiken",Hunger:"Honger","Identical row in this CSV.":"Identieke rij in deze CSV.","Immediately preceding":"Direct voorafgaand","Import CSV":"CSV importeren","Import and export":"Import en export","Import profile name":"Naam van het importprofiel","Import profile saved.":"Importprofiel opgeslagen.","Import type":"Importtype","Include in summary":"Opnemen in overzicht",Intake:"Inname",Invalid:"Ongeldig",Irritability:"Prikkelbaarheid","Label separator":"Labels scheiden op","Lack of sleep":"Weinig slaap",Latest:"Laatste","Latest period with enough data for both KNMI charts selected.":"De recentste periode met genoeg gegevens voor beide KNMI-grafieken is geselecteerd.",Layout:"Indeling","Left cheek":"Wang links","Left jaw":"Kaak links","Left side of neck":"Nek links","Left temple":"Slaap links","Less active":"Minder actief","Light sensitivity":"Lichtgevoelig","Link source":"Bron koppelen","Link weather data":"Weergegevens koppelen","Linked sources":"Bronkoppelingen","Live via Home Assistant":"Live via HA","Load CSV measurements":"CSV-metingen laden","Load diary":"Dagboek laden","Local storage off":"Lokale opslag uit","Local storage on":"Lokale opslag aan","Locally stored measurements were deleted.":"De lokaal opgeslagen metingen zijn verwijderd.","Log a past attack":"Aanval achteraf toevoegen","Log attack":"Aanval registreren","Log attack on selected day":"Aanval op gekozen dag toevoegen","Long form (one measurement per row)":"Long-form (\xE9\xE9n meting per rij)","Manage history":"Historie beheren","Manage import profiles":"Importprofielen beheren","Map a column to Start.":"Koppel een kolom aan Start.","Map a source column or enter a fixed source name.":"Koppel een bronkolom of vul een vaste bronnaam in.","Map columns":"Kolommen koppelen","Map the value and choose a measurement category and unit.":"Koppel de waarde en kies een meetcategorie en eenheid.","Maximum pain score in source (1\u2013100)":"Maximum bronschaal pijn (1\u2013100)","Mean / median duration":"Gemiddelde / mediane duur","Mean / median duration in hours (":"Gem. / med. duur in uren (","Mean / median pain":"Gemiddelde / mediane pijn","Mean / median pain (":"Gem. / med. pijn (","Mean and median of entered pain scores, including zero":"Gemiddelde en mediaan onder ingevulde pijnscores, inclusief nul","Measurement category":"Meetcategorie","Measurement column":"Meetkolom","Measurement columns":"Meetkolommen","Measurement timestamp (required)":"Meettijdstip (verplicht)","Measurement value":"Meetwaarde","Median before recorded starts:":"Mediaan v\xF3\xF3r geregistreerde starts:","Median in reference windows:":"Mediaan in referentievensters:","Median pain":"Mediane pijnscore","Medication intakes":"Medicatie-innames","Medication name":"Naam medicijn","Medication notes":"Medicatie-opmerkingen","Medication use":"Medicatiegebruik",Minutes:"Minuten","Missed appointment":"Afspraak gemist","Missed school":"School gemist","Missed work":"Werk gemist",Month:"Maand","Monthly overview":"Maandoverzicht","Monthly trends":"Maandtrends","More actions":"Meer acties","More records":"Meer registraties","Multiple rows update the same record. Choose one update.":"Meerdere rijen werken dezelfde registratie bij. Kies \xE9\xE9n update.","My Home Assistant sources":"Mijn HA-bronnen",Nausea:"Misselijkheid","Neck pain":"Nekpijn",New:"Nieuw",Next:"Volgende","Next month":"Volgende maand","Next rows":"Volgende rijen","No CSV measurements have been stored.":"Er zijn geen CSV-metingen opgeslagen.","No attack notes recorded.":"Geen aanvalsnotities geregistreerd.","No current value":"Geen actuele waarde","No impact":"Geen invloed","No medication":"Geen medicatie","No medication recorded.":"Geen medicatie geregistreerd.","No pain (0)":"Geen pijn (0)","No period with enough data for both KNMI charts was found.":"Geen periode met genoeg gegevens voor beide KNMI-grafieken gevonden.","No readable entities found.":"Geen leesbare entiteiten gevonden.","No readable measurements are stored for this source.":"Voor deze bron zijn geen leesbare metingen opgeslagen.","No records":"Geen registraties","No records in this period.":"Geen registraties in deze periode.","No rows selected for processing.":"Geen rijen geselecteerd om te verwerken.","No weather entity found. Search for a numeric weather sensor instead.":"Geen weerentiteit gevonden. Zoek naar een numerieke weersensor.","Non-numeric value":"Geen numerieke waarde","Not enough data. Matched attacks: {cases}/20. Reference windows: {references}/40.":"Te weinig gegevens. Gekoppelde aanvallen: {cases}/20. Vergelijkingsmomenten: {references}/40.","Not entered":"Niet ingevuld",Note:"Notitie","Note (optional)":"Notitie (optioneel)","Notes and summary":"Notitie en overzicht","Notification source":"Meldingsbron","One hour ago":"Een uur geleden",Ongoing:"Loopt","Ongoing attack":"Actieve aanval","Open monthly overview":"Maandoverzicht openen","Outdoor temperature":"Buitentemperatuur","Overwrite this import profile?":"Dit importprofiel overschrijven?",Page:"Pagina",Pain:"Pijn","Pain location":"Pijnlocatie","Pain score":"Pijnscore","Pain score unknown":"Pijnscore onbekend","Pain scores":"Pijnscores","Past 3 months":"Afgelopen 3 maanden","Past 6 months":"Afgelopen halfjaar","Past month":"Afgelopen maand","Past year":"Afgelopen jaar","Pattern notification \xB7":"Patroonmelding \xB7","Pattern notifications":"Patroonmeldingen","Pattern notifications disabled.":"Patroonmeldingen uitgeschakeld.","Pattern notifications enabled.":"Patroonmeldingen ingeschakeld.","Period comparison":"Periodevergelijking","Permanently erase your diary and personal settings?":"Je dagboek en persoonlijke instellingen permanent wissen?","Personal favorites":"Persoonlijke favorieten","Possible match \xB7":"Mogelijke match \xB7","Pressing pain":"Drukkende pijn",Preview:"Preview","Preview consultation summary":"Voorbeeld bekijken","Preview import":"Importpreview maken","Previous batches":"Eerdere batches","Previous month":"Vorige maand","Previous rows":"Vorige rijen","Previously deleted":"Eerder verwijderd","Print summary":"Overzicht afdrukken",Privacy:"Privacy","Private to this card, at most once every 24 hours. An up-to-date Home Assistant source is required.":"Priv\xE9 in deze kaart, maximaal \xE9\xE9n keer per 24 uur. Een actuele HA-bron is nodig.","Process selected rows":"Geselecteerde rijen verwerken","Process {count} selected {kind}? All other rows will be skipped.":"{count} geselecteerde {kind} verwerken? Alle overige rijen worden overgeslagen.",Progress:"Voortgang","Quality (optional)":"Kwaliteit (optioneel)","Quick date ranges":"Snelle periodes","Quiet from":"Stil vanaf","Quiet hours in":"Stille uren in","Quiet until":"Stil tot","Read CSV":"CSV lezen","Read access missing":"Leesrecht ontbreekt","Rear crown":"Kruin achter","Rear view":"Achterkant","Recorded starts":"Geregistreerde starts","Recorder from":"Recorder vanaf","Recorder is disabled, starting or temporarily unavailable.":"Recorder is uitgeschakeld, nog niet klaar of tijdelijk onbereikbaar.","Recorder until (exclusive)":"Recorder tot (exclusief)",Records:"Registraties","Records by month":"Registraties per maand","Reference windows contain no recorded attack. The diary may be incomplete. Comparing more sources increases the chance of coincidental associations.":"Referentievensters bevatten geen geregistreerde aanval. Of het dagboek volledig is, blijft onbekend. Bij het vergelijken van meerdere bronnen neemt de kans op toevallige verbanden toe.","Refine your search to see more results.":"Verfijn de zoekterm voor meer resultaten.","Refresh history":"Historie vernieuwen","Refresh sources":"Bronnen vernieuwen","Relative humidity":"Relatieve luchtvochtigheid",Remove:"verwijderen","Remove intake":"Inname verwijderen","Report month":"Rapportmaand","Reported factors":"Gemelde factoren","Reported for attacks that started this month":"Gemeld bij aanvallen die deze maand begonnen","Reported impact":"Ervaren impact","Reported medication":"Gemelde medicatie","Reported relief":"Ervaren verlichting","Reported relief measures":"Gemelde verlichting",Resting:"Rusten","Right cheek":"Wang rechts","Right jaw":"Kaak rechts","Right side of neck":"Nek rechts","Right temple":"Slaap rechts",Row:"Rij","Sample from the file":"Voorbeeld uit het bestand","Save / duplicate profile":"Profiel opslaan / dupliceren","Save attack":"Aanval opslaan","Save notification settings":"Meldingen opslaan","Save now":"Nu opslaan","Save source":"Bron opslaan","Saved profile":"Opgeslagen profiel","Search by name or entity ID":"Zoek op naam of entiteits-ID","Search entities":"Entiteiten zoeken","Second occurrence":"Tweede voorkomen","Select at least one section.":"Kies minstens \xE9\xE9n onderdeel.","Selected areas and your own description":"Gekozen plekken en eigen omschrijving","Selected period":"Gekozen periode","Self-reported type":"Zelfgerapporteerd type","Self-reported types":"Zelfgerapporteerde typen",Semicolon:"Puntkomma","Sensor measurements":"Sensormetingen","Separate end time":"Eindtijd apart","Separate start time":"Starttijd apart","Separate time":"Tijd apart","Sign in again to open your diary.":"Meld je opnieuw aan om je dagboek te openen.",Skip:"Overslaan",Sleeping:"Slapen","Sound sensitivity":"Geluidsgevoelig",Source:"Bron","Source column":"Bronkolom","Source link deleted.":"Bronkoppeling verwijderd.","Source link saved.":"Bronkoppeling opgeslagen.","Source name for stable record IDs":"Bronnaam voor stabiele record-ID\u2019s",Sources:"Bronnen","Sources are optional. You can see the current Home Assistant value and when it was reported.":"Bronnen zijn optioneel. Je ziet de actuele HA-waarde en het tijdstip waarop HA de waarde meldde.","Stable source record ID":"Stabiele bronrecord-ID",Stale:"Verouderd","Stale after (minutes)":"Verouderd na (minuten)","Start (required)":"Start (verplicht)","Start headache attack":"Start hoofdpijnaanval","Start offset (minutes or +hh:mm)":"Startoffset (minuten of +uu:mm)","Start time":"Begintijd","Start time missing":"Begintijd ontbreekt",Started:"Begonnen","Started just now":"Zojuist begonnen",Step:"Stap","Still ongoing":"Loopt nog","Store available Recorder history for this source locally?":"Beschikbare Recorder-historie voor deze bron lokaal opslaan?","Store measurements from a Home Assistant source or import sensor measurements from CSV.":"Sla metingen van een HA-bron op of importeer sensormetingen uit CSV.","Store new measurements locally":"Nieuwe metingen lokaal bewaren","Stored CSV measurements":"Opgeslagen CSV-metingen","Stored measurements \xB7":"Opgeslagen metingen \xB7","Sum of completed attack duration within the period":"Som van afgesloten duur binnen de periode","Suspected factors":"Vermoedelijke factoren",Symptoms:"Symptomen","Text encoding":"Tekstcodering","The CSV contains an incorrectly quoted field.":"De CSV bevat een onjuist geciteerd veld.","The CSV exceeds the limit for rows, columns or field length.":"De CSV overschrijdt de limiet voor rijen, kolommen of veldlengte.","The action failed. Refresh the overview and try again.":"De actie kon niet worden uitgevoerd. Vernieuw het overzicht en probeer opnieuw.","The association may be coincidental. This notification does not provide a medical prediction.":"Het verband kan toevallig zijn. Deze melding geeft geen medische voorspelling.","The columns do not match Headache Insights v1. Try the Generic CSV preset.":"De kolommen horen niet bij Headache Insights v1. Kies anders Generieke CSV.","The columns have changed. Check and map them again.":"De kolommen zijn veranderd. Controleer en koppel ze opnieuw.","The date or time does not match the selected format.":"Datum of tijd past niet bij het gekozen formaat.","The diary or input has changed. Generate a new preview.":"Het dagboek of de invoer is veranderd. Maak opnieuw een preview.","The dot shows the median. The bar shows the middle half of the values.":"De stip toont de mediaan. De balk toont de middelste helft van de waarden.","The duration does not match the selected unit or format.":"Duur past niet bij de gekozen eenheid of notatie.","The encoding is incorrect. Choose the encoding of your file.":"De tekstcodering klopt niet. Kies de codering van je bestand.","The end time and duration disagree.":"Eindtijd en duur spreken elkaar tegen.","The file contains conflicting values for the same source, category and time.":"Dezelfde bron, categorie en tijd staan met verschillende gegevens in het bestand.","The first data row must follow the header row.":"De eerste gegevensregel moet na de headerregel komen.","The import action failed.":"De importactie is niet uitgevoerd.","The last valid Home Assistant value per UTC hour. Unknown hours remain empty.":"De laatste geldige HA-waarde per UTC-uur. Onbekende uren blijven leeg.","The local time is ambiguous or does not exist. Use an offset or choose how to resolve it in settings.":"Lokale tijd is dubbelzinnig of bestaat niet. Gebruik een offset of kies expliciet bij de instellingen.","The measurement timestamp is in the future.":"Het meettijdstip ligt in de toekomst.","The number of fields differs from the header.":"Aantal velden wijkt af van de header.","The pain score does not match the selected scale.":"Pijnscore past niet bij de gekozen schaal.","The same source record ID appears multiple times. Correct or split the file.":"Dezelfde bronrecord-ID staat meermaals in deze CSV. Corrigeer of splits het bestand.","The selected header row was not found.":"De gekozen headerregel is niet gevonden.","The selected period has not started yet.":"De gekozen periode is nog niet begonnen.","The source action failed.":"De bronactie kon niet worden uitgevoerd.","The source contains multiple units in this period.":"De bron bevat verschillende eenheden in deze periode.","The source has changed. Open the history again.":"De bron is intussen gewijzigd. Open de historie opnieuw.","The source, measurement category or unit is missing or too long.":"Bron, meetcategorie of eenheid ontbreekt of is te lang.","The specified unit does not match the reported unit.":"De opgegeven eenheid komt niet overeen met de gemelde eenheid.","The time or source record ID matches another record.":"De tijd of bronrecord-ID komt overeen met een andere registratie.","The timestamp offset differs from the offset column.":"De tijdstempel heeft een andere offset dan de offsetkolom.","The value must be a finite number.":"De waarde is geen geldig eindig getal.","There are no data rows.":"Er zijn geen gegevensrijen.","There are no records for this month.":"Voor deze maand zijn er geen registraties.","There are no records for this period.":"Voor deze periode zijn er geen registraties.","This attack has changed. Close the form and reload the data.":"Deze aanval is inmiddels gewijzigd. Sluit het formulier en laad de gegevens opnieuw.","This attack is ongoing.":"Deze aanval loopt nog.","This entity and field are already linked to the same category.":"Deze entiteit en dit veld zijn al aan dezelfde categorie gekoppeld.","This entity is no longer in Home Assistant. Choose an available entity.":"Deze entiteit staat niet meer in Home Assistant. Kies een beschikbare entiteit.","This local time is ambiguous or does not exist due to a clock change. Use an ISO time with an explicit UTC offset.":"Deze lokale tijd is dubbelzinnig of bestaat niet door de klokwisseling. Gebruik een ISO-tijd met expliciete UTC-offset.","This overview describes your diary. Reported factors and relief measures may coincide with attacks by chance. Headache Insights does not diagnose or recommend treatment.":"Dit overzicht beschrijft je dagboek. Gemelde factoren en verlichting kunnen toevallig samenvallen met aanvallen. Headache Insights stelt geen diagnoses en geeft geen behandeladvies.","This period contains too many Recorder rows. Choose a shorter period.":"Deze periode heeft te veel Recorder-rijen. Kies een kortere periode.","This record may overlap another. Save anyway?":"Deze registratie overlapt mogelijk met een andere. Toch opslaan?","This source no longer exists. Refresh the list.":"Deze bron bestaat niet meer. Vernieuw het overzicht.","This weather entity may expose other numeric attributes. You can also use a separate weather sensor.":"Deze weerentiteit kan andere numerieke attributen hebben. Je kunt ook een aparte weersensor gebruiken.","Throbbing pain":"Kloppende pijn","Time taken":"Tijd van inname","Time zone":"Tijdzone","Time zone per row":"Tijdzone per rij","Too little data to compare the two halves.":"Te weinig gegevens voor een vergelijking tussen beide helften.","Total duration":"Bruto duur","Total unique duration":"Totale unieke duur","Twelve calendar months through the end of the selected period. A partial month ends on the last selected day or today, whichever comes first.":"Twaalf kalendermaanden tot en met het einde van je keuze. Een deelmaand loopt tot de laatste gekozen dag of vandaag.","Type aliases (old=new; old=new)":"Type-aliases (oud=nieuw; oud=nieuw)","UTC offset (minutes or +hh:mm)":"UTC-offset (minuten of +uu:mm)",Unavailable:"Niet beschikbaar","Undid 1 change.":"1 wijziging teruggedraaid.","Undid {count} changes.":"{count} wijzigingen teruggedraaid.","Undo import":"Terugdraaien","Undo the changes from this batch?":"De wijzigingen uit deze batch terugdraaien?","Unique duration":"Unieke duur",Unit:"Eenheid","Unit (optional)":"Eenheid (optioneel)","Unit changed or does not match":"Eenheid gewijzigd of wijkt af",Unknown:"Onbekend","Unknown duration":"Duur onbekend","Unknown type":"Type onbekend","Unknown value":"Onbekende waarde","Unknown values (semicolon-separated)":"Onbekende waarden (;-gescheiden)",Unsure:"Geen idee","Until (exclusive)":"Tot (exclusief)","Up to 192 KiB, 1,000 data rows and 64 columns. Row numbers count CSV records, including quoted line breaks.":"Maximaal 192 KiB, 1000 gegevensrijen en 64 kolommen. Rijnummers tellen CSV-records, ook bij geciteerde regeleinden.","Update existing measurement":"Bestaande meting bijwerken","Update existing record":"Bestaande registratie bijwerken","Use an IANA time zone such as Europe/Amsterdam.":"Gebruik een IANA-tijdzone zoals Europe/Amsterdam.","Use at most 4,000 measurements per file.":"Kies maximaal 4000 metingen per bestand.","Use offset minutes or an offset such as +02:00.":"Gebruik offsetminuten of een offset zoals +02:00.","Use the Home Assistant unit":"Gebruik de eenheid van HA","Value or attribute":"Waarde of attribuut","View associations":"Verbanden bekijken","View history":"Historie bekijken","View month":"Maand bekijken","View or correct source values":"Bronwaarden bekijken of corrigeren","View value":"Waarde bekijken","Visual symptoms":"Visuele verschijnselen",Vomiting:"Braken","Weather change":"Weersverandering","Weather comparison":"Weervergelijking","What did you notice beforehand?":"Wat merkte je vooraf?","What did you notice during the attack?":"Wat merkte je tijdens de aanval?","What did you take?":"Wat heb je genomen?","What did you try for relief?":"Wat heb je geprobeerd ter verlichting?","What type was it?":"Welk type was het?","What was your highest pain score?":"Wat was je hoogste pijnscore?","What you took (name and optional dose)":"Wat je hebt genomen (eigen naam en eventuele dosis)","When did the attack happen?":"Wanneer was de aanval?","Where was the pain?":"Waar zat de pijn?","Which activities were affected?":"Wat lukte minder goed?","Which factors do you suspect?":"Welke factoren vermoed je?","Wide form (multiple measurement columns)":"Wide-form (meerdere meetkolommen)","Wind speed":"Windsnelheid","Working\u2026":"Bezig\u2026",Yawning:"Geeuwen","You can link up to 32 sources.":"Je kunt maximaal 32 bronnen koppelen.","You do not have read access to this entity.":"Je hebt geen leesrecht voor deze entiteit.","You have no linked sources yet.":"Je hebt nog geen bronnen gekoppeld.","Your description or additional options":"Eigen omschrijving of extra opties","Your private headache diary and descriptive statistics.":"Je persoonlijke hoofdpijndagboek en beschrijvende statistieken.","added \xB7":"toegevoegd \xB7",and:"en","attack windows could be matched to":"startvensters konden worden gekoppeld aan","attack windows had sufficient sensor coverage.":"startvensters hadden voldoende sensordekking.","calendar days":"kalenderdagen",column:"kolom","d-m-yy hh:mm":"d-m-jj uu:mm","d-m-yyyy hh:mm":"d-m-jjjj uu:mm","d/m/yyyy hh:mm":"d/m/jjjj uu:mm","days with records \xB7":"dagen met registratie \xB7",h:"u","hh:mm":"uu:mm",higher:"hoger","hourly values":"uurwaarden","hourly values \xB7":"uurwaarden \xB7",hours:"uur","known values \xB7":"waarden bekend \xB7",lower:"lager","m/d/yy hh:mm":"m/d/jj uu:mm","m/d/yyyy h:mm AM/PM":"m/d/jjjj u:mm AM/PM","m/d/yyyy hh:mm":"m/d/jjjj uu:mm","matched starts and":"gematchte starts en",measurements:"metingen","middle 50%:":"middelste 50%:",of:"van","ongoing attacks":"actieve starts",records:"registraties","reference windows.":"referentievensters.",rows:"rijen","sensor.example":"sensor.voorbeeld","still ongoing. Days without records may be unknown.":"nog actief. Dagen zonder registratie kunnen onbekend zijn.",to:"tot","unique duration":"unieke duur","unknown unit":"eenheid onbekend",updated:"bijgewerkt","with unknown duration \xB7":"met onbekende duur \xB7","{count} attack starts":"{count} gestarte aanvallen","{count} measurements or records were changed or deleted later. The batch was not rolled back.":"{count} metingen of registraties zijn later gewijzigd of verwijderd. De batch is niet teruggedraaid.","{count} of {total} shown":"{count} van {total} getoond","{created} added, {updated} updated, {skipped} skipped.":"{created} toegevoegd, {updated} bijgewerkt, {skipped} overgeslagen.","{intakes} recorded intakes, listed separately in {attacks} attacks":"{intakes} vastgelegde innames, daarnaast vermeld bij {attacks} aanvallen","{saved} hourly values added or updated. Recorder supplied valid values for {available} of {total} hourly slots. {skipped} unusable rows were skipped.":"{saved} uurwaarden toegevoegd of bijgewerkt. Recorder leverde geldige waarden voor {available} van {total} uurvakken. {skipped} onbruikbare rijen overgeslagen.","{total} records":"{total} registraties","\xB7 All recorded types":"\xB7 Alle geregistreerde typen","\xB7 Home Assistant reports":"\xB7 HA meldt","\xB7 Last start:":"\xB7 Laatste start:","\xB7 Pain score":"\xB7 Pijnscore","\xB7 Pain score:":"\xB7 Pijnscore:","\xB7 Reported by Home Assistant at":"\xB7 Door HA gemeld op","\xB7 ongoing":"\xB7 loopt nog","\xB7 partial month":"\xB7 deelmaand","\xB7 quality:":"\xB7 kwaliteit:","\xB7 unknown unit":"\xB7 eenheid onbekend"};function tt(o){return o?.toLowerCase().split("-")[0]==="nl"?"nl":"en"}function f(o){return o==="nl"?"nl-NL":"en-GB"}function i(o,a,e){let t=a==="nl"&&Object.hasOwn(le,o)?le[o]:o;return e?t.replace(/\{(\w+)\}/g,(s,n)=>String(e[n]??s)):t}var Rt=new Map(Object.entries(le).map(([o,a])=>[a,o]));function N(o,a){return a==="en"?Rt.get(o)??o:o}var Pt=[["days","Headache days"],["duration","Duration"],["pain","Pain scores"],["medication","Medication use"],["notes","Attack notes"]],_e=class extends ${constructor(){super(...arguments);this.language="en";this.zone="UTC";this.period={from:"",until:""};this.error="";this.busy=!1}static{this.properties={language:{attribute:!1},zone:{attribute:!1},period:{attribute:!1},request:{attribute:!1},preview:{state:!0},error:{state:!0},busy:{state:!0}}}static{this.styles=w`
    form, article { display: grid; gap: .75rem; margin-block: .8rem; }
    fieldset { display: flex; flex-wrap: wrap; gap: .65rem 1rem; border: 1px solid var(--divider-color);
      border-radius: .65rem; min-inline-size: 0; }
    .dates { display: flex; flex-wrap: wrap; gap: .65rem; }
    .dates label { display: grid; gap: .3rem; }
    input, button { font: inherit; color: inherit; }
    button, input[type="date"] { border: 1px solid var(--divider-color); border-radius: .5rem;
      padding: .6rem; background: var(--card-background-color); }
    button { min-height: 44px; cursor: pointer; justify-self: start; }
    article { border: 1px solid var(--divider-color); border-radius: .65rem; padding: 1rem; }
    h4, h5, p, dl, ul { margin: .25rem 0; }
    dt { font-weight: 600; }
    dd { margin-inline-start: 0; margin-bottom: .35rem; }
    .note { white-space: pre-wrap; overflow-wrap: anywhere; }
  `}async prepare(e){if(e.preventDefault(),this.busy||!this.request)return;this.preview=void 0,this.error="";let t=new FormData(e.currentTarget),s=String(t.get("from")),n=String(t.get("until")),l=t.getAll("include");if(!l.length){this.error="Select at least one section.";return}this.busy=!0;try{let u=await this.request({from:s,until:n,include:l,timezone:this.zone});this.isConnected&&(this.preview={from:s,until:n,report:u})}catch(u){this.error=u?.code==="invalid_period"?"Choose a valid period of up to 366 days.":"Could not prepare the consultation summary."}finally{this.busy=!1}}print(){let e=this.renderRoot.querySelector("article");if(!e||!this.preview)return;let t=window.open("","_blank");if(!t){this.error="Allow pop-ups to print the consultation summary.";return}t.opener=null;let s=t.document;s.documentElement.lang=this.language,s.title=i("Consultation summary",this.language);let n=s.createElement("style");n.textContent=`
      body { margin: 20px; font: 11pt/1.45 system-ui, sans-serif; color: #141414; }
      h4 { font-size: 20pt; margin-top: 0; } h5 { font-size: 13pt; margin-bottom: 0; }
      dt { font-weight: 600; } dd { margin: 0 0 .4rem; }
      section { margin-block: 1rem; } h5 { break-after: avoid; } li { break-inside: avoid; }
      .note { white-space: pre-wrap; overflow-wrap: anywhere; }
      @page { margin: 15mm; }
    `,s.head.append(n),s.body.append(s.importNode(e,!0)),t.focus(),t.requestAnimationFrame(()=>t.print())}summary({from:e,until:t,report:s}){let n=new Intl.NumberFormat(f(this.language),{maximumFractionDigits:2}),l=new Intl.DateTimeFormat(f(this.language),{dateStyle:"medium",timeZone:this.zone}),u=new Intl.DateTimeFormat(f(this.language),{dateStyle:"medium",timeZone:"UTC"}),d=(m,g=1,p="")=>m==null?i("Unknown",this.language):n.format(m/g)+(p?" "+i(p,this.language):""),h=(m,g)=>r`<dt>${i(m,this.language)}</dt><dd>${g}</dd>`;return r`<article>
      <h4>${i("Consultation summary",this.language)}</h4>
      <p>${u.format(new Date(e))} – ${u.format(new Date(Date.parse(t)-864e5))}</p>
      ${s.days?r`<section><h5>${i("Headache days",this.language)}</h5><dl>
        ${h("Days with records",d(s.days.days))}
        ${h("Recorded starts",d(s.days.starts))}</dl></section>`:c}
      ${s.duration?r`<section><h5>${i("Duration",this.language)}</h5><dl>
        ${h("Total unique duration",d(s.duration.duration_unique,3600,"hours"))}
        ${h("Average duration of completed attacks",d(s.duration.duration_mean,3600,"hours"))}
        ${h("Completed attacks",d(s.duration.closed))}
        ${h("Attacks with unknown duration",d(s.duration.unknown_duration+s.duration.active))}
      </dl></section>`:c}
      ${s.pain?r`<section><h5>${i("Pain scores",this.language)}</h5><dl>
        ${h("Average pain",d(s.pain.pain_mean))}
        ${h("Median pain",d(s.pain.pain_median))}
        ${h("Attacks with a pain score",d(s.pain.pain_n))}
      </dl></section>`:c}
      ${s.medication?r`<section><h5>${i("Medication use",this.language)}</h5>
        ${s.medication.length?r`<ul>${s.medication.map(({name:m,intakes:g,attacks:p})=>r`
          <li>${m} · ${i("{intakes} recorded intakes, listed separately in {attacks} attacks",this.language,{intakes:g,attacks:p})}</li>`)}</ul>`:r`<p>${i("No medication recorded.",this.language)}</p>`}
      </section>`:c}
      ${s.notes?r`<section><h5>${i("Attack notes",this.language)}</h5>
        ${s.notes.length?r`<ul>${s.notes.map(({start:m,text:g})=>r`
          <li><strong>${l.format(new Date(m*1e3))}</strong><p class="note">${g}</p></li>`)}</ul>`:r`<p>${i("No attack notes recorded.",this.language)}</p>`}
      </section>`:c}
    </article>`}render(){return r`<form @submit=${this.prepare} @change=${()=>{this.preview=void 0,this.error=""}}>
      <div class="dates">
        <label>${i("From",this.language)} <input name="from" type="date" required .value=${this.period.from} ?disabled=${this.busy}></label>
        <label>${i("Until (exclusive)",this.language)} <input name="until" type="date" required .value=${this.period.until} ?disabled=${this.busy}></label>
      </div>
      <fieldset ?disabled=${this.busy}><legend>${i("Include in summary",this.language)}</legend>
        ${Pt.map(([e,t])=>r`<label><input type="checkbox" name="include" value=${e} ?checked=${e!=="notes"}>
          ${i(t,this.language)}</label>`)}
      </fieldset>
      <button ?disabled=${this.busy}>${i("Preview consultation summary",this.language)}</button>
    </form>
    ${this.error?r`<p role="alert">${i(this.error,this.language)}</p>`:c}
    ${this.preview?r`${this.summary(this.preview)}
      <button @click=${this.print}>${i("Print summary",this.language)}</button>`:c}`}};customElements.define("headache-insights-consult",_e);var Se=o=>o??c;var it=[{max:0,color:"none",label:"0"},{max:3,color:"low",label:">0\u20133"},{max:6,color:"moderate",label:">3\u20136"},{max:10,color:"high",label:">6\u201310"}];function _(o){return new Date(o.getTime()-o.getTimezoneOffset()*6e4).toISOString().slice(0,10)}function st(o,a,e,t,s,n,l){let u=_(new Date),d=new Date(o+"-01T12:00:00"),h=q=>_(new Date(d.getFullYear(),d.getMonth()+q,1,12)).slice(0,7),m=new Intl.DateTimeFormat(f(s),{dateStyle:"full"}),g=new Intl.DateTimeFormat(f(s),{month:"long",year:"numeric"}),p=new Intl.DateTimeFormat(f(s),{weekday:"short"}),b=(d.getDay()+6)%7,S=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return r`
    <div class="calendar-controls">
      <button @click=${()=>n(h(-1))} aria-label=${i("Previous month",s)}>‹</button>
      <strong aria-live="polite">${g.format(d)}</strong>
      <button @click=${()=>n(h(1))} aria-label=${i("Next month",s)}
        ?disabled=${o>=u.slice(0,7)}>›</button>
    </div>
    <div class="calendar-days">
      ${Array.from({length:7},(q,z)=>r`<span aria-hidden="true">${p.format(new Date(2026,0,5+z))}</span>`)}
      ${Array.from({length:b+S},(q,z)=>{if(z<b)return r`<span></span>`;let Re=z-b+1,Pe=new Date(d.getFullYear(),d.getMonth(),Re,12),O=_(Pe),ze=e[O],L=ze?.count??0,Q=ze?.max_pain,yt=Q==null?void 0:it.find(({max:$t})=>Q<=$t),J=[m.format(Pe)];return L&&(J.push(i(L===1?"1 attack start":"{count} attack starts",s,{count:L})),J.push(Q==null?i("Pain score unknown",s):i("Highest pain: {pain}/10",s,{pain:Q.toLocaleString(f(s))}))),r`<button aria-label=${J.join(" \xB7 ")} title=${L?J.join(" \xB7 "):""}
          data-pain=${Se(yt?.color)} aria-current=${Se(O===u?"date":void 0)}
          aria-pressed=${a===O} ?disabled=${t||O>u} @click=${()=>l(O)}>${Re}${L?r`<span class="calendar-count" aria-hidden="true">${L}</span>`:""}</button>`})}
    </div>
    <div class="calendar-legend">
      <span>${i("Highest pain per day",s)}</span>
      ${it.map(({color:q,label:z})=>r`<span><i data-pain=${q} aria-hidden="true"></i>${z}</span>`)}
      <span><i aria-hidden="true"></i>${i("Unknown",s)}</span>
    </div>`}var x={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},V=o=>(...a)=>({_$litDirective$:o,values:a}),T=class{constructor(a){}get _$AU(){return this._$AM._$AU}_$AT(a,e,t){this._$Ct=a,this._$AM=e,this._$Ci=t}_$AS(a,e){return this.update(a,e)}update(a,e){return this.render(...e)}};var{I:Pi}=Xe;var at=o=>o.strings===void 0;var zt={},de=(o,a=zt)=>o._$AH=a;var y=V(class extends T{constructor(o){if(super(o),o.type!==x.PROPERTY&&o.type!==x.ATTRIBUTE&&o.type!==x.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!at(o))throw Error("`live` bindings can only contain a single expression")}render(o){return o}update(o,[a]){if(a===k||a===c)return a;let e=o.element,t=o.name;if(o.type===x.PROPERTY){if(a===e[t])return k}else if(o.type===x.BOOLEAN_ATTRIBUTE){if(!!a===e.hasAttribute(t))return k}else if(o.type===x.ATTRIBUTE&&e.getAttribute(t)===a+"")return k;return de(o),a}});var I=V(class extends T{constructor(){super(...arguments),this.key=c}render(o,a){return this.key=o,a}update(o,[a,e]){return a!==this.key&&(de(o),this.key=a),e}});var Lt=192*1024,Ht={medication_events:"Medication intakes",start:"Start (required)",start_time:"Separate start time",start_offset:"Start offset (minutes or +hh:mm)",end:"End",end_time:"Separate end time",end_offset:"End offset (minutes or +hh:mm)",duration:"Duration",pain:"Pain score",category:"Self-reported type",location:"Pain location",symptoms:"Symptoms",prodrome:"Early symptoms",factors:"Suspected factors",impact:"Activity or impact",medication:"Reported medication",relief:"Reported relief",notes:"Note",record_id:"Stable source record ID",timezone:"Time zone per row"},nt={start:"Measurement timestamp (required)",start_time:"Separate time",start_offset:"UTC offset (minutes or +hh:mm)",source:"Source column",quality:"Quality (optional)"},Nt={...nt,metric:"Measurement category",value:"Measurement value",unit:"Unit"},Vt=new Set(["location","symptoms","prodrome","factors","impact","medication","relief"]),P={new:"New",duplicate:"Duplicate",invalid:"Invalid",conflict:"Conflict",removed:"Previously deleted",update:"Update existing record",skip:"Skip",measurement_source_required:"Map a source column or enter a fixed source name.",measurement_columns_required:"Map the value and choose a measurement category and unit.",measurement_wide_columns:"Choose a distinct column and category for each measurement column and enter its unit.",measurement_metadata:"The source, measurement category or unit is missing or too long.",measurement_invalid_value:"The value must be a finite number.",measurement_future:"The measurement timestamp is in the future.",measurement_limit:"Use at most 4,000 measurements per file.",measurement_in_file_conflict:"The file contains conflicting values for the same source, category and time.",measurement_existing_conflict:"Another measurement already exists for this source, category and time.",csv_size:"Choose a CSV of up to 192 KiB.",csv_encoding:"The encoding is incorrect. Choose the encoding of your file.",csv_limits:"The CSV exceeds the limit for rows, columns or field length.",csv_malformed:"The CSV contains an incorrectly quoted field.",csv_open_headers:"The columns do not match Headache Insights v1. Try the Generic CSV preset.",csv_header:"The selected header row was not found.",csv_empty:"There are no data rows.",csv_data_start:"The first data row must follow the header row.",csv_headers_changed:"The columns have changed. Check and map them again.",csv_mapping_start:"Map a column to Start.",csv_mapping_column:"A mapped column is missing.",csv_missing_start:"Begintijd ontbreekt.",csv_incomplete_end:"End date missing.",csv_invalid_duration:"The duration does not match the selected unit or format.",csv_duration_conflict:"The end time and duration disagree.",csv_invalid_offset:"Use offset minutes or an offset such as +02:00.",csv_offset_conflict:"The timestamp offset differs from the offset column.",csv_row_width:"The number of fields differs from the header.",csv_field_length:"A mapped field is too long.",csv_in_file_duplicate:"Identical row in this CSV.",csv_existing_duplicate:"Already recorded.",csv_previously_deleted:"An earlier record was deleted.",csv_possible_match:"The time or source record ID matches another record.",csv_in_file_source:"The same source record ID appears multiple times. Correct or split the file.",csv_preview_changed:"The diary or input has changed. Generate a new preview.",csv_multiple_updates:"Multiple rows update the same record. Choose one update.",invalid_time:"The date or time does not match the selected format.",invalid_interval:"Check the date and order of the times.",ambiguous_local_time:"The local time is ambiguous or does not exist. Use an offset or choose how to resolve it in settings.",invalid_medication_event:"A medication intake is incomplete or invalid.",invalid_pain:"The pain score does not match the selected scale.",invalid_timezone:"Use an IANA time zone such as Europe/Amsterdam."};function ce(o,a,e){if(a==null)return new Date(o*1e3).toLocaleString(f(e));let t=new Date((o+a*60)*1e3).toLocaleString(f(e),{timeZone:"UTC"}),s=Math.abs(a),n=String(Math.floor(s/60)).padStart(2,"0"),l=String(s%60).padStart(2,"0");return`${t} \xB7 UTC${a<0?"-":"+"}${n}:${l}`}var Ae=class extends ${constructor(){super(...arguments);this.language="en";this.zone="UTC";this.busy=!1;this.message="";this.file="";this.fileName="";this.rules={encoding:"utf-8-sig",preset:"migraine_buddy",timezone:"",date_format:"iso",duration_unit:"minutes",decimal:".",dst:"reject",pain_scale:10,missing:[],tag_separator:"",mapping:{}};this.corrections={};this.decisions={};this.dirty=!1;this.page=0;this.batches=[];this.profiles=[];this.selectedProfile=""}static{this.properties={language:{state:!0},request:{attribute:!1},zone:{attribute:!1},busy:{state:!0},message:{state:!0},rules:{state:!0},inspection:{state:!0},preview:{state:!0},batches:{state:!0},profiles:{state:!0},selectedProfile:{state:!0},page:{state:!0},storedObservations:{state:!0},dirty:{state:!0},decisions:{state:!0},fileName:{state:!0}}}static{this.styles=w`
    section, details, article { margin: 1rem 0; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(11rem,1fr)); gap: .6rem; }
    .row { display: flex; flex-wrap: wrap; align-items: end; gap: .6rem; margin: .6rem 0; }
    label { display: grid; gap: .25rem; }
    input, select, button { font: inherit; color: inherit; border: 1px solid var(--divider-color);
      background: var(--card-background-color); border-radius: .5rem; padding: .55rem; min-width: 0; }
    button { min-height: 44px; cursor: pointer; }
    button:disabled { opacity: .6; }
    article { border-top: 1px solid var(--divider-color); padding-top: .55rem; overflow-wrap: anywhere; }
    ol { padding-inline-start: 1.5rem; }
    summary { cursor: pointer; }
  `}connectedCallback(){super.connectedCallback(),this.run(async()=>this.refreshLists())}send(e,t={}){return this.request("import_"+e,t)}async run(e){if(!(this.busy||!this.request)){this.busy=!0,this.message="";try{await e()}catch(t){this.message=P[t.code??""]??i("The import action failed.",this.language)}finally{this.busy=!1}}}fileArgs(){let{timezone:e,...t}=this.rules;return{file:this.file,rules:{...t,timezone:e||this.zone}}}changeRules(e,t=!1){if(this.rules={...this.rules,...e},this.dirty=!0,t){this.inspection=void 0,this.preview=void 0,this.corrections={},this.selectedProfile="";let{signature:s,...n}=this.rules;this.rules={...n,mapping:{},wide_columns:[]}}}chooseFile(e){let t=e.target.files?.[0];this.file="",this.fileName="",this.changeRules({delimiter:void 0,header:void 0,data_start:void 0,...this.inspection?.preset==="headache_insights_v1"?{preset:"migraine_buddy"}:{}},!0),t&&this.run(async()=>{if(!t.size||t.size>Lt){this.message=P.csv_size;return}let s=new Uint8Array(await t.arrayBuffer()),n="";for(let l of s)n+=String.fromCharCode(l);this.file=btoa(n),this.fileName=t.name,await this.inspectFile()})}changeTarget(e){this.changeRules({delimiter:void 0,header:void 0,data_start:void 0,...e},!0),this.file&&this.run(()=>this.inspectFile())}async inspectFile(){let e=await this.send("inspect",this.fileArgs());this.inspection=e,this.changeRules({delimiter:e.delimiter,header:e.header,data_start:e.data_start,signature:e.signature,mapping:e.mapping,date_format:e.date_format,preset:e.preset,...e.preset==="migraine_buddy"?{duration_unit:"hours_minutes",decimal:e.date_format==="dmy_dash_short"?",":"."}:this.rules.preset==="migraine_buddy"?{duration_unit:"minutes",decimal:"."}:{}})}async refreshLists(){[this.batches,this.profiles]=await Promise.all([this.send("batches"),this.send("mapping_list")])}async loadProfile(e){let t=await this.send("mapping_read",{name:e});if(t.signature!==this.inspection?.signature||(t.rules.target??"episodes")!==(this.rules.target??"episodes")||this.rules.target==="observations"&&(t.rules.layout??"long")!==(this.rules.layout??"long")){this.message=P.csv_headers_changed;return}let{delimiter:s,header:n,data_start:l}=this.inspection;this.rules={...t.rules,delimiter:s,header:n,data_start:l},this.selectedProfile=e,this.dirty=!0,this.preview=void 0,this.corrections={}}saveProfile(){let e=window.prompt(i("Import profile name",this.language),this.selectedProfile)?.trim();!e||e.length>60||this.profiles.some(t=>t.name===e)&&!window.confirm(i("Overwrite this import profile?",this.language))||this.run(async()=>{await this.send("mapping_save",{...this.fileArgs(),name:e}),this.selectedProfile=e,await this.refreshLists(),this.message=i("Import profile saved.",this.language)})}async makePreview(){this.preview=await this.send("preview",{...this.fileArgs(),corrections:this.corrections}),this.dirty=!1,this.decisions={},this.page=0}selectedCount(e){return e.rows.filter(t=>(this.decisions[t.key??t.row]??(t.status==="new"?"new":"skip"))!=="skip").length}async commit(){if(!this.preview||this.dirty)return;let e=this.selectedCount(this.preview);if(!e||!window.confirm(i("Process {count} selected {kind}? All other rows will be skipped.",this.language,{count:e,kind:i(this.rules.target==="observations"?"measurements":"rows",this.language)})))return;let t=await this.send("commit",{...this.fileArgs(),corrections:this.corrections,decisions:this.decisions,token:this.preview.token,confirmed:!0});this.preview=void 0,this.corrections={},t.target==="observations"?await this.refreshObservations():this.dispatchEvent(new Event("diary-changed")),await this.refreshLists(),this.message=i("{created} added, {updated} updated, {skipped} skipped.",this.language,{created:t.created,updated:t.updated,skipped:t.skipped})}async refreshObservations(){this.storedObservations=await this.send("observations")}async rollback(e){let t=e.batch_id;if(!window.confirm(i("Undo the changes from this batch?",this.language)))return;let s=await this.send("rollback",{batch_id:t,confirmed:!0});if(s.conflicts.length){this.message=i("{count} measurements or records were changed or deleted later. The batch was not rolled back.",this.language,{count:s.conflicts.length});return}this.dirty=!0,e.target==="observations"?await this.refreshObservations():this.dispatchEvent(new Event("diary-changed")),await this.refreshLists(),this.message=s.undone===1?i("Undid 1 change.",this.language):i("Undid {count} changes.",this.language,{count:s.undone})}select(e,t,s,n){return r`<label>${i(e,this.language)}<select @change=${l=>n(l.target.value)}>
      ${t.map(([l,u])=>r`<option value=${l} .selected=${y(l===s)}>${u}</option>`)}
    </select></label>`}input(e,t,s,n="text"){return r`<label>${i(e,this.language)}<input type=${n} .value=${y(String(t))}
      @change=${l=>s(l.target.value)}></label>`}parsing(){let e=this.rules;return r`
      <div class="grid">
        ${this.select(i("Import type",this.language),[["episodes",i("Headache attacks",this.language)],["observations",i("Historical sensor measurements",this.language)]],e.target??"episodes",t=>this.changeTarget({target:t,preset:t==="episodes"?"migraine_buddy":"generic"}))}
        ${e.target==="observations"?this.select(i("Layout",this.language),[["long",i("Long form (one measurement per row)",this.language)],["wide",i("Wide form (multiple measurement columns)",this.language)]],e.layout??"long",t=>this.changeTarget({layout:t})):this.select("Preset",[["generic",i("Generic CSV",this.language)],["migraine_buddy","Migraine Buddy (NL/EN)"],["headache_insights_v1","Headache Insights v1"]],e.preset,t=>this.changeRules({preset:t,header:void 0,data_start:void 0,delimiter:void 0,duration_unit:t==="migraine_buddy"?"hours_minutes":"minutes",decimal:"."},!0))}
        ${this.select(i("Text encoding",this.language),[["utf-8-sig","UTF-8"],["cp1252","Windows-1252"],["iso-8859-1","ISO-8859-1"]],e.encoding,t=>this.changeRules({encoding:t},!0))}
        ${this.select(i("Delimiter",this.language),[["",i("Automatic",this.language)],[",",i("Comma",this.language)],[";",i("Semicolon",this.language)],["	","Tab"]],e.delimiter??"",t=>this.changeRules({delimiter:t||void 0,header:void 0,data_start:void 0},!0))}
        ${this.input(i("Header row",this.language),e.header??"",t=>this.changeRules({header:t?Number(t):void 0,data_start:void 0},!0),"number")}
        ${this.input(i("First data row",this.language),e.data_start??"",t=>this.changeRules({data_start:t?Number(t):void 0},!0),"number")}
      </div>
      <button ?disabled=${!this.file} @click=${()=>this.run(()=>this.inspectFile())}>${i("Read CSV",this.language)}</button>`}mappingEditor(e){let t=this.rules,s=t.target==="observations",n=s&&t.layout==="wide",l=s?n?nt:Nt:Object.fromEntries(Object.entries(Ht).filter(([d])=>d!=="medication_events"||e.preset==="headache_insights_v1")),u=e.headers.map((d,h)=>[String(h),`${h+1}. ${d||i("(empty header)",this.language)}`]);return r`<section>
      <h4>${i("Map columns",this.language)}</h4>
      <details><summary>${i("Sample from the file",this.language)}</summary>
        ${e.sample.map(d=>r`<p>${i("Row",this.language)} ${d.row} · ${d.cells.join(" | ")}</p>`)}
      </details>
      <div class="row">
        ${this.select(i("Saved profile",this.language),[["",i("Choose a matching profile",this.language)],...this.profiles.filter(d=>d.signature===e.signature&&d.target===(t.target??"episodes")&&(!s||d.layout===(t.layout??"long"))).map(({name:d})=>[d,d])],this.selectedProfile,d=>{d?this.run(()=>this.loadProfile(d)):this.selectedProfile=""})}
        <button @click=${this.saveProfile}>${i("Save / duplicate profile",this.language)}</button>
      </div>
      <div class="grid">
        ${Object.entries(l).map(([d,h])=>{let m=t.mapping[d];return Vt.has(d)?r`<label>${i(h,this.language)}<select multiple size="3"
            @change=${g=>{let p={...t.mapping},b=Array.from(g.target.selectedOptions,S=>Number(S.value));b.length?p[d]=b:delete p[d],this.changeRules({mapping:p})}}>
            ${u.map(([g,p])=>r`<option value=${g}
              .selected=${y((Array.isArray(m)?m:[m]).includes(Number(g)))}>${p}</option>`)}
          </select></label>`:this.select(h,[["",i("Skip",this.language)],...u],String(m??""),g=>{let p={...t.mapping};g?p[d]=Number(g):delete p[d],this.changeRules({mapping:p})})})}
      </div>
      ${s?this.sensorMapping(n,u):c}
      <details><summary>${i("Dates, numbers and labels",this.language)}</summary><div class="grid">
        ${this.select(i("Date format",this.language),[["iso","ISO 8601"],["dmy_dash_short",i("d-m-yy hh:mm",this.language)],["dmy_slash",i("d/m/yyyy hh:mm",this.language)],["dmy_dash",i("d-m-yyyy hh:mm",this.language)],["mdy_slash",i("m/d/yyyy hh:mm",this.language)],["mdy_slash_short",i("m/d/yy hh:mm",this.language)],["mdy_ampm",i("m/d/yyyy h:mm AM/PM",this.language)]],t.date_format,d=>this.changeRules({date_format:d}))}
        ${s?c:this.select(i("Duration unit",this.language),[["minutes",i("Minutes",this.language)],["hours",i("Hours",this.language)],["hh:mm",i("hh:mm",this.language)],["hours_minutes","3h 33m"]],t.duration_unit,d=>this.changeRules({duration_unit:d}))}
        ${this.select(i("Decimal separator",this.language),[[".",i("Dot",this.language)],[",",i("Comma",this.language)]],t.decimal,d=>this.changeRules({decimal:d}))}
        ${this.input(i("Time zone",this.language),t.timezone||this.zone,d=>this.changeRules({timezone:d}))}
        ${this.select(i("Ambiguous local time",this.language),[["reject",i("Ask for correction",this.language)],["earlier",i("First occurrence",this.language)],["later",i("Second occurrence",this.language)]],t.dst,d=>this.changeRules({dst:d}))}
        ${s?c:this.input(i("Maximum pain score in source (1\u2013100)",this.language),t.pain_scale,d=>this.changeRules({pain_scale:Number(d)}),"number")}
        ${s?c:this.input(i("Label separator",this.language),t.tag_separator,d=>this.changeRules({tag_separator:d}))}
        ${this.input(i("Unknown values (semicolon-separated)",this.language),t.missing.join(";"),d=>this.changeRules({missing:d.split(";").map(h=>h.trim()).filter(Boolean)}))}
        ${s?c:this.input(i("Type aliases (old=new; old=new)",this.language),Object.entries(t.category_aliases??{}).map(([d,h])=>`${d}=${h}`).join("; "),d=>this.changeRules({category_aliases:Object.fromEntries(d.split(";").map(h=>h.split("=",2).map(m=>m.trim())).filter(([h,m])=>h&&m))}))}
        ${s?c:this.input(i("Source name for stable record IDs",this.language),t.source??"",d=>this.changeRules({source:d.trim()||void 0}))}
      </div></details>
      <button @click=${()=>this.run(()=>this.makePreview())}>${i("Preview import",this.language)}</button>
    </section>`}sensorMapping(e,t){let s=this.rules.observation_defaults??{},n=this.rules.wide_columns??[],l=(d,h)=>this.input(d,s[h]??"",m=>this.changeRules({observation_defaults:{...s,[h]:m.trim()}})),u=(d,h)=>this.changeRules({wide_columns:n.map((m,g)=>g===d?{...m,...h}:m)});return r`<section>
      <div class="grid">
        ${l(i("Fixed source name",this.language),"source")}
        ${e?c:r`${l(i("Fixed measurement category",this.language),"metric")}${l(i("Fixed unit",this.language),"unit")}`}
      </div>
      ${e?r`<h4>${i("Measurement columns",this.language)}</h4>
        ${n.map((d,h)=>r`<div class="grid">
          ${this.select(`${i("Measurement column",this.language)} ${h+1}`,[["",i("Choose column",this.language)],...t],d.column<0?"":String(d.column),m=>u(h,{column:m?Number(m):-1}))}
          ${this.input(`${i("Measurement category",this.language)} ${h+1}`,d.metric,m=>u(h,{metric:m}))}
          ${this.input(`${i("Unit",this.language)} ${h+1}`,d.unit,m=>u(h,{unit:m}))}
          <button @click=${()=>this.changeRules({wide_columns:n.filter((m,g)=>g!==h)})}>
            ${i("Measurement column",this.language)} ${h+1} ${i("Remove",this.language)}</button>
        </div>`)}
        <button ?disabled=${n.length>=8} @click=${()=>this.changeRules({wide_columns:[...n,{column:-1,metric:"",unit:""}]})}>${i("Add measurement column",this.language)}</button>`:c}
    </section>`}observationText(e){return r`${ce(e.measured_at,e.offset_minutes,this.language)} · ${e.source} · ${e.metric}
      · ${e.value==null?i("Unknown value",this.language):e.value.toLocaleString(f(this.language))} ${e.unit}
      ${e.quality?r` ${i("\xB7 quality:",this.language)} ${e.quality}`:c}`}previewRow(e){let t=this.inspection;return r`<article>
      <strong>${i("Row",this.language)} ${e.row}${e.column===void 0?"":` \xB7 ${i("column",this.language)} ${e.column+1}`} · ${i(P[e.status],this.language)}</strong>
      ${e.observation?r`<p>${this.observationText(e.observation)}</p>`:c}
      ${e.previous_observation?r`<p>${i("Existing measurement \xB7",this.language)} ${this.observationText(e.previous_observation)}</p>`:c}
      ${e.reason?r`<p>${i(P[e.reason]??e.reason,this.language)}</p>`:c}
      ${e.record?r`<p>${ce(e.record.start,e.record.offset_minutes,this.language)}
        · ${e.record.end==null?i("Unknown duration",this.language):ce(e.record.end,e.record.end_offset_minutes,this.language)}
        ${i("\xB7 Pain score",this.language)} ${e.record.pain??"onbekend"} · ${e.record.category||i("Unknown type",this.language)}</p>`:c}
      ${e.target?r`<p>${i("Possible match \xB7",this.language)} ${ce(e.target.start,e.target.offset_minutes,this.language)}
        ${i("\xB7 Pain score",this.language)} ${e.target.pain??"onbekend"} · ${e.target.category||i("Unknown type",this.language)}</p>`:c}
      ${e.status==="new"||e.choices?this.select(i("Action",this.language),(e.choices??["new","skip"]).map(s=>[s,s==="new"?i("Add as new",this.language):s==="update"&&e.observation?i("Update existing measurement",this.language):i(P[s],this.language)]),this.decisions[e.key??e.row]??(e.status==="new"?"new":"skip"),s=>{this.decisions={...this.decisions,[e.key??e.row]:s}}):c}
      <details><summary>${i("View or correct source values",this.language)}</summary>
        ${Object.entries(e.original).map(([s,n])=>this.input(`${Number(s)+1}. ${t.headers[Number(s)]}`,this.corrections[e.row]?.[s]??n,l=>{let u=this.corrections[e.row]??{};this.corrections={...this.corrections,[e.row]:{...u,[s]:l}},this.dirty=!0}))}
      </details>
    </article>`}render(){let e=this.preview,t=e?this.selectedCount(e):0;return r`<section>
      <h3>${i("CSV import",this.language)}</h3>
      <p>${i("Up to 192 KiB, 1,000 data rows and 64 columns. Row numbers count CSV records, including quoted line breaks.",this.language)}</p>
      ${this.message?r`<p role="status">${i(this.message,this.language)}</p>`:c}
      ${this.busy?r`<p role="status">${i("Working\u2026",this.language)}</p>`:c}
      <fieldset ?disabled=${this.busy}>
        <legend>${i("File and settings",this.language)}</legend>
        <label>${i("CSV file",this.language)} <input type="file" accept=".csv,.tsv,text/csv,text/tab-separated-values"
          @change=${this.chooseFile}></label>
        ${this.fileName?r`<p>${this.fileName}</p>`:c}
        ${this.parsing()}
        ${this.inspection?this.mappingEditor(this.inspection):c}
        ${e&&this.inspection?r`<section><h4>${i("Preview",this.language)}</h4>
          <p>${Object.entries(e.counts).map(([s,n])=>`${i(P[s],this.language)} ${n}`).join(" \xB7 ")}</p>
          ${this.dirty?r`<p>${i("Generate a new preview after making changes.",this.language)}</p>`:c}
          ${!this.dirty&&!t?r`<p>${i("No rows selected for processing.",this.language)}</p>`:c}
          ${e.rows.slice(this.page*20,(this.page+1)*20).map(s=>this.previewRow(s))}
          <div class="row">
            <button ?disabled=${!this.page} @click=${()=>this.page--}>${i("Previous rows",this.language)}</button>
            <span>${i("Page",this.language)} ${this.page+1} ${i("of",this.language)} ${Math.ceil(e.rows.length/20)}</span>
            <button ?disabled=${(this.page+1)*20>=e.rows.length} @click=${()=>this.page++}>${i("Next rows",this.language)}</button>
            <button ?disabled=${this.dirty||!t} @click=${()=>this.run(()=>this.commit())}>${i("Process selected rows",this.language)}</button>
          </div>
        </section>`:c}
        <details><summary>${i("Manage import profiles",this.language)}</summary>
          ${this.profiles.map(({name:s})=>r`<p>${s} <button @click=${()=>{window.confirm(i("Delete this import profile?",this.language))&&this.run(async()=>{await this.send("mapping_delete",{name:s}),s===this.selectedProfile&&(this.selectedProfile=""),await this.refreshLists()})}}>${i("Delete",this.language)}</button></p>`)}
        </details>
        <details><summary>${i("Stored CSV measurements",this.language)}</summary>
          <button @click=${()=>this.run(()=>this.refreshObservations())}>${i("Load CSV measurements",this.language)}</button>
          ${this.storedObservations?r`
            ${this.storedObservations.groups.length?r`<ul>
              ${this.storedObservations.groups.map(s=>r`<li>${s.source} · ${s.metric} · ${s.unit}
                · ${s.known} ${i("of",this.language)} ${s.count} ${i("known values \xB7",this.language)} ${new Date(s.first*1e3).toLocaleString(f(this.language))} ${i("to",this.language)} ${new Date(s.last*1e3).toLocaleString(f(this.language))}</li>`)}
            </ul><details><summary>${i("Latest",this.language)} ${this.storedObservations.rows.length} ${i("CSV measurements",this.language)}</summary>
              <ul>${this.storedObservations.rows.map(s=>r`<li>${this.observationText(s)}</li>`)}</ul>
            </details>`:r`<p>${i("No CSV measurements have been stored.",this.language)}</p>`}
          `:c}
        </details>
        <details><summary>${i("Previous batches",this.language)}</summary>
          ${this.batches.map(s=>r`<p>${new Date(s.created_at*1e3).toLocaleString(f(this.language))}
            · ${s.target==="observations"?i("Sensor measurements",this.language):i("Headache attacks",this.language)} · ${s.created} ${i("added \xB7",this.language)} ${s.updated} ${i("updated",this.language)}
            <button @click=${()=>this.run(()=>this.rollback(s))}>${i("Undo import",this.language)}</button></p>`)}
        </details>
      </fieldset>
    </section>`}};customElements.define("headache-csv-import",Ae);function rt(o){let a=new Date;return a.setDate(a.getDate()+o),new Date(a.getTime()-a.getTimezoneOffset()*6e4).toISOString().slice(0,10)}var Ce=(o,a)=>new Date(o*1e3).toLocaleString(f(a)),It=()=>({entity_id:"",attribute:"",category:"",unit:"",stale_minutes:180,enabled:!0,collect:!1}),Ut={pressure:"Air pressure",temperature:"Outdoor temperature",humidity:"Relative humidity",wind_speed:"Wind speed"},ot={ok:"Available",missing:"No current value",unavailable:"Unavailable",unknown:"Unknown value",non_numeric:"Non-numeric value",stale:"Stale",unit_mismatch:"Unit changed or does not match",forbidden:"Read access missing",disabled:"Disabled"},qt={source_forbidden:"You do not have read access to this entity.",source_non_numeric:"Choose a numeric sensor value or attribute.",source_unit_mismatch:"The specified unit does not match the reported unit.",source_duplicate:"This entity and field are already linked to the same category.",source_missing:"This entity is no longer in Home Assistant. Choose an available entity.",source_limit:"You can link up to 32 sources.",history_disabled:"Enable the source to fetch Recorder history.",history_recorder_unavailable:"Recorder is disabled, starting or temporarily unavailable.",history_period:"Choose a valid period of up to 31 days.",history_source_changed:"The source has changed. Open the history again.",history_busy:"A Recorder import is already running for your account.",history_too_many_rows:"This period contains too many Recorder rows. Choose a shorter period.",not_found:"This source no longer exists. Refresh the list."},xe=class extends ${constructor(){super(...arguments);this.language="en";this.configs=[];this.entities=[];this.more=!1;this.busy=!1;this.error="";this.message="";this.revision=0}static{this.properties={language:{state:!0},request:{attribute:!1},states:{attribute:!1,noAccessor:!0},configs:{state:!0},draft:{state:!0},busy:{state:!0},error:{state:!0},message:{state:!0},entities:{state:!0},more:{state:!0},current:{state:!0},historySource:{state:!0},history:{state:!0}}}static{this.styles=w`
    h3, h4 { margin: 0; }
    p { margin: .45rem 0; }
    fieldset { border: 0; margin: 0; padding: 0; min-inline-size: 0; }
    .stack { display: grid; gap: .85rem; }
    .source-list { list-style: none; margin: 0; padding: 0; }
    .source-list li { display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: .55rem 1rem; padding: .65rem 0; border-top: 1px solid var(--divider-color); }
    .source-list li > div { min-width: 0; overflow-wrap: anywhere; }
    .source-list p { margin: .2rem 0 0; }
    dialog { box-sizing: border-box; width: min(36rem, calc(100vw - 2rem)); max-height: 85dvh;
      overflow: auto; padding: clamp(.85rem, 3vw, 1.4rem); border: 1px solid var(--divider-color);
      border-radius: 1rem; background: var(--card-background-color, Canvas);
      color: var(--primary-text-color, CanvasText); box-shadow: 0 1rem 3rem #0005; }
    dialog::backdrop { background: #0007; }
    .heading { display: flex; align-items: center; justify-content: space-between; gap: .75rem; flex-wrap: wrap; }
    .primary { background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .results { list-style: none; padding: 0; margin: 0; display: grid; gap: .35rem; }
    .results button { width: 100%; text-align: start; }
    details > summary { cursor: pointer; padding-block: .4rem; }
    details > .grid, details > .row { margin-top: .6rem; }
    .history-list { max-height: 16rem; overflow: auto; }
    .row { display: flex; flex-wrap: wrap; align-items: end; gap: .5rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: .65rem; }
    label { display: grid; gap: .25rem; }
    .check { display: flex; align-items: center; gap: .5rem; }
    input, select, button { font: inherit; color: inherit; min-width: 0; padding: .55rem;
      border-radius: .5rem; border: 1px solid var(--divider-color); background: var(--card-background-color); }
    button { min-height: 44px; cursor: pointer; }
    button:disabled { opacity: .6; cursor: default; }
    ul { padding-inline-start: 1.25rem; }
    .muted { color: var(--secondary-text-color); }
  `}set states(e){let t=this.previousStates;this.previousStates=e,!(!t||!e||t===e||!this.isConnected)&&this.configs.some(({enabled:s,entity_id:n})=>s&&t[n]!==e[n])&&this.scheduleRefresh()}connectedCallback(){super.connectedCallback(),this.run(()=>this.reload())}updated(){let e=this.renderRoot.querySelector("dialog");!e||!this.isConnected||((this.draft||this.configs.some(({id:t})=>t===this.historySource))&&!e.open?e.showModal():!this.draft&&!this.configs.some(({id:t})=>t===this.historySource)&&e.open&&e.close())}dismissDialog(){this.draft=void 0,this.current=void 0,this.closeHistory()}disconnectedCallback(){clearTimeout(this.refreshTimer),clearTimeout(this.staleTimer),super.disconnectedCallback()}send(e,t={}){return this.request("sources_"+e,t)}async run(e){if(!(this.busy||!this.request||!this.isConnected)){this.busy=!0,this.error="",this.message="";try{await e()}catch(t){this.error=qt[t.code??""]??i("The source action failed.",this.language)}finally{this.busy=!1}}}scheduleRefresh(){this.refreshTimer||(this.refreshTimer=setTimeout(()=>{this.refreshTimer=void 0,this.isConnected&&(this.busy?this.scheduleRefresh():this.reload().catch(()=>{}))},350))}async reload(){let e=++this.revision,t=await this.send("list");if(e!==this.revision||!this.isConnected)return;this.configs=t,clearTimeout(this.staleTimer);let s=t.flatMap(({reading:n})=>n.status==="ok"&&n.fresh_for!=null?[n.fresh_for*1e3]:[]);s.length&&this.isConnected&&(this.staleTimer=setTimeout(()=>this.scheduleRefresh(),Math.min(...s)+100))}edit(e){this.closeHistory(),this.draft=e?{source_id:e.id,entity_id:e.entity_id,attribute:e.attribute,category:e.category,unit:e.unit,stale_minutes:e.stale_minutes,enabled:!!e.enabled,collect:!!e.collect}:It(),this.entities=[],this.more=!1,this.current=void 0,e?.reading.status!=="forbidden"&&e&&this.run(()=>this.loadPreview())}patch(e,t=!1){this.draft={...this.draft,...e},t&&(this.current=void 0)}search(e){e.preventDefault();let t=String(new FormData(e.currentTarget).get("query")??"");this.run(()=>this.searchEntities(t))}async searchEntities(e,t=!1){let s=await this.send("search",{query:e});this.entities=t?s.entities.filter(({id:n})=>n.startsWith("weather.")):s.entities,this.more=s.more,this.entities.length||(this.message=i(t?"No weather entity found. Search for a numeric weather sensor instead.":"No readable entities found.",this.language))}addWeather(){this.edit(),this.run(()=>this.searchEntities("weather.",!0))}async loadPreview(){let{entity_id:e,attribute:t,unit:s,stale_minutes:n}=this.draft;e&&(this.current=await this.send("preview",{entity_id:e,attribute:t,unit:s,stale_minutes:n}))}async selectEntity(e){this.patch({entity_id:e,attribute:"",unit:""},!0),this.entities=[],this.more=!1,await this.loadPreview()}save(e){e.preventDefault();let t=this.draft;this.run(async()=>{await this.send("save",t),this.draft=void 0,this.current=void 0,await this.reload(),this.message=i("Source link saved.",this.language)})}removeSource(e){window.confirm(i("Delete this source link and its locally stored measurements?",this.language))&&this.run(async()=>{await this.send("delete",{source_id:e.id}),this.draft?.source_id===e.id&&(this.draft=void 0),this.historySource===e.id&&(this.historySource=void 0,this.history=void 0),await this.reload(),this.message=i("Source link deleted.",this.language)})}closeHistory(){this.historySource=void 0,this.history=void 0}async openHistory(e){this.draft=void 0,this.current=void 0,this.historySource=e.id,this.history=void 0,this.history=await this.send("history",{source_id:e.id})}backfill(e,t){e.preventDefault();let s=new FormData(e.currentTarget),n=new Date(`${s.get("start")}T00:00`).getTime()/1e3,l=new Date(`${s.get("end")}T00:00`).getTime()/1e3;window.confirm(i("Store available Recorder history for this source locally?",this.language))&&this.run(async()=>{let u=await this.send("backfill",{source_id:t.id,start:n,end:l,confirmed:!0});await this.openHistory(t),this.message=i("{saved} hourly values added or updated. Recorder supplied valid values for {available} of {total} hourly slots. {skipped} unusable rows were skipped.",this.language,{saved:u.saved,available:u.available_buckets,total:u.requested_buckets,skipped:u.skipped})})}clearHistory(e){window.confirm(i("Delete all locally stored measurements for this source?",this.language))&&this.run(async()=>{await this.send("history_clear",{source_id:e.id,confirmed:!0}),this.history=void 0,e.reading.status!=="forbidden"&&await this.openHistory(e),this.message=i("Locally stored measurements were deleted.",this.language)})}historyPanel(e){let t=this.history;return r`<section class="stack">
      <header class="heading">
        <h4>${i("Stored measurements \xB7",this.language)} ${e.category}</h4>
        <button @click=${this.dismissDialog}>${i("Close history",this.language)}</button>
      </header>
      <p class="muted">${i("The last valid Home Assistant value per UTC hour. Unknown hours remain empty.",this.language)}</p>
      ${t?.groups.length?r`<ul>
        ${t.groups.map(s=>r`<li>${s.category} · ${s.entity_id}${s.attribute?` \xB7 ${s.attribute}`:""}
          · ${s.unit||i("unknown unit",this.language)} · ${s.buckets} ${i("hourly values \xB7",this.language)} ${Ce(s.first,this.language)} ${i("to",this.language)} ${Ce(s.last,this.language)}</li>`)}
      </ul>
      <details><summary>${i("Latest",this.language)} ${t.rows.length} ${i("hourly values",this.language)}</summary><ul class="history-list">
        ${t.rows.map(s=>r`<li>${Ce(s.reported_at,this.language)} · ${s.category} · ${s.value.toLocaleString(f(this.language))}
          ${s.unit} · ${s.provenance==="live"?i("Live via Home Assistant",this.language):i("From Recorder",this.language)}</li>`)}
      </ul></details>`:t?r`<p>${i("No readable measurements are stored for this source.",this.language)}</p>`:c}
      ${e.enabled&&e.reading.status!=="forbidden"?r`
        <details><summary>${i("Fetch Recorder history",this.language)}</summary>
        <form class="row" @submit=${s=>this.backfill(s,e)}>
          <label>${i("Recorder from",this.language)} <input name="start" type="date" required .value=${rt(-7)}></label>
          <label>${i("Recorder until (exclusive)",this.language)} <input name="end" type="date" required .value=${rt(1)}></label>
          <button class="primary">${i("Fetch Recorder history",this.language)}</button>
        </form></details>`:c}
      <div class="row">
        <button @click=${()=>this.run(()=>this.openHistory(e))}>${i("Refresh history",this.language)}</button>
        <details><summary>${i("Manage history",this.language)}</summary>
          <button @click=${()=>this.clearHistory(e)}>${i("Erase stored measurements",this.language)}</button>
        </details>
      </div>
    </section>`}reading(e){return r`<p>
      ${i(ot[e.status]??e.status,this.language)}
      ${e.value!=null?r` · ${e.value.toLocaleString(f(this.language))} ${e.unit??i("\xB7 unknown unit",this.language)}`:c}
      ${e.expected_unit?r` ${i("\xB7 Home Assistant reports",this.language)} ${e.unit}${i(", configured as",this.language)} ${e.expected_unit}`:c}
      ${e.reported_at?r` ${i("\xB7 Reported by Home Assistant at",this.language)} ${new Date(e.reported_at).toLocaleString(f(this.language))}`:c}
    </p>`}editor(e){let t=new Set(this.current?.attributes??[]);e.attribute&&t.add(e.attribute);let s=Object.entries(Ut).filter(([n])=>t.has(n));return r`
      <section class="stack">
        <header class="heading">
          <h4>${e.source_id?i("Edit source",this.language):i("Link source",this.language)}</h4>
          <button @click=${this.dismissDialog}>${i("Cancel",this.language)}</button>
        </header>
        ${e.source_id?c:r`<form class="row" @submit=${this.search}>
          <label>${i("Search by name or entity ID",this.language)} <input name="query" maxlength="160"></label>
          <button>${i("Search entities",this.language)}</button>
        </form>`}
        ${this.entities.length?r`<ul class="results">
          ${this.entities.map(({id:n,name:l})=>r`<li><button @click=${()=>this.run(()=>this.selectEntity(n))}>
            ${l} <span class="muted">(${n})</span></button></li>`)}
        </ul>`:c}
        ${this.more?r`<p>${i("Refine your search to see more results.",this.language)}</p>`:c}
        ${!e.source_id&&e.entity_id.startsWith("weather.")?r`
          ${s.length?r`<p>${i("Choose a weather measurement",this.language)}</p>
            <div class="row">${s.map(([n,l])=>r`
              <button type="button" aria-pressed=${e.attribute===n} @click=${()=>{this.patch({attribute:n,category:i(l,this.language),unit:""}),this.run(()=>this.loadPreview())}}>${i(l,this.language)}</button>`)}</div>`:this.current?r`<p>${i("This weather entity may expose other numeric attributes. You can also use a separate weather sensor.",this.language)}</p>`:c}
        `:c}
        <form class="stack" @submit=${this.save}>
          <div class="grid">
            <label>${i("Entity ID",this.language)} <input required maxlength="160" placeholder="${i("sensor.example",this.language)}"
              .value=${y(e.entity_id)} @change=${n=>{let l=n.target.value.trim();l!==e.entity_id&&this.patch({entity_id:l,attribute:"",unit:""},!0)}}></label>
            <label>${i("Value or attribute",this.language)}
              <select @change=${n=>{this.patch({attribute:n.target.value,unit:""}),this.run(()=>this.loadPreview())}}>
                <option value="" .selected=${y(!e.attribute)}>${i("Entity value",this.language)}</option>
                ${Array.from(t,n=>r`<option value=${n}
                  .selected=${y(n===e.attribute)}>${n}</option>`)}
              </select>
            </label>
            <label>${i("Custom measurement category",this.language)} <input required maxlength="80" placeholder="${i("For example, sleep duration",this.language)}"
              .value=${y(e.category)} @input=${n=>this.patch({category:n.target.value})}></label>
          </div>
          <label class="check"><input type="checkbox" .checked=${y(e.collect)}
            @change=${n=>this.patch({collect:n.target.checked})}>${i("Store new measurements locally",this.language)}</label>
          <details><summary>${i("Advanced settings",this.language)}</summary><div class="grid">
            <label>${i("Unit (optional)",this.language)} <input maxlength="48" placeholder="${i("Use the Home Assistant unit",this.language)}"
              .value=${y(e.unit)} @input=${n=>this.patch({unit:n.target.value})}></label>
            <label>${i("Stale after (minutes)",this.language)} <input type="number" min="1" max="10080" required
              .value=${y(String(e.stale_minutes))}
              @input=${n=>this.patch({stale_minutes:Number(n.target.value)})}></label>
            <label class="check"><input type="checkbox" .checked=${y(e.enabled)}
              @change=${n=>this.patch({enabled:n.target.checked})}>${i("Enabled",this.language)}</label>
          </div></details>
          ${this.current?this.reading(this.current.reading):c}
          <div class="row">
            <button class="primary">${i("Save source",this.language)}</button>
            <button type="button" @click=${()=>this.run(()=>this.loadPreview())}>${i("View value",this.language)}</button>
          </div>
        </form>
      </section>`}feedback(){return r`
      ${this.error?r`<p role="alert">${i(this.error,this.language)}</p>`:c}
      ${this.message?r`<p role="status">${this.message}</p>`:c}
      ${this.busy?r`<p role="status">${i("Working\u2026",this.language)}</p>`:c}`}render(){let e=this.configs.find(({id:s})=>s===this.historySource),t=this.draft||e;return r`<section class="stack">
      ${t?c:this.feedback()}
      <fieldset class="stack" aria-label=${i("My Home Assistant sources",this.language)} ?disabled=${this.busy}>
        <div class="row">
          <button class="primary" @click=${()=>this.edit()}>${i("Add source",this.language)}</button>
          <button @click=${this.addWeather}>${i("Link weather data",this.language)}</button>
          <button @click=${()=>this.run(()=>this.reload())}>${i("Refresh sources",this.language)}</button>
        </div>
        ${this.configs.length?r`<ul class="source-list">
          ${this.configs.map(s=>r`<li>
            <div>
              <strong>${s.category}</strong>
              ${s.reading.value!=null?r` · ${s.reading.value.toLocaleString(f(this.language))} ${s.reading.unit}`:r` · ${i(ot[s.reading.status]??s.reading.status,this.language)}`}
              <p class="muted">${s.entity_id}${s.attribute?` \xB7 ${s.attribute}`:""}</p>
            </div>
            <div class="row">
              <button @click=${()=>this.edit(s)}>${i("Edit source",this.language)}</button>
              <button @click=${()=>this.run(()=>this.openHistory(s))}>${i("View history",this.language)}</button>
              <details><summary>${i("More actions",this.language)}</summary>
                <button @click=${()=>this.removeSource(s)}>${i("Delete source",this.language)}</button>
              </details>
            </div>
          </li>`)}
        </ul>`:r`<p>${i("You have no linked sources yet.",this.language)}</p>`}
        <details><summary>${i("How to use weather data",this.language)}</summary>
          <p class="muted">${i("For weather analysis, link a weather measurement or a numeric weather sensor. Enable local storage for new readings, or fetch available Recorder history under View history. Then open Analysis and View associations.",this.language)}</p>
        </details>
      </fieldset>
      <dialog aria-label=${i(e?"View history":this.draft?.source_id?"Edit source":"Link source",this.language)}
        @cancel=${s=>{s.preventDefault(),this.busy||this.dismissDialog()}}>
        ${t?r`${this.feedback()}
          <fieldset ?disabled=${this.busy}>
            ${this.draft?this.editor(this.draft):e?this.historyPanel(e):c}
          </fieldset>`:c}
      </dialog>
    </section>`}};customElements.define("headache-insights-sources",xe);var lt="important",Ot=" !"+lt,Z=V(class extends T{constructor(o){if(super(o),o.type!==x.ATTRIBUTE||o.name!=="style"||o.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(o){return Object.keys(o).reduce((a,e)=>{let t=o[e];return t==null?a:a+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${t};`},"")}update(o,[a]){let{style:e}=o.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(a)),this.render(a);for(let t of this.ft)a[t]==null&&(this.ft.delete(t),t.includes("-")?e.removeProperty(t):e[t]=null);for(let t in a){let s=a[t];if(s!=null){this.ft.add(t);let n=typeof s=="string"&&s.endsWith(Ot);t.includes("-")||n?e.setProperty(t,n?s.slice(0,-11):s,n?lt:""):e[t]=s}}return k}});var dt=o=>`${String(Math.floor(o/60)).padStart(2,"0")}:${String(o%60).padStart(2,"0")}`,ct=o=>{let[a,e]=o.split(":").map(Number);return a*60+e},ue=["Air pressure","Outdoor temperature"],ut=o=>{let a=new Date;return new Date(Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()+o)).toISOString().slice(0,10)},Te=class extends ${constructor(){super(...arguments);this.language="en";this.zone="UTC";this.sources=[];this.csvSeries=[];this.busy=!1;this.alertMessage="";this.weather=[];this.weatherMode=!0;this.error="";this.start=ut(-364);this.end=ut(1);this.periodMessage=""}static{this.properties={language:{state:!0},request:{attribute:!1},zone:{attribute:!1},sources:{state:!0},csvSeries:{state:!0},alertSettings:{state:!0},alertMessage:{state:!0},busy:{state:!0},result:{state:!0},weather:{state:!0},weatherMode:{state:!0},start:{state:!0},end:{state:!0},periodMessage:{state:!0},error:{state:!0}}}static{this.styles=w`
    form { display: flex; flex-wrap: wrap; align-items: end; gap: .6rem; }
    label { display: grid; gap: .25rem; min-width: 0; }
    input, select, button { font: inherit; color: inherit; min-width: 0; max-width: 100%; padding: .55rem;
      border: 1px solid var(--divider-color); border-radius: .5rem; background: var(--card-background-color); }
    button { min-height: 44px; cursor: pointer; }
    figure { margin: .85rem 0; padding: .8rem; border: 1px solid var(--divider-color); border-radius: .65rem; }
    figcaption { font-weight: 600; }
    .chart-row { display: grid; grid-template-columns: minmax(0, 1fr) max-content; gap: .3rem .6rem; margin-block: .65rem; }
    .chart-track { grid-column: 1 / -1; height: 1rem; position: relative; margin-inline: .35rem;
      border-radius: .5rem; background: var(--divider-color, #8885); }
    .range { position: absolute; top: .3rem; height: .4rem; border-radius: .2rem; background: var(--series-color); }
    .dot { position: absolute; top: .14rem; width: .72rem; height: .72rem; border-radius: 50%;
      transform: translateX(-50%); background: var(--series-color); outline: 1px solid var(--card-background-color, Canvas); }
    .case { --series-color: #db7533; }
    .reference { --series-color: #408db9; }
    .axis { display: flex; justify-content: space-between; font-size: .85em; }
    .muted { color: var(--secondary-text-color); }
  `}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.busy=!0;try{let[e,t,s]=await Promise.all([this.request("sources_list",{}),this.request("sources_csv_pattern_series",{}),this.request("sources_pattern_alert_settings",{})]);this.csvSeries=t,this.alertSettings=s,this.sources=e.filter(({reading:u})=>u.status!=="forbidden");let[n,l]=ue.map(u=>this.deelenSeries(u));if(n&&l)try{let u=await this.request("sources_weather_latest_period",{series_ids:[n.id,l.id],timezone:this.zone});u?(this.start=u.from,this.end=u.until,this.periodMessage="Latest period with enough data for both KNMI charts selected.",this.weather=await Promise.all(ue.map((d,h)=>this.weatherResult(d,"csv:"+[n.id,l.id][h],u)))):this.periodMessage="No period with enough data for both KNMI charts was found."}catch{this.periodMessage="Could not select the latest KNMI period. Choose the dates manually."}}catch{this.error=i("Could not load sources.",this.language)}finally{this.busy=!1}}compareSeries(e,t){let[s,n]=e.split(":"),l=s==="csv";return this.request(l?"sources_csv_patterns":"sources_patterns",{...t,timezone:this.zone,...l?{series_id:n}:{source_id:n}})}comparisonError(e){let t=e?.code;return t==="patterns_mixed_units"?"The source contains multiple units in this period.":t==="invalid_period"?"Choose a valid period of up to 366 days.":"Comparison failed. Check whether you can still access the source."}deelenSeries(e){return this.csvSeries.find(t=>t.source==="KNMI Deelen (275)"&&(e==="Air pressure"?t.unit==="hPa":t.unit==="\xB0C"))}async weatherResult(e,t,s){if(!t)return{metric:e,error:"Choose or link a source for this measurement."};try{return{metric:e,result:await this.compareSeries(t,s)}}catch(n){return{metric:e,error:this.comparisonError(n)}}}async compare(e){if(e.preventDefault(),this.busy)return;this.busy=!0,this.error="",this.periodMessage="",this.result=void 0,this.weather=[];let t=new FormData(e.currentTarget),s={from:String(t.get("from")),until:String(t.get("until"))};try{t.get("series")==="weather"?this.weather=await Promise.all(ue.map((n,l)=>this.weatherResult(n,String(t.get(`weather-${l}`)??""),s))):this.result=await this.compareSeries(String(t.get("series")),s)}catch(n){this.error=i(this.comparisonError(n),this.language)}finally{this.busy=!1}}async saveAlertSettings(e){if(e.preventDefault(),this.busy)return;this.busy=!0,this.alertMessage="";let t=new FormData(e.currentTarget),s=t.has("enabled"),n=String(t.get("alert_source")??"");try{await this.request("sources_pattern_alert_save",{enabled:s,...n?{source_id:n}:{},timezone:this.alertSettings?.zone??this.zone,quiet_from:ct(String(t.get("quiet_from"))),quiet_until:ct(String(t.get("quiet_until")))}),this.dispatchEvent(new Event("pattern-alert-settings-changed")),this.alertSettings=await this.request("sources_pattern_alert_settings",{}),this.alertMessage=s?i("Pattern notifications enabled.",this.language):i("Pattern notifications disabled.",this.language)}catch(l){this.alertMessage=l.code==="alert_source_required"?i("Choose a Home Assistant source for pattern notifications.",this.language):i("Could not save notification settings.",this.language)}finally{this.busy=!1}}alerts(e){return r`<section>
      <h4>${i("Pattern notifications",this.language)}</h4>
      <p class="muted">${i("Private to this card, at most once every 24 hours. An up-to-date Home Assistant source is required.",this.language)}</p>
      <form @submit=${this.saveAlertSettings}>
        <label><span><input type="checkbox" name="enabled" .checked=${e.enabled}>
          ${i("Enable pattern notifications",this.language)}</span></label>
        <label>${i("Notification source",this.language)} <select name="alert_source">
          <option value="">${i("Choose a Home Assistant source",this.language)}</option>
          ${this.sources.filter(({reading:t})=>t.status!=="disabled").map(t=>r`<option value=${t.id} .selected=${t.id===e.source_id}>${t.category} · ${t.entity_id}</option>`)}
        </select></label>
        <label>${i("Quiet from",this.language)} <input name="quiet_from" type="time" required .value=${dt(e.quiet_from)}></label>
        <label>${i("Quiet until",this.language)} <input name="quiet_until" type="time" required .value=${dt(e.quiet_until)}></label>
        <button ?disabled=${this.busy}>${i("Save notification settings",this.language)}</button>
      </form>
      <p class="muted">${i("Quiet hours in",this.language)} ${e.zone}${i(". Matching times disable quiet hours.",this.language)}</p>
      ${this.alertMessage?r`<p role="status">${this.alertMessage}</p>`:c}
    </section>`}summary(e){let t=e.comparison,s=new Intl.NumberFormat(f(this.language),{maximumFractionDigits:2}),n=l=>`${s.format(l.median)} (${i("middle 50%:",this.language)} ${s.format(l.q1)}\u2013${s.format(l.q3)})`;return r`
      <h4>${e.category}${e.source?` \xB7 ${e.source}`:""}</h4>
      <p>${e.covered} ${i("of",this.language)} ${e.eligible} ${i("attack windows had sufficient sensor coverage.",this.language)}
        ${e.cases} ${i("attack windows could be matched to",this.language)} ${e.references} ${i("reference windows.",this.language)}</p>
      ${t?r`
        <ul>
          <li>${i("Median before recorded starts:",this.language)} ${n(t.cases)} ${e.unit}</li>
          <li>${i("Median in reference windows:",this.language)} ${n(t.references)} ${e.unit}</li>
          <li>${i("Difference between medians:",this.language)} ${s.format(t.difference)} ${e.unit}</li>
        </ul>
        ${e.halves?r`<p>${i("Difference in the first and second halves:",this.language)}
          ${e.halves.map(l=>`${s.format(l.difference)} ${e.unit} (${l.cases}/${l.references})`).join(i(" and ",this.language))}${i(". Counts are starts/reference windows.",this.language)}</p>`:r`<p>${i("Too little data to compare the two halves.",this.language)}</p>`}`:r`<p>${i("Comparison requires at least 20 matched starts and 40 reference windows.",this.language)}</p>`}
    `}weatherChart({metric:e,result:t,error:s}){let n=t?.comparison,l=new Intl.NumberFormat(f(this.language),{maximumFractionDigits:2}),u=p=>`${l.format(p)} ${t?.unit??""}`,d=n?[n.cases,n.references]:[],h=n?Math.min(...d.map(({q1:p})=>p)):0,m=n?Math.max(...d.map(({q3:p})=>p)):0,g=p=>m===h?50:(p-h)/(m-h)*100;return r`<figure>
      <figcaption>${i(e,this.language)}${t?` \xB7 ${t.category}`:""}</figcaption>
      ${s?r`<p>${i(s,this.language)}</p>`:c}
      ${t&&!n?r`<p>${i("Not enough data. Matched attacks: {cases}/20. Reference windows: {references}/40.",this.language,{cases:t.cases,references:t.references})}</p>`:c}
      ${n?r`
        ${d.map((p,b)=>r`<div class="chart-row ${b?"reference":"case"}">
          <span>${i(b?"Comparable moments":"Before attacks",this.language)}</span>
          <strong>${u(p.median)}</strong>
          <div class="chart-track" aria-hidden="true">
            <span class="range" style=${Z({left:`${g(p.q1)}%`,width:`${g(p.q3)-g(p.q1)}%`})}></span>
            <span class="dot" style=${Z({left:`${g(p.median)}%`})}></span>
          </div>
          <small class="muted">${i("middle 50%:",this.language)} ${u(p.q1)} – ${u(p.q3)}</small>
        </div>`)}
        ${h!==m?r`<div class="axis muted" aria-hidden="true"><span>${u(h)}</span><span>${u(m)}</span></div>`:c}
        <p>${i("Difference between medians:",this.language)} <strong>${u(n.difference)}</strong></p>
      `:c}
    </figure>`}seriesOptions(e){let t=[...this.sources.map(l=>({id:"ha:"+l.id,label:`${l.category} \xB7 ${l.entity_id}`,attribute:l.attribute,unit:l.unit||l.reading.unit})),...this.csvSeries.map(l=>({id:"csv:"+l.id,label:`${l.category} \xB7 ${l.source} \xB7 ${l.unit}`,attribute:void 0,unit:l.unit}))],s=e&&this.deelenSeries(e),n=s?{id:"csv:"+s.id}:e&&t.find(({attribute:l,unit:u,label:d})=>e==="Air pressure"?l==="pressure"||/^(hpa|mbar|kpa|inhg)$/i.test(u??"")||/luchtdruk|air pressure|barometric/i.test(d):l==="temperature"||/buitentemperatuur|outdoor temperature/i.test(d));return r`${e?r`<option value="">${i("Choose a measurement source",this.language)}</option>`:c}
      ${t.map(({id:l,label:u})=>r`<option value=${l} .selected=${!!(n&&n.id===l)}>${u}</option>`)}`}render(){return r`<p class="muted">${i("For each source, compare the median over the 24 full hours before the start hour with reference windows at the same local time and weekday. Each window requires at least 20 hourly values.",this.language)}</p>
      ${this.error?r`<p role="alert">${this.error}</p>`:c}
      ${this.busy?r`<p role="status">${i("Working\u2026",this.language)}</p>`:c}
      ${this.sources.length||this.csvSeries.length?r`<form @submit=${this.compare}>
        <label>${i("Source",this.language)} <select name="series" required ?disabled=${this.busy} @change=${e=>{this.weatherMode=e.target.value==="weather",this.result=void 0,this.weather=[],this.error=""}}>
          <option value="weather">${i("Weather comparison",this.language)}</option>
          ${this.seriesOptions()}
        </select></label>
        ${this.weatherMode?ue.map((e,t)=>r`
          <label>${i(e,this.language)} <select name=${`weather-${t}`} ?disabled=${this.busy}>
            ${this.seriesOptions(e)}
          </select></label>`):c}
        <label>${i("Analysis from",this.language)} <input name="from" type="date" required ?disabled=${this.busy} .value=${this.start}></label>
        <label>${i("Analysis until (exclusive)",this.language)} <input name="until" type="date" required ?disabled=${this.busy} .value=${this.end}></label>
        <button ?disabled=${this.busy}>${i("Compare measurements",this.language)}</button>
      </form>`:!this.busy&&!this.error?r`<p>${i("Store measurements from a Home Assistant source or import sensor measurements from CSV.",this.language)}</p>`:c}
      ${this.periodMessage?r`<p role="status">${i(this.periodMessage,this.language)}</p>`:c}
      ${this.weather.some(({result:e})=>e?.comparison)?r`<p class="muted">
        ${i("The dot shows the median. The bar shows the middle half of the values.",this.language)}</p>`:c}
      ${this.weather.map(e=>this.weatherChart(e))}
      ${this.result?this.summary(this.result):c}
      ${this.alertSettings?this.alerts(this.alertSettings):c}
      <p class="muted">${i("Reference windows contain no recorded attack. The diary may be incomplete. Comparing more sources increases the chance of coincidental associations.",this.language)}</p>
    `}};customElements.define("headache-insights-patterns",Te);var De=["category","location","symptoms","prodrome","factors","impact","medication","relief","notes"],ht=()=>({name:"",dose:"",unit:"",time:""}),v=(o,a)=>[o,a],Ft={category:[v("Hoofdpijn","head-outline"),v("Migraine","lightning-bolt-outline"),v("Aura","eye-outline")],symptoms:[v("Kloppende pijn","pulse"),v("Drukkende pijn","arrow-collapse"),v("Misselijkheid","stomach"),v("Braken","water-outline"),v("Lichtgevoelig","brightness-5"),v("Geluidsgevoelig","volume-low"),v("Nekpijn","human"),v("Duizelig","rotate-3d-variant")],prodrome:[v("Visuele verschijnselen","eye-outline"),v("Vermoeidheid","battery-low"),v("Moeite met concentreren","thought-bubble-outline"),v("Prikkelbaarheid","weather-lightning"),v("Honger","food-apple-outline"),v("Geeuwen","sleep")],medication:[v("Geen medicatie","pill-off")],relief:[v("Rusten","sofa-outline"),v("Donkere ruimte","weather-night"),v("Slapen","bed-outline"),v("Koel kompres","snowflake"),v("Warmte","radiator"),v("Water","cup-water")],impact:[v("Geen invloed","minus-circle-outline"),v("Werk gemist","briefcase-outline"),v("School gemist","school-outline"),v("Afspraak gemist","calendar-remove-outline"),v("Minder actief","walk"),v("Slaap verstoord","sleep-off"),v("Moeite met concentreren","target")],factors:[v("Stress","flash-outline"),v("Weinig slaap","sleep-off"),v("Fel licht","brightness-7"),v("Drukke dag","calendar-clock"),v("Weersverandering","weather-partly-cloudy"),v("Verandering in routine","calendar-sync-outline"),v("Geen idee","help-circle-outline")]},U=[["When did the attack happen?","times"],["What type was it?","category"],["What was your highest pain score?","pain"],["Where was the pain?","location"],["What did you notice during the attack?","symptoms"],["What did you notice beforehand?","prodrome"],["What did you take?","medication"],["What did you try for relief?","relief"],["Which activities were affected?","impact"],["Which factors do you suspect?","factors"],["Notes and summary","notes"]],Bt={front:[["Kruin voor",50,5],["Slaap rechts",22,24],["Voorhoofd",50,24],["Slaap links",78,24],["Rond oog rechts",21,43],["Neusbrug",50,43],["Rond oog links",79,43],["Wang rechts",21,62],["Wang links",79,62],["Kaak rechts",21,81],["Kin",50,81],["Kaak links",79,81]],back:[["Kruin achter",50,5],["Achterhoofd rechts",78,25],["Achterhoofd midden",50,36],["Achterhoofd links",22,25],["Achter oor rechts",79,52],["Achter oor links",21,52],["Nek rechts",78,81],["Nek midden",50,81],["Nek links",22,81]]},Ee=o=>new Date(o*1e3).toISOString(),he=o=>{let a=new Date(o*1e3);return new Date(a.getTime()-a.getTimezoneOffset()*6e4).toISOString().slice(0,23)},mt=o=>o.split(/[,\n]/).map(a=>a.trim()).filter(Boolean),je=class extends ${constructor(){super(...arguments);this.language="en";this.initialDay="";this.intakes=[];this.busy=!1;this.step=0;this.details=Object.fromEntries(De.map(e=>[e,""]));this.start="";this.end="";this.pain=null;this.advanced=!1;this.backView=!1;this.error=""}static{this.properties={language:{state:!0},initialDay:{},intakes:{state:!0},episode:{attribute:!1},busy:{type:Boolean},favorites:{attribute:!1},step:{state:!0},details:{state:!0},start:{state:!0},end:{state:!0},pain:{state:!0},advanced:{state:!0},backView:{state:!0},error:{state:!0}}}static{this.styles=w`
    :host { display: block; margin: 1rem 0; }
    section { border: 1px solid var(--divider-color); border-radius: 1rem; padding: 1rem; }
    header, footer, .row { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; }
    header { justify-content: space-between; }
    footer { border-top: 1px solid var(--divider-color); padding-top: .75rem; margin-top: 1rem; }
    h3,h4 { margin: .45rem 0; }
    h4 { font-size: 1.15rem; }
    p { margin: .5rem 0; }
    .muted { color: var(--secondary-text-color); }
    progress { width: 100%; accent-color: var(--primary-color); }
    button, input, textarea { font: inherit; color: inherit; box-sizing: border-box;
      border-radius: .65rem; background: var(--card-background-color); border: 1px solid var(--divider-color); padding: .6rem; }
    button { cursor: pointer; min-height: 44px; }
    button:disabled { opacity: .6; cursor: default; }
    button[aria-pressed="true"], .primary { border-color: var(--primary-color); }
    button[aria-pressed="true"] { background: color-mix(in srgb, var(--primary-color) 20%, var(--card-background-color)); }
    .primary { background: var(--primary-color); color: var(--text-primary-color, white); }
    label { display: grid; gap: .35rem; margin: .65rem 0; }
    textarea, input:not([type=range]) { width: 100%; min-width: 0; }
    input[type=range] { width: 100%; padding-inline: 0; accent-color: var(--primary-color); }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%, 8rem),1fr)); gap: .45rem; }
    .tile { display: flex; align-items: center; gap: .5rem; text-align: start; overflow-wrap: anywhere; }
    ha-icon { flex: 0 0 auto; color: var(--primary-color); --mdc-icon-size: 21px; }
    .score { font-size: 1.65rem; font-weight: 650; }
    .scale { justify-content: space-between; }
    .head { position: relative; width: min(95%, 17rem); height: 16rem; margin: .75rem auto; }
    .face { position: absolute; inset: .25rem 18% 18%; border: 2px solid var(--primary-color);
      border-radius: 48% 48% 43% 43%; background: color-mix(in srgb, var(--primary-color) 12%, var(--card-background-color)); }
    .neck { position: absolute; bottom: .1rem; left: 36%; width: 28%; height: 28%; border: 2px solid var(--primary-color);
      border-radius: .4rem .4rem 1rem 1rem; }
    .eyes { position: absolute; top: 46%; left: 34%; right: 34%; display: flex; justify-content: space-between; }
    .eyes i { width: .9rem; height: .3rem; background: var(--divider-color); border-radius: 50%; }
    .point { position: absolute; transform: translate(-50%,-50%); width: 44px; height: 44px; border-radius: 50%;
      text-align: center; font-weight: 600; padding: 0; }
    .favorites { display: grid; gap: .45rem; margin-block: .75rem; }
    .favorites h5 { margin: 0; font-size: .95rem; }
    .favorites button[aria-pressed="true"] { border-color: var(--primary-color); }
    .intake { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
      gap: .5rem; margin-block: .75rem; border: 1px solid var(--divider-color); border-radius: .5rem; padding: .75rem; }
    .intake label { min-width: 0; }
    .locations { justify-content: center; }
    .summary { overflow-wrap: anywhere; }
  `}firstUpdated(){let e=this.episode;if(!e){this.initialDay&&(this.start=this.initialDay+"T00:00");return}this.intakes=e.medication_events??[],this.start=he(e.start),this.startExact=Ee(e.start),e.end!==null&&(this.end=he(e.end),this.endExact=Ee(e.end)),this.pain=e.pain,this.details=Object.fromEntries(De.map(t=>[t,e[t]]))}quick(e,t){let s=t==null?null:Date.now()/1e3-t*60,n=s==null?"":he(s),l=s==null?void 0:Ee(s);e==="start"?(this.start=n,this.startExact=l):(this.end=n,this.endExact=l),this.error=""}setDetails(e,t){this.details={...this.details,[e]:t}}selected(e,t){return(e==="category"?[this.details[e].trim()]:mt(this.details[e])).some(s=>s.toLowerCase()===t.toLowerCase())}toggle(e,t){if(e==="category"){this.setDetails(e,this.selected(e,t)?"":t);return}let s=mt(this.details[e]),n=s.filter(h=>h.toLowerCase()!==t.toLowerCase()),l=["Geen medicatie","Geen invloed","Geen idee"],d=(n.length<s.length?n:l.includes(t)?[t]:[...n.filter(h=>!l.includes(h)),t]).join(", ");d.length<=300&&this.setDetails(e,d)}async go(e){if(e>this.step&&this.step===0&&!this.start.trim()){this.error=i("Choose a start time first.",this.language);return}this.error="",this.step=e,await this.updateComplete,this.renderRoot.querySelector("h4")?.focus()}save(){if(!this.start.trim()){this.step=0,this.error=i("Choose a start time first.",this.language);return}if(this.intakes.some(n=>Object.values(n).some(l=>!l.trim()))){this.step=U.findIndex(([,n])=>n==="medication"),this.error=i("Enter a name, dose, unit and time for each intake. The time cannot be in the future.",this.language);return}let e=this.episode,t=this.endExact||this.end.trim(),s={...this.details,medication_events:this.intakes,start:this.startExact||this.start.trim(),...t?{end:t}:{},status:e?.status==="active"?"active":t?"closed":"unknown",pain:this.pain};this.dispatchEvent(new CustomEvent("attack-save",{detail:{action:e?"edit":"add",args:e?{episode:s,episode_id:e.id,version:e.version}:{episode:s}}}))}timeInput(e,t){return r`<label>${t}<input type=${this.advanced?"text":"datetime-local"} step="1" maxlength="40"
      .value=${y(this[e])} @input=${s=>{let n=s.target.value;e==="start"?(this.start=n,this.startExact=void 0):(this.end=n,this.endExact=void 0)}}></label>`}favoriteChoices(e){if(!this.favorites)return c;let t=e==="medication"?this.favorites.medication:e==="symptoms"||e==="relief"?this.favorites[e].map(s=>({name:s,intake:!1})):[];return t.length?r`<section class="favorites" aria-labelledby="favorite-options">
      <h5 id="favorite-options">${i("Personal favorites",this.language)}</h5>
      <div class="row">${t.map(({name:s,intake:n})=>r`
        <button aria-pressed=${n?c:this.selected(e,s)}
          ?disabled=${this.busy||n&&this.intakes.length>=10} @click=${()=>{n?this.intakes=[...this.intakes,{...ht(),name:s}]:this.toggle(e,s)}}>${n?i("Add intake of {name}",this.language,{name:s}):N(s,this.language)}</button>
      `)}</div>
    </section>`:c}tiles(e){let t=e==="symptoms"||e==="relief"?this.favorites?.[e]??[]:[],s=(Ft[e]??[]).filter(([n])=>!t.some(l=>l.toLowerCase()===n.toLowerCase()));return r`<div class="tiles">${s.map(([n,l])=>r`
      <button class="tile" aria-pressed=${this.selected(e,n)} @click=${()=>this.toggle(e,n)}>
        <ha-icon icon=${"mdi:"+l} aria-hidden="true"></ha-icon>${N(n,this.language)}</button>`)}</div>`}text(e,t){return r`<label>${t}<textarea maxlength=${e==="notes"?4e3:300} rows=${e==="notes"?4:2}
      .value=${y(this.details[e])} @input=${s=>this.setDetails(e,s.target.value)}></textarea></label>`}medicationIntakes(){let e={name:"Medication name",dose:"Dose",unit:"Unit",time:"Time taken"},t={name:80,dose:24,unit:24,time:40};return r`
      ${this.intakes.map((s,n)=>r`<fieldset class="intake">
        <legend>${i("Intake",this.language)} ${n+1}</legend>
        ${Object.keys(e).map(l=>r`
          <label>${i(e[l],this.language)}
            <input type=${l==="time"?"datetime-local":"text"} maxlength=${t[l]}
              .value=${l==="time"&&/(?:Z|[+-]\d{2}:\d{2})$/.test(s.time)?he(Date.parse(s.time)/1e3):s[l]}
              @input=${u=>{let d=u.target.value;this.intakes=this.intakes.map((h,m)=>m===n?{...h,[l]:d}:h)}}>
          </label>`)}
        <button @click=${()=>{this.intakes=this.intakes.filter((l,u)=>u!==n)}}>
          ${i("Remove intake",this.language)}</button>
      </fieldset>`)}
      <button ?disabled=${this.intakes.length>=10}
        @click=${()=>{this.intakes=[...this.intakes,ht()]}}>${i("Add intake",this.language)}</button>`}content(e){if(e==="times")return r`
      ${this.timeInput("start",i("Start time",this.language))}
      <div class="row"><button @click=${()=>this.quick("start",0)}>${i("Started just now",this.language)}</button>
        <button @click=${()=>this.quick("start",60)}>${i("One hour ago",this.language)}</button></div>
      ${this.episode?.status==="active"?r`<p>${i("This attack is ongoing.",this.language)}</p>`:r`
        ${this.timeInput("end",i("End time (optional)",this.language))}
        <div class="row"><button @click=${()=>this.quick("end",0)}>${i("Ended just now",this.language)}</button>
          <button @click=${()=>this.quick("end",null)}>${i("End time unknown",this.language)}</button></div>`}
      <label><span><input type="checkbox" .checked=${this.advanced} @change=${t=>{this.advanced=t.target.checked}}> ${i("Enter an ISO time with an explicit UTC offset",this.language)}</span></label>
      ${this.advanced?r`<p class="muted">${i("For example, 2025-10-26T02:30:00+02:00.",this.language)}</p>`:c}`;if(e==="pain")return r`
      <label>${i("Pain score",this.language)} <span class="score">${this.pain??i("Not entered",this.language)}</span>
        <input type="range" min="0" max="10" step="1" .value=${String(this.pain??0)}
          @input=${t=>{this.pain=Number(t.target.value)}}></label>
      <div class="row scale"><span>${i("0 \xB7 No pain",this.language)}</span><span>${i("10 \xB7 Worst imaginable pain",this.language)}</span></div>
      <div class="row"><button @click=${()=>{this.pain=0}}>${i("No pain (0)",this.language)}</button>
        <button @click=${()=>{this.pain=null}}>${i("Not entered",this.language)}</button></div>`;if(e==="location"){let t=Bt[this.backView?"back":"front"];return r`
        <div class="row locations"><button aria-pressed=${!this.backView} @click=${()=>{this.backView=!1}}>${i("Front",this.language)}</button>
          <button aria-pressed=${this.backView} @click=${()=>{this.backView=!0}}>${i("Rear view",this.language)}</button></div>
        <div class="head"><div class="neck" aria-hidden="true"></div><div class="face" aria-hidden="true"></div>
          ${this.backView?c:r`<div class="eyes" aria-hidden="true"><i></i><i></i></div>`}
          ${t.map(([s,n,l],u)=>r`<button class="point" style=${`left:${n}%;top:${l}%`}
            aria-label=${N(s,this.language)} title=${N(s,this.language)} aria-pressed=${this.selected(e,s)}
            @click=${()=>this.toggle(e,s)}>${u+1}</button>`)}</div>
        <div class="tiles">${t.map(([s],n)=>r`<button class="tile" aria-pressed=${this.selected(e,s)}
          @click=${()=>this.toggle(e,s)}>${n+1}. ${N(s,this.language)}</button>`)}</div>
        ${this.text("location",i("Selected areas and your own description",this.language))}`}return e==="notes"?r`
      ${this.text("notes",i("Note (optional)",this.language))}
      <p class="summary">${this.start||i("Start time missing",this.language)} · ${this.end||(this.episode?.status==="active"?i("Still ongoing",this.language):i("End time unknown",this.language))}
        ${i("\xB7 Pain score:",this.language)} ${this.pain??i("Not entered",this.language)}</p>
      ${this.intakes.length?r`<ul class="summary">${this.intakes.map(t=>r`<li>${t.name} · ${t.dose} ${t.unit} · ${t.time}</li>`)}</ul>`:c}
      ${De.some(t=>t!=="notes"&&this.details[t])?r`<ul class="summary">
        ${U.filter(([,t])=>t!=="times"&&t!=="pain"&&t!=="notes"&&this.details[t]).map(([t,s])=>r`<li><strong>${i(t,this.language)}</strong> ${this.details[s]}</li>`)}</ul>`:c}`:e==="medication"?r`${this.favoriteChoices(e)}${this.medicationIntakes()}${this.tiles(e)}
      ${this.text(e,i("Medication notes",this.language))}`:r`${this.favoriteChoices(e)}${this.tiles(e)}${this.text(e,e==="category"?i("Custom attack type",this.language):i("Your description or additional options",this.language))}`}render(){let[e,t]=U[this.step],s=this.step===U.length-1;return r`<section aria-label="${i("Log attack",this.language)}">
      <header><h3>${this.episode?i("Edit attack",this.language):i("Log a past attack",this.language)}</h3>
        <button ?disabled=${this.busy} @click=${()=>this.dispatchEvent(new Event("attack-cancel"))}>${i("Cancel",this.language)}</button></header>
      <p class="muted">${i("Step",this.language)} ${this.step+1} ${i("of",this.language)} ${U.length}</p>
      <progress aria-label="${i("Progress",this.language)}" max=${U.length} value=${this.step+1}></progress>
      <h4 tabindex="-1">${i(e,this.language)}</h4>
      ${this.content(t)}
      ${this.error?r`<p role="alert">${this.error}</p>`:c}
      <footer>
        ${this.step?r`<button ?disabled=${this.busy} @click=${()=>this.go(this.step-1)}>${i("Back",this.language)}</button>`:c}
        ${s?c:r`<button class="primary" ?disabled=${this.busy} @click=${()=>this.go(this.step+1)}>${i("Next",this.language)}</button>
          ${this.step?r`<button ?disabled=${this.busy} @click=${()=>this.go(this.step+1)}>${i("Skip",this.language)}</button>`:c}`}
        <button class=${s?"primary":""} ?disabled=${this.busy} @click=${this.save}>${s?i("Save attack",this.language):i("Save now",this.language)}</button>
      </footer>
    </section>`}};customElements.define("headache-attack-wizard",je);function Wt(o,a){if(o.status==="active")return i("Ongoing",a);if(o.end==null)return i("Unknown",a);let e=o.end-o.start,t=Math.floor(e/60);if(!t)return e?"< 1 min":"0 min";let s=Math.floor(t/60),n=t%60;return s?`${s} ${i("h",a)}${n?` ${n} min`:""}`:`${t} min`}var gt=w`
  ha-card { display: block; container: diary / inline-size; }
  [hidden] { display: none !important; }
  .card-header { display: flex; align-items: center; gap: .55rem; margin-bottom: 1rem; }
  .card-header h2 { margin: 0; }
  .card-header ha-icon { color: var(--primary-color); }
  .sections { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .25rem;
    padding: .25rem; border: 1px solid var(--divider-color); border-radius: .75rem; }
  .sections button { border-color: transparent; padding: .5rem .3rem; display: flex; justify-content: center;
    align-items: center; gap: .35rem; font-weight: 500; }
  .sections button[aria-pressed="true"] { border-color: var(--primary-color);
    background: color-mix(in srgb, var(--primary-color) 12%, var(--card-background-color)); }
  .sections ha-icon { --mdc-icon-size: 18px; }
  .panel { margin-top: 1rem; }
  .feature { border: 1px solid var(--divider-color); border-radius: .85rem; padding: .9rem; }
  .feature > :first-child { margin-top: 0; }
  .feature > :last-child { margin-bottom: 0; }
  .active-attack { border-inline-start: .2rem solid var(--primary-color); padding-inline-start: .7rem;
    margin-bottom: .85rem; }
  .active-attack strong { display: block; margin-bottom: .2rem; }
  .filters { border-bottom: 1px solid var(--divider-color); padding-bottom: .8rem; }
  .record-heading { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between;
    gap: .35rem; margin-bottom: .45rem; }
  .record-heading > * { margin: 0; }
  .records { width: 100%; border-collapse: collapse; table-layout: fixed; }
  .records th, .records td { text-align: start; padding: .55rem .35rem; vertical-align: middle;
    border-bottom: 1px solid var(--divider-color); overflow-wrap: anywhere; }
  .records thead th { font-size: .84rem; color: var(--secondary-text-color); font-weight: 600; }
  .records tbody th { font-weight: 500; }
  .records tbody tr:last-child > * { border-bottom: 0; }
  .records time span, .record-mobile { display: block; }
  .record-mobile { display: none; }
  .record-type { width: 23%; }
  .record-duration { width: 14%; }
  .record-score { width: 9%; }
  .record-actions { width: 104px; }
  .record-buttons { display: flex; justify-content: flex-end; gap: .25rem; }
  .record-buttons button { padding: .4rem; inline-size: 44px; flex: 0 0 44px; min-height: 44px; }
  .record-buttons ha-icon { --mdc-icon-size: 19px; }
  .record-status { color: var(--primary-color); font-weight: 600; }
  .record-more { margin-top: .65rem; }
  @container diary (max-width: 35rem) {
    .records .record-type, .records .record-duration { display: none; }
    .record-mobile { display: block; margin-top: .25rem; font-size: .86rem; }
    .record-score { width: 12%; }
  }
  @container diary (max-width: 20rem) {
    .sections ha-icon { display: none; }
    .records th, .records td { padding-inline: .2rem; }
    .record-actions { width: 92px; }
  }
`;function pt(o,a,e,t,s,n,l,u){let d=new Intl.DateTimeFormat(f(u),{day:"numeric",month:"short",year:"numeric"}),h=new Intl.DateTimeFormat(f(u),{hour:"2-digit",minute:"2-digit"});return r`<section class="feature" aria-labelledby="recordings-title">
    <div class="record-heading">
      <h3 id="recordings-title">${i("Records",u)}</h3>
      ${o.length?r`<p class="muted">${e?i("{count} of {total} shown",u,{count:o.length,total:a}):a===1?i("1 record",u):i("{total} records",u,{total:a})}</p>`:c}
    </div>
    ${o.length?r`
      <table class="records" aria-labelledby="recordings-title">
        <thead><tr>
          <th scope="col">${i("Started",u)}</th><th scope="col" class="record-type">Type</th>
          <th scope="col" class="record-duration">${i("Duration",u)}</th><th scope="col" class="record-score">${i("Pain",u)}</th>
          <th scope="col" class="record-actions">${i("Actions",u)}</th>
        </tr></thead>
        <tbody>${o.map(m=>{let g=new Date(m.start*1e3),p=Wt(m,u),b=m.category||"Unknown type",S=m.status==="active"?r`<span class="record-status">${p}</span>`:p;return r`<tr>
            <th scope="row">
              <time datetime=${g.toISOString()}>${d.format(g)}<span class="muted">${h.format(g)}</span></time>
              <span class="record-mobile muted">${b} · ${S}</span>
            </th>
            <td class="record-type">${b}</td>
            <td class="record-duration">${S}</td>
            <td class="record-score">${m.pain??r`<span title="${i("Pain score unknown",u)}" aria-label="${i("Unknown",u)}">–</span>`}</td>
            <td class="record-actions"><div class="record-buttons">
              <button aria-label="${i("Edit",u)}" title="${i("Edit",u)}" ?disabled=${t} @click=${()=>s(m)}>
                <ha-icon icon="mdi:pencil-outline" aria-hidden="true"></ha-icon></button>
              <button aria-label="${i("Delete",u)}" title="${i("Delete",u)}" ?disabled=${t} @click=${()=>n(m)}>
                <ha-icon icon="mdi:trash-can-outline" aria-hidden="true"></ha-icon></button>
            </div></td>
          </tr>`})}</tbody>
      </table>
      ${e?r`<button class="record-more" ?disabled=${t} @click=${l}>${i("More records",u)}</button>`:c}
    `:r`<p class="muted">${i("No records in this period.",u)}</p>`}
  </section>`}var Kt=["Selected period","Immediately preceding","A year earlier"],ft=w`
  .analysis-table { width: 100%; border-collapse: collapse; }
  .analysis-table th, .analysis-table td {
    border-bottom: 1px solid var(--divider-color);
    padding: .4rem .3rem;
    text-align: start;
  }
  .analysis-table th { font-weight: 500; }
  .analysis-table .trend { min-width: 3rem; width: 38%; }
  .trend-bar { display: block; height: .45rem; border-radius: .2rem; background: var(--primary-color); }
  .comparison { display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: .65rem; }
  .comparison h4 { margin: 0 0 .4rem; }
  .comparison dl { margin: .55rem 0 0; }
  .comparison div { display: flex; justify-content: space-between; gap: .5rem; }
  .comparison dd { margin: 0; text-align: end; }
`;function Gt(o,a,e){return o==null?r`<p class="muted">${i("Difference unavailable because records are missing.",e)}</p>`:r`<p>${i("Difference for the selected period:",e)} ${a.format(o.starts)} starts
    ${o.percent==null?c:r` (${a.format(o.percent)}%)`}</p>`}function vt(o,a){let e=new Intl.DateTimeFormat(f(a),{month:"short",year:"numeric",timeZone:"UTC"}),t=new Intl.DateTimeFormat(f(a),{dateStyle:"medium",timeZone:"UTC"}),s=new Intl.NumberFormat(f(a),{maximumFractionDigits:2}),n=new Intl.NumberFormat(f(a),{maximumFractionDigits:1,signDisplay:"exceptZero"}),l=h=>new Date(h+"T00:00:00Z"),u=h=>`${t.format(l(h.from))} \u2013 ${t.format(l(h.through))}`;if(!o.periods.length)return r`<section><h3>${i("Analysis",a)}</h3><p>${i("The selected period has not started yet.",a)}</p></section>`;let d=Math.max(1,...o.months.map(h=>h.starts));return r`
    <section aria-label="${i("Monthly trends",a)}">
      <h3>${i("Monthly trends",a)}</h3>
      <p class="muted">${i("Twelve calendar months through the end of the selected period. A partial month ends on the last selected day or today, whichever comes first.",a)}</p>
      <table class="analysis-table" aria-label="${i("Records by month",a)}">
        <thead><tr><th scope="col">${i("Month",a)}</th><th scope="col" class="trend">Starts</th><th scope="col">${i("Days",a)}</th></tr></thead>
        <tbody>${o.months.map(h=>r`<tr>
          <th scope="row" title=${u(h)}>${e.format(l(h.from))}
            ${h.partial?r`<small> ${i("\xB7 partial month",a)}</small>`:c}</th>
          ${h.records?r`
            <td class="trend">${h.starts}<span class="trend-bar" aria-hidden="true"
              style=${Z({width:`${h.starts/d*100}%`})}></span></td>
            <td>${h.days}</td>`:r`<td colspan="2" class="muted">${i("No records",a)}</td>`}
        </tr>`)}</tbody>
      </table>
    </section>
    <section aria-label="${i("Period comparison",a)}">
      <h3>${i("Period comparison",a)}</h3>
      <p class="muted">${i("All three periods have the same number of calendar days. Days without records may still have included headaches.",a)}</p>
      <div class="comparison">${o.periods.map((h,m)=>r`
        <article class="metric">
          <h4>${i(Kt[m],a)}</h4>
          <p class="muted">${u(h)}${h.partial?" "+i("\xB7 ongoing",a):""}</p>
          ${h.records?r`
            <dl>
              <div><dt>Starts</dt><dd>${h.starts}</dd></div>
              <div><dt>${i("Days with records",a)}</dt><dd>${h.days}</dd></div>
              <div><dt>${i("Unique duration",a)}</dt><dd>${h.duration_unique==null?i("Unknown",a):`${s.format(h.duration_unique/3600)} ${i("hours",a)}`}</dd></div>
              <div><dt>${i("Average pain",a)}</dt><dd>${h.pain_mean==null?i("Unknown",a):`${s.format(h.pain_mean)} (${h.pain_n}/${h.starts})`}</dd></div>
            </dl>`:r`<p>${i("No records",a)}</p>`}
          ${m?Gt(o.changes[m-1],n,a):c}
        </article>`)}
      </div>
    </section>`}var Yt={category:"Self-reported types",factors:"Reported factors",symptoms:"Symptoms",impact:"Reported impact",medication:"Reported medication",relief:"Reported relief measures"};function bt(o,a){let e=new Intl.NumberFormat(f(a),{maximumFractionDigits:2}),t=new Intl.NumberFormat(f(a),{maximumFractionDigits:1,signDisplay:"exceptZero"}),s=new Intl.DateTimeFormat(f(a),{month:"long",year:"numeric",timeZone:"UTC"}),n=m=>s.format(new Date(m+"-01T00:00:00Z")),l=(m,g=1)=>m==null?i("Unknown",a):e.format(m/g),u=m=>m==null?i("Unknown",a):`${l(m,3600)} ${i("hours",a)}`,[d,...h]=o.periods;return r`
    <h4>${n(o.month)}</h4>
    <p class="muted">${i("Completed calendar month \xB7",a)} ${o.timezone} ${i("\xB7 All recorded types",a)}</p>
    ${d.records?r`
      <dl class="metric">
        <dt>${i("Recorded starts",a)}</dt><dd>${d.starts}</dd>
        <dt>${i("Days with records",a)}</dt><dd>${d.days} ${i("of",a)} ${d.calendar_days} ${i("calendar days",a)}</dd>
        <dt>${i("Total unique duration",a)}</dt><dd>${u(d.duration_unique)}</dd>
        <dt>${i("Total duration",a)}</dt><dd>${u(d.duration_gross)}</dd>
        <dt>${i("Mean / median duration",a)}</dt>
        <dd>${u(d.duration_mean)} / ${u(d.duration_median)} (${d.closed}/${d.starts})</dd>
        <dt>${i("Mean / median pain",a)}</dt>
        <dd>${l(d.pain_mean)} / ${l(d.pain_median)} (${d.pain_n}/${d.starts})</dd>
      </dl>
      <p class="muted">${d.unknown_duration} ${i("with unknown duration \xB7",a)} ${d.active} ${i("still ongoing. Days without records may be unknown.",a)}</p>`:r`<p>${i("There are no records for this month.",a)}</p>`}
    <h4>${i("Comparison with completed months",a)}</h4>
    <div class="comparison">${h.map((m,g)=>{let p=o.changes[g];return r`<article class="metric">
        <h4>${g?i("A year earlier",a):i("Previous month",a)} · ${n(m.month)}</h4>
        ${m.records?r`
          <p>${m.starts} starts · ${m.days} ${i("days with records \xB7",a)} ${u(m.duration_unique)} ${i("unique duration",a)}</p>
          <p>${i("Average pain:",a)} ${l(m.pain_mean)} (${m.pain_n}/${m.starts})</p>`:r`<p>${i("No records",a)}</p>`}
        ${p?r`<p>${i("Difference from this month:",a)} ${t.format(p.starts)} starts
          ${p.percent==null?c:r` (${t.format(p.percent)}%)`}</p>`:r`<p class="muted">${i("Difference unavailable.",a)}</p>`}
      </article>`})}</div>
    ${d.starts?r`
      <h4>${i("Reported for attacks that started this month",a)}</h4>
      <div class="comparison">${Object.entries(Yt).map(([m,g])=>{let p=o.groups[m];return r`<article class="metric">
          <h4>${i(g,a)}</h4>
          <p class="muted">${i("Entered for",a)} ${p.filled} ${i("of",a)} ${p.total} starts
            ${p.distinct>p.items.length?r` · Top ${p.items.length} ${i("of",a)} ${p.distinct}`:c}</p>
          ${p.items.length?r`<ul>${p.items.map(b=>r`<li>${b.label} · ${b.count}</li>`)}</ul>`:c}
        </article>`})}</div>`:c}
    <p class="muted">${i("This overview describes your diary. Reported factors and relief measures may coincide with attacks by chance. Headache Insights does not diagnose or recommend treatment.",a)}</p>
  `}var Zt=[[1,"Past month"],[3,"Past 3 months"],[6,"Past 6 months"],[12,"Past year"],[0,"All time"]],Qt=(o,a)=>new Date(o*1e3).toLocaleString(f(a)),Jt={invalid_medication_event:"Enter a name, dose, unit and time for each intake. The time cannot be in the future.",invalid_interval:"Check the times. The end cannot be before the start or in the future.",ambiguous_local_time:"This local time is ambiguous or does not exist due to a clock change. Use an ISO time with an explicit UTC offset.",invalid_time:"Enter a valid date and time, for example 2026-02-01T10:30.",invalid_report_month:"Choose a completed calendar month.",invalid_period:"Choose a valid period of up to 366 days.",version_conflict:"This attack has changed. Close the form and reload the data.",already_active:"A headache attack is already ongoing.",not_loaded:"Headache Insights has not been set up or is temporarily unavailable.",unauthorized:"Sign in again to open your diary."},Xt=[["diary","Diary","mdi:notebook-outline"],["analysis","Analysis","mdi:chart-line"],["data","Data","mdi:database-outline"]],Me=class extends ${constructor(){super(...arguments);this.language="en";this.section="diary";this.generation=0;this.error="";this.busy=!1;this.importing=!1;this.showingSources=!1;this.showingReport=!1;this.showingPatterns=!1;this.patternCheck=0;this.patternsChecked=!1;this.exportMessage="";this.exportPart=1;this.tick=Date.now();this.calendarDay="";this.calendarDays={};this.calendarError=!1;this.calendarOpen=!1;this.calendarRequest=0;this.zone=Intl.DateTimeFormat().resolvedOptions().timeZone}static{this.properties={language:{state:!0},calendarMonth:{state:!0},calendarDay:{state:!0},calendarDays:{state:!0},calendarError:{state:!0},range:{state:!0},section:{state:!0},patternNotice:{state:!0},showingPatterns:{state:!0},showingReport:{state:!0},monthlyReport:{state:!0},data:{state:!0},editor:{state:!0},favorites:{state:!0},error:{state:!0},busy:{state:!0},tick:{state:!0},importing:{state:!0},exportMessage:{state:!0},showingSources:{state:!0}}}static{this.styles=[ft,gt,w`
    ha-card { padding: 1.25rem; }
    h2, h3 { margin: 0 0 .75rem; }
    p { margin: .55rem 0; }
    section, details, article { margin-top: 1rem; }
    .row { display: flex; flex-wrap: wrap; align-items: end; gap: .6rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(10rem,1fr)); gap: .65rem; }
    .metric { padding: .65rem; border: 1px solid var(--divider-color); border-radius: .65rem; }
    .metric strong { display: block; font-size: 1.3rem; }
    label { display: grid; gap: .25rem; }
    form .grid { margin-bottom: .75rem; }
    input, textarea, button { font: inherit; color: inherit; border: 1px solid var(--divider-color);
      background: var(--card-background-color); border-radius: .5rem; padding: .65rem; min-width: 0; }
    button { min-height: 44px; cursor: pointer; }
    button:disabled { opacity: .6; cursor: default; }
    .primary { background: var(--primary-color); color: var(--text-primary-color,#fff); }
    .calendar-controls { max-width: 32rem; display: flex; justify-content: space-between; align-items: center; gap: .5rem; }
    .calendar-days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: .25rem;
      max-width: 32rem; margin-block: .5rem; text-align: center; }
    .calendar-days button { padding: .15rem; }
    .calendar-count { display: inline-block; margin-inline-start: .2rem; min-width: 1.15em;
      padding-inline: .2em; border-radius: .4rem; border: 1px solid currentColor;
      background: var(--card-background-color); color: inherit; font-size: .75em; font-weight: 600; }
    .ranges { flex-basis: 100%; }
    .ranges button[aria-pressed="true"] { border-color: var(--primary-color); }
    .calendar-days button[aria-current="date"] { border-color: var(--primary-color); }
    .calendar-days button[data-pain] {
      background: color-mix(in srgb, var(--pain-color) 22%, var(--card-background-color, var(--ha-card-background, Canvas)));
    }
    [data-pain="none"] { --pain-color: #16a34a; }
    [data-pain="low"] { --pain-color: #b0a414; }
    [data-pain="moderate"] { --pain-color: #ea7b19; }
    [data-pain="high"] { --pain-color: #dc4545; }
    .calendar-days button[aria-pressed="true"] { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    .calendar-legend { display: flex; flex-wrap: wrap; gap: .45rem .65rem; font-size: .85em; }
    .calendar-legend i { display: inline-block; width: .65em; height: .65em; margin-inline-end: .25em;
      border-radius: 50%; background: var(--pain-color, var(--secondary-text-color)); }
    .muted { color: var(--secondary-text-color); }
    article { border-top: 1px solid var(--divider-color); padding-top: .75rem; }
    summary { cursor: pointer; }
  `]}static getStubConfig(){return{}}setConfig(e){}getCardSize(){return 7}set hass(e){let t=this.current?.user?.id!==e.user?.id||this.current?.connection!==e.connection;if(this.current=e,this.language=tt(e.locale?.language??e.language),!t){this.showingSources&&this.requestUpdate();return}this.reset(),this.isConnected&&e.user&&this.load()}connectedCallback(){super.connectedCallback(),this.current?.user&&this.load(),this.timer=setInterval(()=>{this.data?.active.length&&(this.tick=Date.now())},1e3)}disconnectedCallback(){clearInterval(this.timer),this.reset(),super.disconnectedCallback()}reset(){this.generation++,this.resetPatternNotice(),this.section="diary",this.data=void 0,this.editor=void 0,this.favorites=void 0,this.error="",this.busy=!1,this.filters=void 0,this.range=void 0,this.calendarOpen=!1,this.calendarDays={},this.calendarError=!1,this.calendarRequest++,this.calendarDay="",this.calendarMonth=void 0,this.importing=!1,this.showingSources=!1,this.showingReport=!1,this.showingPatterns=!1,this.monthlyReport=void 0,this.resetExport()}period(){if(this.filters)return this.filters;let e=new Date;return{from:_(new Date(e.getFullYear(),e.getMonth(),1)),until:_(new Date(e.getFullYear(),e.getMonth(),e.getDate()+1)),category:""}}async request(e,t){return await this.current.callWS({type:"headache_insights/"+e,...t})}async load(e=!1){let t=e?this.data?.episodes.at(-1):void 0;await this.run(async s=>{await this.fetchPage(s,t)})}async fetchPage(e,t){let s=await this.request("dashboard",{...this.period(),...this.range===0?{all_time:!0}:{},timezone:this.zone,...t?{cursor:[t.start,t.id]}:{}});e()&&(t&&this.data&&(s.episodes=[...this.data.episodes,...s.episodes],s.analysis=this.data.analysis),this.tick=Date.now(),this.data=s,!t&&this.calendarOpen&&this.loadCalendar(),this.patternsChecked||this.checkPatternNotice(),!t&&this.showingReport&&this.monthlyReport&&await this.fetchMonthlyReport(e,this.monthlyReport.month))}resetPatternNotice(){clearTimeout(this.patternTimer),this.patternCheck++,this.patternsChecked=!1,this.patternNotice=void 0}async checkPatternNotice(){if(!this.isConnected||!this.current?.user)return;let e=this.generation,t=++this.patternCheck;this.patternsChecked=!0;try{if(document.visibilityState==="visible"){let s=await this.request("sources_pattern_alert_check",{});if(e!==this.generation||t!==this.patternCheck||(s.notice&&(this.patternNotice=s.notice),!s.enabled))return}}catch{return}this.patternTimer=setTimeout(()=>void this.checkPatternNotice(),900*1e3)}async fetchMonthlyReport(e,t){let s=await this.request("monthly_report",{timezone:this.zone,...t?{month:t}:{}});e()&&this.showingReport&&(this.monthlyReport=s)}toggleReport(){this.showingReport=!this.showingReport,this.showingReport&&this.run(e=>this.fetchMonthlyReport(e,this.monthlyReport?.month))}selectReportMonth(e){e.preventDefault();let t=String(new FormData(e.currentTarget).get("report-month"));this.run(s=>this.fetchMonthlyReport(s,t))}reportSection(){let e=new Date,t=_(new Date(e.getFullYear(),e.getMonth()-1,1)).slice(0,7);return r`<section aria-label="${i("Monthly overview",this.language)}">
      <h3>${i("Monthly overview",this.language)}</h3>
      <button ?disabled=${this.busy} aria-expanded=${this.showingReport} @click=${this.toggleReport}>
        ${this.showingReport?i("Close monthly overview",this.language):i("Open monthly overview",this.language)}
      </button>
      ${this.showingReport?r`
        <form class="row" @submit=${this.selectReportMonth}>
          <label>${i("Report month",this.language)} <input type="month" name="report-month" required
            min="1900-01" max=${t} .value=${this.monthlyReport?.month??t}></label>
          <button ?disabled=${this.busy}>${i("View month",this.language)}</button>
        </form>
        ${this.monthlyReport?bt(this.monthlyReport,this.language):c}
      `:c}
    </section>`}async run(e){if(this.busy||!this.current?.user)return;let t=this.generation,s=()=>t===this.generation;this.busy=!0,this.error="";try{await e(s)}catch(n){s()&&(this.error=Jt[n.code??""]??i("The action failed. Refresh the overview and try again.",this.language))}finally{s()&&(this.busy=!1)}}resetExport(){this.exportMessage="",this.exportCursor=void 0,this.exportPart=1}async downloadCsv(){await this.run(async e=>{let t=this.exportCursor,s=await this.request("export_csv",t?{cursor:t}:{});if(!e())return;let n=t||s.cursor?`-deel-${this.exportPart}`:"",l=URL.createObjectURL(new Blob([s.csv],{type:"text/csv;charset=utf-8"})),u=document.createElement("a");u.href=l,u.download=`headache-insights${n}.csv`,u.hidden=!0,this.renderRoot.appendChild(u),u.click(),u.remove(),setTimeout(()=>URL.revokeObjectURL(l),1e3),this.exportCursor=s.cursor??void 0,this.exportPart=s.cursor?this.exportPart+1:1,this.exportMessage=s.count===1?i("Downloaded CSV with 1 record.",this.language):i("Downloaded CSV with {count} records.",this.language,{count:s.count})})}async mutate(e,t={}){await this.run(async s=>{let n=["clear","delete"].includes(e)?t:{...t,timezone:this.zone};try{await this.request(e,n)}catch(l){if(l.code!=="overlap")throw l;if(!s()||!window.confirm(i("This record may overlap another. Save anyway?",this.language)))return;await this.request(e,{...n,allow_overlap:!0})}s()&&(this.editor=void 0,e==="clear"&&(this.importing=!1,this.showingSources=!1,this.monthlyReport=void 0,this.showingReport=!1,this.showingPatterns=!1,this.resetPatternNotice(),this.resetExport()),await this.fetchPage(s))})}editForm(){if(!this.editor)return c;let e=this.editor==="new"?void 0:this.editor;return I(e?.id??"new",r`<headache-attack-wizard .language=${this.language}
      .initialDay=${e?"":this.calendarDay} .episode=${e} .favorites=${this.favorites} .busy=${this.busy}
      @attack-save=${t=>this.mutate(t.detail.action,t.detail.args)}
      @attack-cancel=${()=>{this.editor=void 0}}>
    </headache-attack-wizard>`)}filtersSubmit(e){e.preventDefault();let t=new FormData(e.currentTarget),s=String(t.get("from")),n=String(t.get("until")),l=this.period();(s!==l.from||n!==l.until)&&(this.range=void 0,this.calendarDay="",this.calendarMonth=void 0,this.calendarDays={}),this.filters={from:s,until:n,category:String(t.get("category")).trim()},this.load()}stats(e){let t=(s,n=1,l="")=>{let u=e[s];return u==null?i("Unknown",this.language):(u/n).toLocaleString(f(this.language),{maximumFractionDigits:2})+(l?" "+l:"")};return r`
      <section><h3>${i("Selected period",this.language)}</h3>
        ${e.records?r`<div class="grid">
          <div class="metric" title="${i("Attack starts within the period",this.language)}"><strong>${e.starts}</strong>${i("Recorded starts",this.language)}</div>
          <div class="metric" title="${i("Distinct local calendar days with recorded headache",this.language)}"><strong>${e.days}</strong>${i("Days with records",this.language)}</div>
          <div class="metric" title="${i("Completed attack duration within the period, counting overlap once",this.language)}"><strong>${t("duration_unique",3600,i("hours",this.language))}</strong>${i("Unique duration",this.language)}</div>
          <div class="metric" title="${i("Sum of completed attack duration within the period",this.language)}"><strong>${t("duration_gross",3600,i("hours",this.language))}</strong>${i("Total duration",this.language)}</div>
          <div class="metric" title="${i("Mean and median of entered pain scores, including zero",this.language)}"><strong>${t("pain_mean")} / ${t("pain_median")}</strong>${i("Mean / median pain (",this.language)}${e.pain_n} ${i("of",this.language)} ${e.starts})</div>
          <div class="metric" title="${i("Full duration of completed attacks that started within the period",this.language)}"><strong>${t("duration_mean",3600)} / ${t("duration_median",3600)}</strong>${i("Mean / median duration in hours (",this.language)}${e.closed} ${i("of",this.language)} ${e.starts})</div>
        </div><p class="muted">${e.unknown_duration} ${i("with unknown duration \xB7",this.language)} ${e.active} ${i("ongoing attacks",this.language)}
          ${e.last_start!=null?r` ${i("\xB7 Last start:",this.language)} ${Qt(e.last_start,this.language)}`:c}</p>`:r`<p>${i("There are no records for this period.",this.language)}</p>`}
        <p class="muted">${i("Days without records may be unknown. If the end time is unknown, only the start day counts. Headache Insights provides descriptive diary statistics. Associations may be coincidental. The diary does not diagnose or recommend treatment.",this.language)}</p>
      </section>`}edit(e){this.editor=e,this.favorites=void 0;let t=this.generation;this.request("wizard_favorites",{}).then(s=>{t===this.generation&&this.editor===e&&(this.favorites=s)}).catch(()=>{}),this.updateComplete.then(()=>{this.renderRoot.querySelector("headache-attack-wizard")?.scrollIntoView({block:"nearest"})})}selectRange(e,t){let s=new Date,n=new Date(s.getFullYear(),s.getMonth(),s.getDate()+1,12),l=new Date(n.getFullYear(),n.getMonth()-e,1,12),u=new Date(l.getFullYear(),l.getMonth()+1,0,12).getDate();l.setDate(Math.min(n.getDate(),u)),this.calendarDay="",this.calendarMonth=void 0,this.calendarDays={},this.range=e,this.filters={from:e?_(l):"1900-01-01",until:_(n),category:t},this.load()}renderFilters(){let e=this.period();return r`<form class="row filters" ?hidden=${this.section==="data"} @submit=${this.filtersSubmit}>
      <div class="row ranges" role="group" aria-label=${i("Quick date ranges",this.language)}>
        ${Zt.map(([t,s])=>r`<button type="button" aria-pressed=${this.range===t}
          ?disabled=${this.busy} @click=${n=>{let l=n.currentTarget.form;this.selectRange(t,String(new FormData(l).get("category")).trim())}}>${i(s,this.language)}</button>`)}
      </div>
      <label>${i("From",this.language)} <input type="date" name="from" required .value=${y(e.from)}></label>
      <label>${i("Until (exclusive)",this.language)} <input type="date" name="until" required .value=${y(e.until)}></label>
      <label>Type <input name="category" maxlength="300" .value=${y(e.category)}></label>
      <button ?disabled=${this.busy}>${i("Apply filter",this.language)}</button>
    </form>`}activeCalendarMonth(){return this.calendarMonth??(this.range===0?_(new Date):this.period().from).slice(0,7)}async loadCalendar(){let e=++this.calendarRequest;this.calendarError=!1;try{let t=await this.request("calendar",{month:this.activeCalendarMonth(),timezone:this.zone,category:this.period().category});e===this.calendarRequest&&(this.calendarDays=t)}catch{e===this.calendarRequest&&(this.calendarDays={},this.calendarError=!0)}}selectCalendarDay(e){let t=new Date(e+"T12:00:00");t.setDate(t.getDate()+1),this.calendarDay=e,this.range=void 0,this.calendarMonth=e.slice(0,7),this.filters={from:e,until:_(t),category:this.period().category},this.load()}renderDiary(e){return r`<div class="panel" ?hidden=${this.section!=="diary"}>
      <section class="feature" aria-label="${i("Log attack",this.language)}">
        ${e.active.map(t=>r`<div class="active-attack">
          <strong>${i("Ongoing attack",this.language)}</strong>
          <p>${i("Ongoing",this.language)} ${Math.max(0,Math.floor((this.tick/1e3-t.start)/60))} min</p>
          <div class="row">
            <button class="primary" ?disabled=${this.busy} @click=${()=>this.mutate("stop",{episode_id:t.id,version:t.version})}>${i("End attack",this.language)}</button>
            <button ?disabled=${this.busy} @click=${()=>this.edit(t)}>${i("Edit details",this.language)}</button>
          </div>
        </div>`)}
        <div class="row">
          ${e.active.length?c:r`<button class="primary" ?disabled=${this.busy}
            @click=${()=>this.mutate("start")}>${i("Start headache attack",this.language)}</button>`}
          <button ?disabled=${this.busy} @click=${()=>this.edit("new")}>${i("Log a past attack",this.language)}</button>
        </div>
        ${this.editForm()}
      </section>
      <details class="feature" @toggle=${t=>{this.calendarOpen=t.currentTarget.open,this.calendarOpen&&this.loadCalendar()}}><summary>${i("Calendar",this.language)}</summary>
        ${st(this.activeCalendarMonth(),this.calendarDay,this.calendarDays,this.busy,this.language,t=>{this.calendarMonth=t,this.calendarDays={},this.loadCalendar()},t=>this.selectCalendarDay(t))}
        ${this.calendarError?r`<p role="status">${i("Could not load calendar counts.",this.language)}</p>`:c}}
        ${this.calendarDay?r`<button ?disabled=${this.busy} @click=${()=>this.edit("new")}>
          ${i("Log attack on selected day",this.language)}</button>`:c}
      </details>
      ${pt(e.episodes,e.stats.records??e.episodes.length,e.more,this.busy,t=>this.edit(t),t=>{window.confirm(i("Delete this record?",this.language))&&this.mutate("delete",{episode_id:t.id,version:t.version})},()=>this.load(!0),this.language)}
    </div>`}renderAnalysis(e,t){return r`<div class="panel" ?hidden=${this.section!=="analysis"}>
      <div class="feature">${this.stats(e.stats)}</div>
      ${e.analysis?r`<div class="feature panel">${vt(e.analysis,this.language)}</div>`:this.range===0?r`<p>${i("Choose a shorter date range for period comparison.",this.language)}</p>`:c}
      <section class="feature">
        <h3>${i("Exploratory associations",this.language)}</h3>
        <button aria-expanded=${this.showingPatterns} @click=${()=>{this.showingPatterns=!this.showingPatterns}}>
          ${this.showingPatterns?i("Close associations",this.language):i("View associations",this.language)}</button>
        ${this.showingPatterns?I(t,r`<headache-insights-patterns .language=${this.language} .zone=${this.zone}
          @pattern-alert-settings-changed=${()=>{this.resetPatternNotice(),this.checkPatternNotice()}}
          .request=${(s,n)=>t===this.generation?this.request(s,n):Promise.reject({code:"unauthorized"})}>
        </headache-insights-patterns>`):c}
      </section>
      <div class="feature panel">${this.reportSection()}</div>
      <details class="feature">
        <summary>${i("Consultation summary",this.language)}</summary>
        ${I(t,r`<headache-insights-consult .language=${this.language} .zone=${this.zone}
          .period=${this.range===0?{from:_(new Date).slice(0,7)+"-01",until:this.period().until}:this.period()}
          .request=${s=>t===this.generation?this.request("consult_report",s):Promise.reject({code:"unauthorized"})}>
        </headache-insights-consult>`)}
      </details>
    </div>`}renderData(e){return r`<div class="panel" ?hidden=${this.section!=="data"}>
      <section class="feature">
        <h3>${i("Import and export",this.language)}</h3>
        <div class="row">
          <button aria-expanded=${this.importing} @click=${()=>{this.importing=!this.importing}}>
            ${this.importing?i("Close CSV import",this.language):i("Import CSV",this.language)}</button>
          <button ?disabled=${this.busy} @click=${this.downloadCsv}>
            ${this.exportCursor?i("Download next CSV part",this.language):i("Download my diary as CSV",this.language)}
          </button>
        </div>
        ${this.exportMessage?r`<p role="status">${this.exportMessage}</p>`:c}
        ${this.importing?I(e,r`<headache-csv-import .language=${this.language} .zone=${this.zone}
          .request=${(t,s)=>e===this.generation?this.request(t,s):Promise.reject({code:"unauthorized"})}
          @diary-changed=${()=>{e===this.generation&&this.load()}}>
        </headache-csv-import>`):c}
      </section>
      <section class="feature">
        <h3>${i("Sources",this.language)}</h3>
        <button aria-expanded=${this.showingSources} @click=${()=>{this.showingSources=!this.showingSources}}>
          ${this.showingSources?i("Close my Home Assistant sources",this.language):i("My Home Assistant sources",this.language)}</button>
        ${this.showingSources?I(e,r`<headache-insights-sources .language=${this.language} .states=${this.current?.states}
          .request=${(t,s)=>e===this.generation?this.request(t,s):Promise.reject({code:"unauthorized"})}>
        </headache-insights-sources>`):c}
      </section>
      <details class="feature">
        <summary>Privacy</summary>
        <p>${i("Host administrators and Home Assistant backups can access stored diary data.",this.language)}</p>
        <button ?disabled=${this.busy} @click=${()=>{window.confirm(i("Permanently erase your diary and personal settings?",this.language))&&this.mutate("clear")}}>${i("Erase my diary",this.language)}</button>
      </details>
    </div>`}render(){let e=this.data,t=this.generation;return r`<ha-card>
      <header class="card-header">
        <ha-icon icon="mdi:notebook-outline" aria-hidden="true"></ha-icon><h2>Headache Insights</h2>
      </header>
      ${this.patternNotice?r`<aside class="metric" role="status">
        <strong>${i("Pattern notification \xB7",this.language)} ${this.patternNotice.category}</strong>
        <p>${i("A condition seen more often in your previous records was measured. In both halves of the period, the value before recorded starts was",this.language)}
          ${this.patternNotice.direction==="higher"?i("higher",this.language):i("lower",this.language)}${i(". The analysis includes",this.language)} ${this.patternNotice.cases} ${i("matched starts and",this.language)} ${this.patternNotice.references} ${i("reference windows.",this.language)}</p>
        <p class="muted">${i("The association may be coincidental. This notification does not provide a medical prediction.",this.language)}</p>
        <button @click=${()=>{this.patternNotice=void 0}}>${i("Dismiss notification",this.language)}</button>
      </aside>`:c}
      ${this.error?r`<p role="alert">${i(this.error,this.language)}</p>`:c}
      ${this.busy?r`<p role="status">${i("Working\u2026",this.language)}</p>`:c}
      ${e?r`
        <nav class="sections" aria-label="${i("Card sections",this.language)}">
          ${Xt.map(([s,n,l])=>r`
            <button aria-pressed=${this.section===s} @click=${()=>{this.section=s}}>
              <ha-icon icon=${l} aria-hidden="true"></ha-icon>${i(n,this.language)}
            </button>`)}
        </nav>
        ${this.renderFilters()}
        ${this.renderDiary(e)}
        ${this.renderAnalysis(e,t)}
        ${this.renderData(t)}
      `:r`<button ?disabled=${this.busy} @click=${()=>this.load()}>${i("Load diary",this.language)}</button>`}
    </ha-card>`}};customElements.define("headache-insights-card",Me);var ei=window;(ei.customCards??=[]).push({type:"headache-insights-card",name:"Headache Insights",description:"Your private headache diary and descriptive statistics."});
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/if-defined.js:
lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
lit-html/directives/live.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
