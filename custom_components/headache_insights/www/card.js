var U=globalThis,F=U.ShadowRoot&&(U.ShadyCSS===void 0||U.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ie=Symbol(),ke=new WeakMap,P=class{constructor(s,e,t){if(this._$cssResult$=!0,t!==ie)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=e}get styleSheet(){let s=this.o,e=this.t;if(F&&s===void 0){let t=e!==void 0&&e.length===1;t&&(s=ke.get(e)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),t&&ke.set(e,s))}return s}toString(){return this.cssText}},Se=r=>new P(typeof r=="string"?r:r+"",void 0,ie),f=(r,...s)=>{let e=r.length===1?r[0]:s.reduce((t,i,n)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[n+1],r[0]);return new P(e,r,ie)},je=(r,s)=>{if(F)r.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of s){let t=document.createElement("style"),i=U.litNonce;i!==void 0&&t.setAttribute("nonce",i),t.textContent=e.cssText,r.appendChild(t)}},se=F?r=>r:r=>r instanceof CSSStyleSheet?(s=>{let e="";for(let t of s.cssRules)e+=t.cssText;return Se(e)})(r):r;var{is:lt,defineProperty:dt,getOwnPropertyDescriptor:ct,getOwnPropertyNames:ut,getOwnPropertySymbols:ht,getPrototypeOf:pt}=Object,G=globalThis,Ae=G.trustedTypes,mt=Ae?Ae.emptyScript:"",gt=G.reactiveElementPolyfillSupport,M=(r,s)=>r,re={toAttribute(r,s){switch(s){case Boolean:r=r?mt:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,s){let e=r;switch(s){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},xe=(r,s)=>!lt(r,s),Ee={attribute:!0,type:String,converter:re,reflect:!1,useDefault:!1,hasChanged:xe};Symbol.metadata??=Symbol("metadata"),G.litPropertyMetadata??=new WeakMap;var _=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,e=Ee){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(s,e),!e.noAccessor){let t=Symbol(),i=this.getPropertyDescriptor(s,t,e);i!==void 0&&dt(this.prototype,s,i)}}static getPropertyDescriptor(s,e,t){let{get:i,set:n}=ct(this.prototype,s)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let c=i?.call(this);n?.call(this,o),this.requestUpdate(s,c,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Ee}static _$Ei(){if(this.hasOwnProperty(M("elementProperties")))return;let s=pt(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(M("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(M("properties"))){let e=this.properties,t=[...ut(e),...ht(e)];for(let i of t)this.createProperty(i,e[i])}let s=this[Symbol.metadata];if(s!==null){let e=litPropertyMetadata.get(s);if(e!==void 0)for(let[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let i=this._$Eu(e,t);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let e=[];if(Array.isArray(s)){let t=new Set(s.flat(1/0).reverse());for(let i of t)e.unshift(se(i))}else s!==void 0&&e.push(se(s));return e}static _$Eu(s,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(s.set(t,this[t]),delete this[t]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return je(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,e,t){this._$AK(s,t)}_$ET(s,e){let t=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,t);if(i!==void 0&&t.reflect===!0){let n=(t.converter?.toAttribute!==void 0?t.converter:re).toAttribute(e,t.type);this._$Em=s,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(s,e){let t=this.constructor,i=t._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let n=t.getPropertyOptions(i),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:re;this._$Em=i;let c=o.fromAttribute(e,n.type);this[i]=c??this._$Ej?.get(i)??c,this._$Em=null}}requestUpdate(s,e,t,i=!1,n){if(s!==void 0){let o=this.constructor;if(i===!1&&(n=this[s]),t??=o.getPropertyOptions(s),!((t.hasChanged??xe)(n,e)||t.useDefault&&t.reflect&&n===this._$Ej?.get(s)&&!this.hasAttribute(o._$Eu(s,t))))return;this.C(s,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,e,{useDefault:t,reflect:i,wrapped:n},o){t&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,o??e??this[s]),n!==!0||o!==void 0)||(this._$AL.has(s)||(this.hasUpdated||t||(e=void 0),this._$AL.set(s,e)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[i,n]of t){let{wrapped:o}=n,c=this[i];o!==!0||this._$AL.has(i)||c===void 0||this.C(i,void 0,n,c)}}let s=!1,e=this._$AL;try{s=this.shouldUpdate(e),s?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw s=!1,this._$EM(),t}s&&this._$AE(e)}willUpdate(s){}_$AE(s){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(s){}firstUpdated(s){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[M("elementProperties")]=new Map,_[M("finalized")]=new Map,gt?.({ReactiveElement:_}),(G.reactiveElementVersions??=[]).push("2.1.2");var ae=globalThis,Te=r=>r,K=ae.trustedTypes,Re=K?K.createPolicy("lit-html",{createHTML:r=>r}):void 0,oe="$lit$",w=`lit$${Math.random().toFixed(9).slice(2)}$`,le="?"+w,bt=`<${le}>`,E=document,N=()=>E.createComment(""),H=r=>r===null||typeof r!="object"&&typeof r!="function",de=Array.isArray,Oe=r=>de(r)||typeof r?.[Symbol.iterator]=="function",ne=`[ 	
\f\r]`,O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ce=/-->/g,De=/>/g,j=RegExp(`>|${ne}(?:([^\\s"'>=/]+)(${ne}*=${ne}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ze=/'/g,Pe=/"/g,Ne=/^(?:script|style|textarea|title)$/i,ce=r=>(s,...e)=>({_$litType$:r,strings:s,values:e}),a=ce(1),Kt=ce(2),Wt=ce(3),$=Symbol.for("lit-noChange"),l=Symbol.for("lit-nothing"),Me=new WeakMap,A=E.createTreeWalker(E,129);function He(r,s){if(!de(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Re!==void 0?Re.createHTML(s):s}var Le=(r,s)=>{let e=r.length-1,t=[],i,n=s===2?"<svg>":s===3?"<math>":"",o=O;for(let c=0;c<e;c++){let d=r[c],u,h,p=-1,g=0;for(;g<d.length&&(o.lastIndex=g,h=o.exec(d),h!==null);)g=o.lastIndex,o===O?h[1]==="!--"?o=Ce:h[1]!==void 0?o=De:h[2]!==void 0?(Ne.test(h[2])&&(i=RegExp("</"+h[2],"g")),o=j):h[3]!==void 0&&(o=j):o===j?h[0]===">"?(o=i??O,p=-1):h[1]===void 0?p=-2:(p=o.lastIndex-h[2].length,u=h[1],o=h[3]===void 0?j:h[3]==='"'?Pe:ze):o===Pe||o===ze?o=j:o===Ce||o===De?o=O:(o=j,i=void 0);let y=o===j&&r[c+1].startsWith("/>")?" ":"";n+=o===O?d+bt:p>=0?(t.push(u),d.slice(0,p)+oe+d.slice(p)+w+y):d+w+(p===-2?c:y)}return[He(r,n+(r[e]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),t]},L=class r{constructor({strings:s,_$litType$:e},t){let i;this.parts=[];let n=0,o=0,c=s.length-1,d=this.parts,[u,h]=Le(s,e);if(this.el=r.createElement(u,t),A.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=A.nextNode())!==null&&d.length<c;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(oe)){let g=h[o++],y=i.getAttribute(p).split(w),C=/([.?@])?(.*)/.exec(g);d.push({type:1,index:n,name:C[2],strings:y,ctor:C[1]==="."?Z:C[1]==="?"?J:C[1]==="@"?Y:T}),i.removeAttribute(p)}else p.startsWith(w)&&(d.push({type:6,index:n}),i.removeAttribute(p));if(Ne.test(i.tagName)){let p=i.textContent.split(w),g=p.length-1;if(g>0){i.textContent=K?K.emptyScript:"";for(let y=0;y<g;y++)i.append(p[y],N()),A.nextNode(),d.push({type:2,index:++n});i.append(p[g],N())}}}else if(i.nodeType===8)if(i.data===le)d.push({type:2,index:n});else{let p=-1;for(;(p=i.data.indexOf(w,p+1))!==-1;)d.push({type:7,index:n}),p+=w.length-1}n++}}static createElement(s,e){let t=E.createElement("template");return t.innerHTML=s,t}};function x(r,s,e=r,t){if(s===$)return s;let i=t!==void 0?e._$Co?.[t]:e._$Cl,n=H(s)?void 0:s._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(r),i._$AT(r,e,t)),t!==void 0?(e._$Co??=[])[t]=i:e._$Cl=i),i!==void 0&&(s=x(r,i._$AS(r,s.values),i,t)),s}var W=class{constructor(s,e){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:e},parts:t}=this._$AD,i=(s?.creationScope??E).importNode(e,!0);A.currentNode=i;let n=A.nextNode(),o=0,c=0,d=t[0];for(;d!==void 0;){if(o===d.index){let u;d.type===2?u=new D(n,n.nextSibling,this,s):d.type===1?u=new d.ctor(n,d.name,d.strings,this,s):d.type===6&&(u=new Q(n,this,s)),this._$AV.push(u),d=t[++c]}o!==d?.index&&(n=A.nextNode(),o++)}return A.currentNode=E,i}p(s){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(s,t,e),e+=t.strings.length-2):t._$AI(s[e])),e++}},D=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,e,t,i){this.type=2,this._$AH=l,this._$AN=void 0,this._$AA=s,this._$AB=e,this._$AM=t,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,e=this._$AM;return e!==void 0&&s?.nodeType===11&&(s=e.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,e=this){s=x(this,s,e),H(s)?s===l||s==null||s===""?(this._$AH!==l&&this._$AR(),this._$AH=l):s!==this._$AH&&s!==$&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):Oe(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==l&&H(this._$AH)?this._$AA.nextSibling.data=s:this.T(E.createTextNode(s)),this._$AH=s}$(s){let{values:e,_$litType$:t}=s,i=typeof t=="number"?this._$AC(s):(t.el===void 0&&(t.el=L.createElement(He(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===i)this._$AH.p(e);else{let n=new W(i,this),o=n.u(this.options);n.p(e),this.T(o),this._$AH=n}}_$AC(s){let e=Me.get(s.strings);return e===void 0&&Me.set(s.strings,e=new L(s)),e}k(s){de(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,i=0;for(let n of s)i===e.length?e.push(t=new r(this.O(N()),this.O(N()),this,this.options)):t=e[i],t._$AI(n),i++;i<e.length&&(this._$AR(t&&t._$AB.nextSibling,i),e.length=i)}_$AR(s=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);s!==this._$AB;){let t=Te(s).nextSibling;Te(s).remove(),s=t}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},T=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,e,t,i,n){this.type=1,this._$AH=l,this._$AN=void 0,this.element=s,this.name=e,this._$AM=i,this.options=n,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=l}_$AI(s,e=this,t,i){let n=this.strings,o=!1;if(n===void 0)s=x(this,s,e,0),o=!H(s)||s!==this._$AH&&s!==$,o&&(this._$AH=s);else{let c=s,d,u;for(s=n[0],d=0;d<n.length-1;d++)u=x(this,c[t+d],e,d),u===$&&(u=this._$AH[d]),o||=!H(u)||u!==this._$AH[d],u===l?s=l:s!==l&&(s+=(u??"")+n[d+1]),this._$AH[d]=u}o&&!i&&this.j(s)}j(s){s===l?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},Z=class extends T{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===l?void 0:s}},J=class extends T{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==l)}},Y=class extends T{constructor(s,e,t,i,n){super(s,e,t,i,n),this.type=5}_$AI(s,e=this){if((s=x(this,s,e,0)??l)===$)return;let t=this._$AH,i=s===l&&t!==l||s.capture!==t.capture||s.once!==t.once||s.passive!==t.passive,n=s!==l&&(t===l||i);i&&this.element.removeEventListener(this.name,this,t),n&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},Q=class{constructor(s,e,t){this.element=s,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(s){x(this,s)}},Ve={M:oe,P:w,A:le,C:1,L:Le,R:W,D:Oe,V:x,I:D,H:T,N:J,U:Y,B:Z,F:Q},vt=ae.litHtmlPolyfillSupport;vt?.(L,D),(ae.litHtmlVersions??=[]).push("3.3.3");var qe=(r,s,e)=>{let t=e?.renderBefore??s,i=t._$litPart$;if(i===void 0){let n=e?.renderBefore??null;t._$litPart$=i=new D(s.insertBefore(N(),n),n,void 0,e??{})}return i._$AI(r),i};var ue=globalThis,b=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=qe(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return $}};b._$litElement$=!0,b.finalized=!0,ue.litElementHydrateSupport?.({LitElement:b});var ft=ue.litElementPolyfillSupport;ft?.({LitElement:b});(ue.litElementVersions??=[]).push("4.2.2");var k={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},z=r=>(...s)=>({_$litDirective$:r,values:s}),S=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,e,t){this._$Ct=s,this._$AM=e,this._$Ci=t}_$AS(s,e){return this.update(s,e)}update(s,e){return this.render(...e)}};var{I:di}=Ve;var Be=r=>r.strings===void 0;var $t={},X=(r,s=$t)=>r._$AH=s;var V=z(class extends S{constructor(){super(...arguments),this.key=l}render(r,s){return this.key=r,s}update(r,[s,e]){return s!==this.key&&(X(r),this.key=s),e}});var v=z(class extends S{constructor(r){if(super(r),r.type!==k.PROPERTY&&r.type!==k.ATTRIBUTE&&r.type!==k.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Be(r))throw Error("`live` bindings can only contain a single expression")}render(r){return r}update(r,[s]){if(s===$||s===l)return s;let e=r.element,t=r.name;if(r.type===k.PROPERTY){if(s===e[t])return $}else if(r.type===k.BOOLEAN_ATTRIBUTE){if(!!s===e.hasAttribute(t))return $}else if(r.type===k.ATTRIBUTE&&e.getAttribute(t)===s+"")return $;return X(r),s}});var yt=192*1024,_t={start:"Start (verplicht)",start_time:"Starttijd apart",start_offset:"Startoffset (minuten of +uu:mm)",end:"Einde",end_time:"Eindtijd apart",end_offset:"Eindoffset (minuten of +uu:mm)",duration:"Duur",pain:"Pijnscore",category:"Zelfgerapporteerd type",location:"Pijnlocatie",symptoms:"Symptomen",prodrome:"Voorafgaande verschijnselen",factors:"Vermoedelijke factoren",impact:"Activiteit of impact",medication:"Gemelde medicatie",relief:"Ervaren verlichting",notes:"Notitie",record_id:"Stabiele bronrecord-ID",timezone:"Tijdzone per rij"},Ie={start:"Meettijdstip (verplicht)",start_time:"Tijd apart",start_offset:"UTC-offset (minuten of +uu:mm)",source:"Bronkolom",quality:"Kwaliteit (optioneel)"},wt={...Ie,metric:"Meetcategorie",value:"Meetwaarde",unit:"Eenheid"},kt=new Set(["location","symptoms","prodrome","factors","impact","medication","relief"]),R={new:"Nieuw",duplicate:"Dubbel",invalid:"Ongeldig",conflict:"Conflict",removed:"Eerder verwijderd",update:"Bestaande registratie bijwerken",skip:"Overslaan",measurement_source_required:"Koppel een bronkolom of vul een vaste bronnaam in.",measurement_columns_required:"Koppel de waarde en kies een meetcategorie en eenheid.",measurement_wide_columns:"Kies per meetkolom een verschillende kolom en categorie. Vul ook de eenheid in.",measurement_metadata:"Bron, meetcategorie of eenheid ontbreekt of is te lang.",measurement_invalid_value:"De waarde is geen geldig eindig getal.",measurement_future:"Het meettijdstip ligt in de toekomst.",measurement_limit:"Kies maximaal 4000 metingen per bestand.",measurement_in_file_conflict:"Dezelfde bron, categorie en tijd staan met verschillende gegevens in het bestand.",measurement_existing_conflict:"Er staat al een andere meting voor deze bron, categorie en tijd.",csv_size:"Kies een CSV van maximaal 192 KiB.",csv_encoding:"De tekstcodering klopt niet. Kies de codering van je bestand.",csv_limits:"De CSV overschrijdt de limiet voor rijen, kolommen of veldlengte.",csv_malformed:"De CSV bevat een onjuist geciteerd veld.",csv_open_headers:"De kolommen horen niet bij Headache Insights v1. Kies anders Generieke CSV.",csv_header:"De gekozen headerregel is niet gevonden.",csv_empty:"Er zijn geen gegevensrijen.",csv_data_start:"De eerste gegevensregel moet na de headerregel komen.",csv_headers_changed:"De kolommen zijn veranderd. Controleer en koppel ze opnieuw.",csv_mapping_start:"Koppel een kolom aan Start.",csv_mapping_column:"Een gekoppelde kolom ontbreekt.",csv_missing_start:"Begintijd ontbreekt.",csv_incomplete_end:"Einddatum ontbreekt.",csv_invalid_duration:"Duur past niet bij de gekozen eenheid of notatie.",csv_duration_conflict:"Eindtijd en duur spreken elkaar tegen.",csv_invalid_offset:"Gebruik offsetminuten of een offset zoals +02:00.",csv_offset_conflict:"De tijdstempel heeft een andere offset dan de offsetkolom.",csv_row_width:"Aantal velden wijkt af van de header.",csv_field_length:"Een gekoppeld veld is te lang.",csv_in_file_duplicate:"Identieke rij in deze CSV.",csv_existing_duplicate:"Al eerder geregistreerd.",csv_previously_deleted:"Een eerdere registratie is verwijderd.",csv_possible_match:"De tijd of bronrecord-ID komt overeen met een andere registratie.",csv_in_file_source:"Dezelfde bronrecord-ID staat meermaals in deze CSV. Corrigeer of splits het bestand.",csv_preview_changed:"Het dagboek of de invoer is veranderd. Maak opnieuw een preview.",csv_multiple_updates:"Meerdere rijen werken dezelfde registratie bij. Kies \xE9\xE9n update.",invalid_time:"Datum of tijd past niet bij het gekozen formaat.",invalid_interval:"Controleer de volgorde en datum van de tijden.",ambiguous_local_time:"Lokale tijd is dubbelzinnig of bestaat niet. Gebruik een offset of kies expliciet bij de instellingen.",invalid_pain:"Pijnscore past niet bij de gekozen schaal.",invalid_timezone:"Gebruik een IANA-tijdzone zoals Europe/Amsterdam."};function ee(r,s){if(s==null)return new Date(r*1e3).toLocaleString();let e=new Date((r+s*60)*1e3).toLocaleString(void 0,{timeZone:"UTC"}),t=Math.abs(s),i=String(Math.floor(t/60)).padStart(2,"0"),n=String(t%60).padStart(2,"0");return`${e} \xB7 UTC${s<0?"-":"+"}${i}:${n}`}var he=class extends b{constructor(){super(...arguments);this.zone="UTC";this.busy=!1;this.message="";this.file="";this.fileName="";this.rules={encoding:"utf-8-sig",preset:"migraine_buddy",timezone:"",date_format:"iso",duration_unit:"minutes",decimal:".",dst:"reject",pain_scale:10,missing:[],tag_separator:"",mapping:{}};this.corrections={};this.decisions={};this.dirty=!1;this.page=0;this.batches=[];this.profiles=[];this.selectedProfile=""}static{this.properties={request:{attribute:!1},zone:{attribute:!1},busy:{state:!0},message:{state:!0},rules:{state:!0},inspection:{state:!0},preview:{state:!0},batches:{state:!0},profiles:{state:!0},selectedProfile:{state:!0},page:{state:!0},storedObservations:{state:!0},dirty:{state:!0},decisions:{state:!0},fileName:{state:!0}}}static{this.styles=f`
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
  `}connectedCallback(){super.connectedCallback(),this.run(async()=>this.refreshLists())}send(e,t={}){return this.request("import_"+e,t)}async run(e){if(!(this.busy||!this.request)){this.busy=!0,this.message="";try{await e()}catch(t){this.message=R[t.code??""]??"De importactie is niet uitgevoerd."}finally{this.busy=!1}}}fileArgs(){let{timezone:e,...t}=this.rules;return{file:this.file,rules:{...t,timezone:e||this.zone}}}changeRules(e,t=!1){if(this.rules={...this.rules,...e},this.dirty=!0,t){this.inspection=void 0,this.preview=void 0,this.corrections={},this.selectedProfile="";let{signature:i,...n}=this.rules;this.rules={...n,mapping:{},wide_columns:[]}}}chooseFile(e){let t=e.target.files?.[0];this.file="",this.fileName="",this.changeRules({delimiter:void 0,header:void 0,data_start:void 0,...this.inspection?.preset==="headache_insights_v1"?{preset:"migraine_buddy"}:{}},!0),t&&this.run(async()=>{if(!t.size||t.size>yt){this.message=R.csv_size;return}let i=new Uint8Array(await t.arrayBuffer()),n="";for(let o of i)n+=String.fromCharCode(o);this.file=btoa(n),this.fileName=t.name,await this.inspectFile()})}changeTarget(e){this.changeRules({delimiter:void 0,header:void 0,data_start:void 0,...e},!0),this.file&&this.run(()=>this.inspectFile())}async inspectFile(){let e=await this.send("inspect",this.fileArgs());this.inspection=e,this.changeRules({delimiter:e.delimiter,header:e.header,data_start:e.data_start,signature:e.signature,mapping:e.mapping,date_format:e.date_format,preset:e.preset,...e.preset==="migraine_buddy"?{duration_unit:"hours_minutes",decimal:e.date_format==="dmy_dash_short"?",":"."}:this.rules.preset==="migraine_buddy"?{duration_unit:"minutes",decimal:"."}:{}})}async refreshLists(){[this.batches,this.profiles]=await Promise.all([this.send("batches"),this.send("mapping_list")])}async loadProfile(e){let t=await this.send("mapping_read",{name:e});if(t.signature!==this.inspection?.signature||(t.rules.target??"episodes")!==(this.rules.target??"episodes")||this.rules.target==="observations"&&(t.rules.layout??"long")!==(this.rules.layout??"long")){this.message=R.csv_headers_changed;return}let{delimiter:i,header:n,data_start:o}=this.inspection;this.rules={...t.rules,delimiter:i,header:n,data_start:o},this.selectedProfile=e,this.dirty=!0,this.preview=void 0,this.corrections={}}saveProfile(){let e=window.prompt("Naam van het importprofiel",this.selectedProfile)?.trim();!e||e.length>60||this.profiles.some(t=>t.name===e)&&!window.confirm("Dit importprofiel overschrijven?")||this.run(async()=>{await this.send("mapping_save",{...this.fileArgs(),name:e}),this.selectedProfile=e,await this.refreshLists(),this.message="Importprofiel opgeslagen."})}async makePreview(){this.preview=await this.send("preview",{...this.fileArgs(),corrections:this.corrections}),this.dirty=!1,this.decisions={},this.page=0}selectedCount(e){return e.rows.filter(t=>(this.decisions[t.key??t.row]??(t.status==="new"?"new":"skip"))!=="skip").length}async commit(){if(!this.preview||this.dirty)return;let e=this.selectedCount(this.preview);if(!e||!window.confirm(`${e} geselecteerde ${this.rules.target==="observations"?"metingen":"rijen"} verwerken? Alle overige rijen worden overgeslagen.`))return;let t=await this.send("commit",{...this.fileArgs(),corrections:this.corrections,decisions:this.decisions,token:this.preview.token,confirmed:!0});this.preview=void 0,this.corrections={},t.target==="observations"?await this.refreshObservations():this.dispatchEvent(new Event("diary-changed")),await this.refreshLists(),this.message=`${t.created} toegevoegd, ${t.updated} bijgewerkt, ${t.skipped} overgeslagen.`}async refreshObservations(){this.storedObservations=await this.send("observations")}async rollback(e){let t=e.batch_id;if(!window.confirm("De wijzigingen uit deze batch terugdraaien?"))return;let i=await this.send("rollback",{batch_id:t,confirmed:!0});if(i.conflicts.length){this.message=`${i.conflicts.length} metingen of registraties zijn later gewijzigd of verwijderd. De batch is niet teruggedraaid.`;return}this.dirty=!0,e.target==="observations"?await this.refreshObservations():this.dispatchEvent(new Event("diary-changed")),await this.refreshLists(),this.message=i.undone===1?"1 wijziging teruggedraaid.":`${i.undone} wijzigingen teruggedraaid.`}select(e,t,i,n){return a`<label>${e}<select @change=${o=>n(o.target.value)}>
      ${t.map(([o,c])=>a`<option value=${o} .selected=${v(o===i)}>${c}</option>`)}
    </select></label>`}input(e,t,i,n="text"){return a`<label>${e}<input type=${n} .value=${v(String(t))}
      @change=${o=>i(o.target.value)}></label>`}parsing(){let e=this.rules;return a`
      <div class="grid">
        ${this.select("Importtype",[["episodes","Hoofdpijnaanvallen"],["observations","Historische sensormetingen"]],e.target??"episodes",t=>this.changeTarget({target:t,preset:t==="episodes"?"migraine_buddy":"generic"}))}
        ${e.target==="observations"?this.select("Indeling",[["long","Long-form (\xE9\xE9n meting per rij)"],["wide","Wide-form (meerdere meetkolommen)"]],e.layout??"long",t=>this.changeTarget({layout:t})):this.select("Preset",[["generic","Generieke CSV"],["migraine_buddy","Migraine Buddy (NL/EN)"],["headache_insights_v1","Headache Insights v1"]],e.preset,t=>this.changeRules({preset:t,header:void 0,data_start:void 0,delimiter:void 0,duration_unit:t==="migraine_buddy"?"hours_minutes":"minutes",decimal:"."},!0))}
        ${this.select("Tekstcodering",[["utf-8-sig","UTF-8"],["cp1252","Windows-1252"],["iso-8859-1","ISO-8859-1"]],e.encoding,t=>this.changeRules({encoding:t},!0))}
        ${this.select("Scheidingsteken",[["","Automatisch"],[",","Komma"],[";","Puntkomma"],["	","Tab"]],e.delimiter??"",t=>this.changeRules({delimiter:t||void 0,header:void 0,data_start:void 0},!0))}
        ${this.input("Headerregel",e.header??"",t=>this.changeRules({header:t?Number(t):void 0,data_start:void 0},!0),"number")}
        ${this.input("Eerste gegevensregel",e.data_start??"",t=>this.changeRules({data_start:t?Number(t):void 0},!0),"number")}
      </div>
      <button ?disabled=${!this.file} @click=${()=>this.run(()=>this.inspectFile())}>CSV lezen</button>`}mappingEditor(e){let t=this.rules,i=t.target==="observations",n=i&&t.layout==="wide",o=i?n?Ie:wt:_t,c=e.headers.map((d,u)=>[String(u),`${u+1}. ${d||"(lege header)"}`]);return a`<section>
      <h4>Kolommen koppelen</h4>
      <details><summary>Voorbeeld uit het bestand</summary>
        ${e.sample.map(d=>a`<p>Rij ${d.row} · ${d.cells.join(" | ")}</p>`)}
      </details>
      <div class="row">
        ${this.select("Opgeslagen profiel",[["","Kies een passend profiel"],...this.profiles.filter(d=>d.signature===e.signature&&d.target===(t.target??"episodes")&&(!i||d.layout===(t.layout??"long"))).map(({name:d})=>[d,d])],this.selectedProfile,d=>{d?this.run(()=>this.loadProfile(d)):this.selectedProfile=""})}
        <button @click=${this.saveProfile}>Profiel opslaan / dupliceren</button>
      </div>
      <div class="grid">
        ${Object.entries(o).map(([d,u])=>{let h=t.mapping[d];return kt.has(d)?a`<label>${u}<select multiple size="3"
            @change=${p=>{let g={...t.mapping},y=Array.from(p.target.selectedOptions,C=>Number(C.value));y.length?g[d]=y:delete g[d],this.changeRules({mapping:g})}}>
            ${c.map(([p,g])=>a`<option value=${p}
              .selected=${v((Array.isArray(h)?h:[h]).includes(Number(p)))}>${g}</option>`)}
          </select></label>`:this.select(u,[["","Overslaan"],...c],String(h??""),p=>{let g={...t.mapping};p?g[d]=Number(p):delete g[d],this.changeRules({mapping:g})})})}
      </div>
      ${i?this.sensorMapping(n,c):l}
      <details><summary>Datums, getallen en labels</summary><div class="grid">
        ${this.select("Datumformaat",[["iso","ISO 8601"],["dmy_dash_short","d-m-jj uu:mm"],["dmy_slash","d/m/jjjj uu:mm"],["dmy_dash","d-m-jjjj uu:mm"],["mdy_slash","m/d/jjjj uu:mm"],["mdy_slash_short","m/d/jj uu:mm"],["mdy_ampm","m/d/jjjj u:mm AM/PM"]],t.date_format,d=>this.changeRules({date_format:d}))}
        ${i?l:this.select("Duureenheid",[["minutes","Minuten"],["hours","Uren"],["hh:mm","uu:mm"],["hours_minutes","3h 33m"]],t.duration_unit,d=>this.changeRules({duration_unit:d}))}
        ${this.select("Decimaalteken",[[".","Punt"],[",","Komma"]],t.decimal,d=>this.changeRules({decimal:d}))}
        ${this.input("Tijdzone",t.timezone||this.zone,d=>this.changeRules({timezone:d}))}
        ${this.select("Dubbele lokale tijd",[["reject","Vraag correctie"],["earlier","Eerste voorkomen"],["later","Tweede voorkomen"]],t.dst,d=>this.changeRules({dst:d}))}
        ${i?l:this.input("Maximum bronschaal pijn (1\u2013100)",t.pain_scale,d=>this.changeRules({pain_scale:Number(d)}),"number")}
        ${i?l:this.input("Labels scheiden op",t.tag_separator,d=>this.changeRules({tag_separator:d}))}
        ${this.input("Onbekende waarden (;-gescheiden)",t.missing.join(";"),d=>this.changeRules({missing:d.split(";").map(u=>u.trim()).filter(Boolean)}))}
        ${i?l:this.input("Type-aliases (oud=nieuw; oud=nieuw)",Object.entries(t.category_aliases??{}).map(([d,u])=>`${d}=${u}`).join("; "),d=>this.changeRules({category_aliases:Object.fromEntries(d.split(";").map(u=>u.split("=",2).map(h=>h.trim())).filter(([u,h])=>u&&h))}))}
        ${i?l:this.input("Bronnaam voor stabiele record-ID\u2019s",t.source??"",d=>this.changeRules({source:d.trim()||void 0}))}
      </div></details>
      <button @click=${()=>this.run(()=>this.makePreview())}>Importpreview maken</button>
    </section>`}sensorMapping(e,t){let i=this.rules.observation_defaults??{},n=this.rules.wide_columns??[],o=(d,u)=>this.input(d,i[u]??"",h=>this.changeRules({observation_defaults:{...i,[u]:h.trim()}})),c=(d,u)=>this.changeRules({wide_columns:n.map((h,p)=>p===d?{...h,...u}:h)});return a`<section>
      <div class="grid">
        ${o("Vaste bronnaam","source")}
        ${e?l:a`${o("Vaste meetcategorie","metric")}${o("Vaste eenheid","unit")}`}
      </div>
      ${e?a`<h4>Meetkolommen</h4>
        ${n.map((d,u)=>a`<div class="grid">
          ${this.select(`Meetkolom ${u+1}`,[["","Kies kolom"],...t],d.column<0?"":String(d.column),h=>c(u,{column:h?Number(h):-1}))}
          ${this.input(`Meetcategorie ${u+1}`,d.metric,h=>c(u,{metric:h}))}
          ${this.input(`Eenheid ${u+1}`,d.unit,h=>c(u,{unit:h}))}
          <button @click=${()=>this.changeRules({wide_columns:n.filter((h,p)=>p!==u)})}>
            Meetkolom ${u+1} verwijderen</button>
        </div>`)}
        <button ?disabled=${n.length>=8} @click=${()=>this.changeRules({wide_columns:[...n,{column:-1,metric:"",unit:""}]})}>Meetkolom toevoegen</button>`:l}
    </section>`}observationText(e){return a`${ee(e.measured_at,e.offset_minutes)} · ${e.source} · ${e.metric}
      · ${e.value==null?"Onbekende waarde":e.value.toLocaleString()} ${e.unit}
      ${e.quality?a` · kwaliteit: ${e.quality}`:l}`}previewRow(e){let t=this.inspection;return a`<article>
      <strong>Rij ${e.row}${e.column===void 0?"":` \xB7 kolom ${e.column+1}`} · ${R[e.status]}</strong>
      ${e.observation?a`<p>${this.observationText(e.observation)}</p>`:l}
      ${e.previous_observation?a`<p>Bestaande meting · ${this.observationText(e.previous_observation)}</p>`:l}
      ${e.reason?a`<p>${R[e.reason]??e.reason}</p>`:l}
      ${e.record?a`<p>${ee(e.record.start,e.record.offset_minutes)}
        · ${e.record.end==null?"Duur onbekend":ee(e.record.end,e.record.end_offset_minutes)}
        · Pijnscore ${e.record.pain??"onbekend"} · ${e.record.category||"Type onbekend"}</p>`:l}
      ${e.target?a`<p>Mogelijke match · ${ee(e.target.start,e.target.offset_minutes)}
        · Pijnscore ${e.target.pain??"onbekend"} · ${e.target.category||"Type onbekend"}</p>`:l}
      ${e.status==="new"||e.choices?this.select("Actie",(e.choices??["new","skip"]).map(i=>[i,i==="new"?"Als nieuw toevoegen":i==="update"&&e.observation?"Bestaande meting bijwerken":R[i]]),this.decisions[e.key??e.row]??(e.status==="new"?"new":"skip"),i=>{this.decisions={...this.decisions,[e.key??e.row]:i}}):l}
      <details><summary>Bronwaarden bekijken of corrigeren</summary>
        ${Object.entries(e.original).map(([i,n])=>this.input(`${Number(i)+1}. ${t.headers[Number(i)]}`,this.corrections[e.row]?.[i]??n,o=>{let c=this.corrections[e.row]??{};this.corrections={...this.corrections,[e.row]:{...c,[i]:o}},this.dirty=!0}))}
      </details>
    </article>`}render(){let e=this.preview,t=e?this.selectedCount(e):0;return a`<section>
      <h3>CSV-import</h3>
      <p>Maximaal 192 KiB, 1000 gegevensrijen en 64 kolommen. Rijnummers tellen CSV-records, ook bij geciteerde regeleinden.</p>
      ${this.message?a`<p role="status">${this.message}</p>`:l}
      ${this.busy?a`<p role="status">Bezig…</p>`:l}
      <fieldset ?disabled=${this.busy}>
        <legend>Bestand en instellingen</legend>
        <label>CSV-bestand <input type="file" accept=".csv,.tsv,text/csv,text/tab-separated-values"
          @change=${this.chooseFile}></label>
        ${this.fileName?a`<p>${this.fileName}</p>`:l}
        ${this.parsing()}
        ${this.inspection?this.mappingEditor(this.inspection):l}
        ${e&&this.inspection?a`<section><h4>Preview</h4>
          <p>${Object.entries(e.counts).map(([i,n])=>`${R[i]} ${n}`).join(" \xB7 ")}</p>
          ${this.dirty?a`<p>Maak een nieuwe preview na je wijzigingen.</p>`:l}
          ${!this.dirty&&!t?a`<p>Geen rijen geselecteerd om te verwerken.</p>`:l}
          ${e.rows.slice(this.page*20,(this.page+1)*20).map(i=>this.previewRow(i))}
          <div class="row">
            <button ?disabled=${!this.page} @click=${()=>this.page--}>Vorige rijen</button>
            <span>Pagina ${this.page+1} van ${Math.ceil(e.rows.length/20)}</span>
            <button ?disabled=${(this.page+1)*20>=e.rows.length} @click=${()=>this.page++}>Volgende rijen</button>
            <button ?disabled=${this.dirty||!t} @click=${()=>this.run(()=>this.commit())}>Geselecteerde rijen verwerken</button>
          </div>
        </section>`:l}
        <details><summary>Importprofielen beheren</summary>
          ${this.profiles.map(({name:i})=>a`<p>${i} <button @click=${()=>{window.confirm("Dit importprofiel verwijderen?")&&this.run(async()=>{await this.send("mapping_delete",{name:i}),i===this.selectedProfile&&(this.selectedProfile=""),await this.refreshLists()})}}>Verwijderen</button></p>`)}
        </details>
        <details><summary>Opgeslagen CSV-metingen</summary>
          <button @click=${()=>this.run(()=>this.refreshObservations())}>CSV-metingen laden</button>
          ${this.storedObservations?a`
            ${this.storedObservations.groups.length?a`<ul>
              ${this.storedObservations.groups.map(i=>a`<li>${i.source} · ${i.metric} · ${i.unit}
                · ${i.known} van ${i.count} waarden bekend
                · ${new Date(i.first*1e3).toLocaleString()} tot ${new Date(i.last*1e3).toLocaleString()}</li>`)}
            </ul><details><summary>Laatste ${this.storedObservations.rows.length} CSV-metingen</summary>
              <ul>${this.storedObservations.rows.map(i=>a`<li>${this.observationText(i)}</li>`)}</ul>
            </details>`:a`<p>Er zijn geen CSV-metingen opgeslagen.</p>`}
          `:l}
        </details>
        <details><summary>Eerdere batches</summary>
          ${this.batches.map(i=>a`<p>${new Date(i.created_at*1e3).toLocaleString()}
            · ${i.target==="observations"?"Sensormetingen":"Hoofdpijnaanvallen"} · ${i.created} toegevoegd · ${i.updated} bijgewerkt
            <button @click=${()=>this.run(()=>this.rollback(i))}>Terugdraaien</button></p>`)}
        </details>
      </fieldset>
    </section>`}};customElements.define("headache-csv-import",he);function Ue(r){let s=new Date;return s.setDate(s.getDate()+r),new Date(s.getTime()-s.getTimezoneOffset()*6e4).toISOString().slice(0,10)}var pe=r=>new Date(r*1e3).toLocaleString(),St=()=>({entity_id:"",attribute:"",category:"",unit:"",stale_minutes:180,enabled:!0,collect:!1}),jt={ok:"Beschikbaar",missing:"Geen actuele waarde",unavailable:"Niet beschikbaar",unknown:"Onbekende waarde",non_numeric:"Geen numerieke waarde",stale:"Verouderd",unit_mismatch:"Eenheid gewijzigd of wijkt af",forbidden:"Leesrecht ontbreekt",disabled:"Uitgeschakeld"},At={source_forbidden:"Je hebt geen leesrecht voor deze entiteit.",source_non_numeric:"Kies een numerieke sensorwaarde of een numeriek attribuut.",source_unit_mismatch:"De opgegeven eenheid komt niet overeen met de gemelde eenheid.",source_duplicate:"Deze entiteit en dit veld zijn al aan dezelfde categorie gekoppeld.",source_missing:"Deze entiteit staat niet meer in Home Assistant. Kies een beschikbare entiteit.",source_limit:"Je kunt maximaal 32 bronnen koppelen.",history_disabled:"Schakel de bron in om Recorder-historie op te halen.",history_recorder_unavailable:"Recorder is uitgeschakeld, nog niet klaar of tijdelijk onbereikbaar.",history_period:"Kies een geldige periode van maximaal 31 dagen.",history_source_changed:"De bron is intussen gewijzigd. Open de historie opnieuw.",history_busy:"Er loopt al een Recorder-import voor jouw account.",history_too_many_rows:"Deze periode heeft te veel Recorder-rijen. Kies een kortere periode.",not_found:"Deze bron bestaat niet meer. Vernieuw het overzicht."},me=class extends b{constructor(){super(...arguments);this.configs=[];this.entities=[];this.more=!1;this.busy=!1;this.error="";this.message="";this.revision=0}static{this.properties={request:{attribute:!1},states:{attribute:!1,noAccessor:!0},configs:{state:!0},draft:{state:!0},busy:{state:!0},error:{state:!0},message:{state:!0},entities:{state:!0},more:{state:!0},current:{state:!0},historySource:{state:!0},history:{state:!0}}}static{this.styles=f`
    section, article, form { margin: 1rem 0; }
    article { border-top: 1px solid var(--divider-color); padding-top: .75rem; overflow-wrap: anywhere; }
    .row { display: flex; flex-wrap: wrap; align-items: end; gap: .5rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: .65rem; }
    label { display: grid; gap: .25rem; }
    .check { display: flex; align-items: center; gap: .5rem; }
    input, select, button { font: inherit; color: inherit; min-width: 0; padding: .55rem;
      border-radius: .5rem; border: 1px solid var(--divider-color); background: var(--card-background-color); }
    button { min-height: 44px; cursor: pointer; }
    button:disabled { opacity: .6; cursor: default; }
    ul { padding-inline-start: 1.25rem; }
    .muted { color: var(--secondary-text-color); }
  `}set states(e){let t=this.previousStates;this.previousStates=e,!(!t||!e||t===e||!this.isConnected)&&this.configs.some(({enabled:i,entity_id:n})=>i&&t[n]!==e[n])&&this.scheduleRefresh()}connectedCallback(){super.connectedCallback(),this.run(()=>this.reload())}disconnectedCallback(){clearTimeout(this.refreshTimer),clearTimeout(this.staleTimer),super.disconnectedCallback()}send(e,t={}){return this.request("sources_"+e,t)}async run(e){if(!(this.busy||!this.request||!this.isConnected)){this.busy=!0,this.error="",this.message="";try{await e()}catch(t){this.error=At[t.code??""]??"De bronactie kon niet worden uitgevoerd."}finally{this.busy=!1}}}scheduleRefresh(){this.refreshTimer||(this.refreshTimer=setTimeout(()=>{this.refreshTimer=void 0,this.isConnected&&(this.busy?this.scheduleRefresh():this.reload().catch(()=>{}))},350))}async reload(){let e=++this.revision,t=await this.send("list");if(e!==this.revision||!this.isConnected)return;this.configs=t,clearTimeout(this.staleTimer);let i=t.flatMap(({reading:n})=>n.status==="ok"&&n.fresh_for!=null?[n.fresh_for*1e3]:[]);i.length&&this.isConnected&&(this.staleTimer=setTimeout(()=>this.scheduleRefresh(),Math.min(...i)+100))}edit(e){this.draft=e?{source_id:e.id,entity_id:e.entity_id,attribute:e.attribute,category:e.category,unit:e.unit,stale_minutes:e.stale_minutes,enabled:!!e.enabled,collect:!!e.collect}:St(),this.entities=[],this.more=!1,this.current=void 0,e?.reading.status!=="forbidden"&&e&&this.run(()=>this.loadPreview())}patch(e,t=!1){this.draft={...this.draft,...e},t&&(this.current=void 0)}search(e){e.preventDefault();let t=String(new FormData(e.currentTarget).get("query")??"");this.run(async()=>{let i=await this.send("search",{query:t});this.entities=i.entities,this.more=i.more,i.entities.length||(this.message="Geen leesbare entiteiten gevonden.")})}async loadPreview(){let{entity_id:e,attribute:t,unit:i,stale_minutes:n}=this.draft;e&&(this.current=await this.send("preview",{entity_id:e,attribute:t,unit:i,stale_minutes:n}))}async selectEntity(e){this.patch({entity_id:e,attribute:"",unit:""},!0),this.entities=[],this.more=!1,await this.loadPreview()}save(e){e.preventDefault();let t=this.draft;this.run(async()=>{await this.send("save",t),this.draft=void 0,this.current=void 0,await this.reload(),this.message="Bronkoppeling opgeslagen."})}removeSource(e){window.confirm("Deze bronkoppeling en de lokaal opgeslagen metingen verwijderen?")&&this.run(async()=>{await this.send("delete",{source_id:e.id}),this.draft?.source_id===e.id&&(this.draft=void 0),this.historySource===e.id&&(this.historySource=void 0,this.history=void 0),await this.reload(),this.message="Bronkoppeling verwijderd."})}async openHistory(e){this.historySource=e.id,this.history=void 0,this.history=await this.send("history",{source_id:e.id})}backfill(e,t){e.preventDefault();let i=new FormData(e.currentTarget),n=new Date(`${i.get("start")}T00:00`).getTime()/1e3,o=new Date(`${i.get("end")}T00:00`).getTime()/1e3;window.confirm("Beschikbare Recorder-historie voor deze bron lokaal opslaan?")&&this.run(async()=>{let c=await this.send("backfill",{source_id:t.id,start:n,end:o,confirmed:!0});await this.openHistory(t),this.message=`${c.saved} uurwaarden toegevoegd of bijgewerkt. Recorder leverde geldige waarden voor ${c.available_buckets} van ${c.requested_buckets} uurvakken. ${c.skipped} onbruikbare rijen overgeslagen.`})}clearHistory(e){window.confirm("Alle lokaal opgeslagen metingen van deze koppeling verwijderen?")&&this.run(async()=>{await this.send("history_clear",{source_id:e.id,confirmed:!0}),this.history=void 0,e.reading.status!=="forbidden"&&await this.openHistory(e),this.message="De lokaal opgeslagen metingen zijn verwijderd."})}historyPanel(e){let t=this.history;return a`<section>
      <h4>Opgeslagen metingen · ${e.category}</h4>
      <p class="muted">De laatste geldige HA-waarde per UTC-uur. Onbekende uren blijven leeg.</p>
      ${t?.groups.length?a`<ul>
        ${t.groups.map(i=>a`<li>${i.category} · ${i.entity_id}${i.attribute?` \xB7 ${i.attribute}`:""}
          · ${i.unit||"eenheid onbekend"} · ${i.buckets} uurwaarden · ${pe(i.first)} tot ${pe(i.last)}</li>`)}
      </ul>
      <details><summary>Laatste ${t.rows.length} uurwaarden</summary><ul>
        ${t.rows.map(i=>a`<li>${pe(i.reported_at)} · ${i.category} · ${i.value.toLocaleString()}
          ${i.unit} · ${i.provenance==="live"?"Live via HA":"Uit Recorder"}</li>`)}
      </ul></details>`:t?a`<p>Voor deze bron zijn geen leesbare metingen opgeslagen.</p>`:l}
      ${e.enabled&&e.reading.status!=="forbidden"?a`
        <form class="row" @submit=${i=>this.backfill(i,e)}>
          <label>Recorder vanaf <input name="start" type="date" required .value=${Ue(-7)}></label>
          <label>Recorder tot (exclusief) <input name="end" type="date" required .value=${Ue(1)}></label>
          <button>Recorder-historie ophalen</button>
        </form>`:l}
      <div class="row">
        <button @click=${()=>this.run(()=>this.openHistory(e))}>Historie vernieuwen</button>
        <button @click=${()=>this.clearHistory(e)}>Opgeslagen metingen wissen</button>
        <button @click=${()=>{this.historySource=void 0,this.history=void 0}}>Historie sluiten</button>
      </div>
    </section>`}reading(e){return a`<p>
      ${jt[e.status]??e.status}
      ${e.value!=null?a` · ${e.value.toLocaleString()} ${e.unit??"\xB7 eenheid onbekend"}`:l}
      ${e.expected_unit?a` · HA meldt ${e.unit}, ingesteld is ${e.expected_unit}`:l}
      ${e.reported_at?a` · Door HA gemeld op ${new Date(e.reported_at).toLocaleString()}`:l}
    </p>`}editor(e){let t=new Set(this.current?.attributes??[]);return e.attribute&&t.add(e.attribute),a`
      <section>
        <h4>${e.source_id?"Bron aanpassen":"Bron koppelen"}</h4>
        <form class="row" @submit=${this.search}>
          <label>Zoek op naam of entiteits-ID <input name="query" maxlength="160"></label>
          <button>Entiteiten zoeken</button>
        </form>
        ${this.entities.length?a`<ul>
          ${this.entities.map(({id:i,name:n})=>a`<li><button @click=${()=>this.run(()=>this.selectEntity(i))}>
            ${n} <span class="muted">(${i})</span></button></li>`)}
        </ul>`:l}
        ${this.more?a`<p>Verfijn de zoekterm voor meer resultaten.</p>`:l}
        <form @submit=${this.save}>
          <div class="grid">
            <label>Entiteits-ID <input required maxlength="160" placeholder="sensor.voorbeeld"
              .value=${v(e.entity_id)} @change=${i=>{let n=i.target.value.trim();n!==e.entity_id&&this.patch({entity_id:n,attribute:"",unit:""},!0)}}></label>
            <label>Waarde of attribuut
              <select @change=${i=>{this.patch({attribute:i.target.value,unit:""}),this.run(()=>this.loadPreview())}}>
                <option value="" .selected=${v(!e.attribute)}>Entiteitswaarde</option>
                ${Array.from(t,i=>a`<option value=${i}
                  .selected=${v(i===e.attribute)}>${i}</option>`)}
              </select>
            </label>
            <label>Eigen meetcategorie <input required maxlength="80" placeholder="Bijvoorbeeld slaapduur"
              .value=${v(e.category)} @input=${i=>this.patch({category:i.target.value})}></label>
            <label>Eenheid (optioneel) <input maxlength="48" placeholder="Gebruik de eenheid van HA"
              .value=${v(e.unit)} @input=${i=>this.patch({unit:i.target.value})}></label>
            <label>Verouderd na (minuten) <input type="number" min="1" max="10080" required
              .value=${v(String(e.stale_minutes))}
              @input=${i=>this.patch({stale_minutes:Number(i.target.value)})}></label>
            <label class="check"><input type="checkbox" .checked=${v(e.enabled)}
              @change=${i=>this.patch({enabled:i.target.checked})}>Ingeschakeld</label>
            <label class="check"><input type="checkbox" .checked=${v(e.collect)}
              @change=${i=>this.patch({collect:i.target.checked})}>Nieuwe metingen lokaal bewaren</label>
          </div>
          <div class="row">
            <button type="button" @click=${()=>this.run(()=>this.loadPreview())}>Waarde bekijken</button>
            <button>Bron opslaan</button>
            <button type="button" @click=${()=>{this.draft=void 0,this.current=void 0}}>Annuleren</button>
          </div>
          ${this.current?this.reading(this.current.reading):l}
        </form>
      </section>`}render(){return a`<section>
      <h3>Mijn HA-bronnen</h3>
      <p class="muted">Bronnen zijn optioneel. Je ziet de actuele HA-waarde en het tijdstip waarop HA de waarde meldde.</p>
      ${this.error?a`<p role="alert">${this.error}</p>`:l}
      ${this.message?a`<p role="status">${this.message}</p>`:l}
      ${this.busy?a`<p role="status">Bezig…</p>`:l}
      <fieldset ?disabled=${this.busy}>
        <legend>Bronkoppelingen</legend>
        <div class="row">
          <button @click=${()=>this.edit()}>Bron toevoegen</button>
          <button @click=${()=>this.run(()=>this.reload())}>Bronnen vernieuwen</button>
        </div>
        ${this.configs.length?this.configs.map(e=>a`<article>
          <strong>${e.category}</strong>
          <p>${e.entity_id}${e.attribute?` \xB7 ${e.attribute}`:""}</p>
          ${this.reading(e.reading)}
          <p class="muted">${e.collect&&e.enabled?"Lokale opslag aan":"Lokale opslag uit"}</p>
          <div class="row">
            <button @click=${()=>this.edit(e)}>Bron aanpassen</button>
            <button @click=${()=>this.run(()=>this.openHistory(e))}>Historie bekijken</button>
            <button @click=${()=>this.removeSource(e)}>Bron verwijderen</button>
          </div>
          ${e.id===this.historySource?this.historyPanel(e):l}
        </article>`):a`<p>Je hebt nog geen bronnen gekoppeld.</p>`}
        ${this.draft?this.editor(this.draft):l}
      </fieldset>
    </section>`}};customElements.define("headache-insights-sources",me);var Fe=r=>`${String(Math.floor(r/60)).padStart(2,"0")}:${String(r%60).padStart(2,"0")}`,Ge=r=>{let[s,e]=r.split(":").map(Number);return s*60+e},q=new Intl.NumberFormat("nl-NL",{maximumFractionDigits:2}),Ke=r=>{let s=new Date;return new Date(Date.UTC(s.getFullYear(),s.getMonth(),s.getDate()+r)).toISOString().slice(0,10)},ge=class extends b{constructor(){super(...arguments);this.zone="UTC";this.sources=[];this.csvSeries=[];this.busy=!1;this.alertMessage="";this.error="";this.start=Ke(-364);this.end=Ke(1)}static{this.properties={request:{attribute:!1},zone:{attribute:!1},sources:{state:!0},csvSeries:{state:!0},alertSettings:{state:!0},alertMessage:{state:!0},busy:{state:!0},result:{state:!0},error:{state:!0}}}static{this.styles=f`
    form { display: flex; flex-wrap: wrap; align-items: end; gap: .6rem; }
    label { display: grid; gap: .25rem; min-width: 0; }
    input, select, button { font: inherit; color: inherit; min-width: 0; max-width: 100%; padding: .55rem;
      border: 1px solid var(--divider-color); border-radius: .5rem; background: var(--card-background-color); }
    button { min-height: 44px; cursor: pointer; }
    .muted { color: var(--secondary-text-color); }
  `}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.busy=!0;try{let[e,t,i]=await Promise.all([this.request("sources_list",{}),this.request("sources_csv_pattern_series",{}),this.request("sources_pattern_alert_settings",{})]);this.csvSeries=t,this.alertSettings=i,this.sources=e.filter(({reading:n})=>n.status!=="forbidden")}catch{this.error="Bronnen konden niet worden geladen."}finally{this.busy=!1}}async compare(e){if(e.preventDefault(),!this.busy){this.busy=!0,this.error="",this.result=void 0;try{let{series:t,...i}=Object.fromEntries(new FormData(e.currentTarget)),[n,o]=String(t).split(":"),c=n==="csv";this.result=await this.request(c?"sources_csv_patterns":"sources_patterns",{...i,timezone:this.zone,...c?{series_id:o}:{source_id:o}})}catch(t){let i=t.code;this.error=i==="patterns_mixed_units"?"De bron bevat verschillende eenheden in deze periode.":i==="invalid_period"?"Kies een geldige periode van maximaal 366 dagen.":"De vergelijking kon niet worden gemaakt. Controleer of je de bron nog kunt lezen."}finally{this.busy=!1}}}async saveAlertSettings(e){if(e.preventDefault(),this.busy)return;this.busy=!0,this.alertMessage="";let t=new FormData(e.currentTarget),i=t.has("enabled"),n=String(t.get("alert_source")??"");try{await this.request("sources_pattern_alert_save",{enabled:i,...n?{source_id:n}:{},timezone:this.alertSettings?.zone??this.zone,quiet_from:Ge(String(t.get("quiet_from"))),quiet_until:Ge(String(t.get("quiet_until")))}),this.dispatchEvent(new Event("pattern-alert-settings-changed")),this.alertSettings=await this.request("sources_pattern_alert_settings",{}),this.alertMessage=i?"Patroonmeldingen ingeschakeld.":"Patroonmeldingen uitgeschakeld."}catch(o){this.alertMessage=o.code==="alert_source_required"?"Kies een HA-bron voor patroonmeldingen.":"De meldingsinstellingen konden niet worden opgeslagen."}finally{this.busy=!1}}alerts(e){return a`<section>
      <h4>Patroonmeldingen</h4>
      <p class="muted">Privé in deze kaart, maximaal één keer per 24 uur. Een actuele HA-bron is nodig.</p>
      <form @submit=${this.saveAlertSettings}>
        <label><span><input type="checkbox" name="enabled" .checked=${e.enabled}>
          Patroonmeldingen inschakelen</span></label>
        <label>Meldingsbron <select name="alert_source">
          <option value="">Kies een HA-bron</option>
          ${this.sources.filter(({reading:t})=>t.status!=="disabled").map(t=>a`<option value=${t.id} .selected=${t.id===e.source_id}>${t.category} · ${t.entity_id}</option>`)}
        </select></label>
        <label>Stil vanaf <input name="quiet_from" type="time" required .value=${Fe(e.quiet_from)}></label>
        <label>Stil tot <input name="quiet_until" type="time" required .value=${Fe(e.quiet_until)}></label>
        <button ?disabled=${this.busy}>Meldingen opslaan</button>
      </form>
      <p class="muted">Stille uren in ${e.zone}. Gelijke tijden schakelen stille uren uit.</p>
      ${this.alertMessage?a`<p role="status">${this.alertMessage}</p>`:l}
    </section>`}summary(e){let t=e.comparison,i=n=>`${q.format(n.median)} (middelste 50%: ${q.format(n.q1)}\u2013${q.format(n.q3)})`;return a`
      <h4>${e.category}${e.source?` \xB7 ${e.source}`:""}</h4>
      <p>${e.covered} van ${e.eligible} startvensters hadden voldoende sensordekking.
        ${e.cases} startvensters konden worden gekoppeld aan ${e.references} referentievensters.</p>
      ${t?a`
        <ul>
          <li>Mediaan vóór geregistreerde starts: ${i(t.cases)} ${e.unit}</li>
          <li>Mediaan in referentievensters: ${i(t.references)} ${e.unit}</li>
          <li>Verschil tussen medianen: ${q.format(t.difference)} ${e.unit}</li>
        </ul>
        ${e.halves?a`<p>Verschil in de eerste en tweede helft:
          ${e.halves.map(n=>`${q.format(n.difference)} ${e.unit} (${n.cases}/${n.references})`).join(" en ")}.
          De aantallen geven starts/referenties aan.</p>`:a`<p>Te weinig gegevens voor een vergelijking tussen beide helften.</p>`}`:a`<p>Onvoldoende gegevens voor een vergelijking. Er zijn minstens 20 gematchte starts en 40 referentievensters nodig.</p>`}
    `}render(){return a`<p class="muted">Vergelijk per bron de mediaan van 24 volledige uren vóór het startuur met
      referentievensters op dezelfde weekdag en lokale tijd. Per venster moeten minstens 20 uurwaarden bekend zijn.</p>
      ${this.error?a`<p role="alert">${this.error}</p>`:l}
      ${this.busy?a`<p role="status">Bezig…</p>`:l}
      ${this.sources.length||this.csvSeries.length?a`<form @submit=${this.compare}>
        <label>Bron <select name="series" required>
          ${this.sources.length?a`<optgroup label="Home Assistant">
            ${this.sources.map(e=>a`<option value=${"ha:"+e.id}>${e.category} · ${e.entity_id}</option>`)}
          </optgroup>`:l}
          ${this.csvSeries.length?a`<optgroup label="CSV-import">
            ${this.csvSeries.map(e=>a`<option value=${"csv:"+e.id}>${e.category} · ${e.source} · ${e.unit}</option>`)}
          </optgroup>`:l}
        </select></label>
        <label>Analyse vanaf <input name="from" type="date" required .value=${this.start}></label>
        <label>Analyse tot (exclusief) <input name="until" type="date" required .value=${this.end}></label>
        <button ?disabled=${this.busy}>Vergelijk metingen</button>
      </form>`:!this.busy&&!this.error?a`<p>Sla metingen van een HA-bron op of importeer sensormetingen uit CSV.</p>`:l}
      ${this.result?this.summary(this.result):l}
      ${this.alertSettings?this.alerts(this.alertSettings):l}
      <p class="muted">Referentievensters bevatten geen geregistreerde aanval. Of het dagboek volledig is,
        blijft onbekend. Bij het vergelijken van meerdere bronnen neemt de kans op toevallige verbanden toe.</p>
    `}};customElements.define("headache-insights-patterns",ge);var be=["category","location","symptoms","prodrome","factors","impact","medication","relief","notes"],m=(r,s)=>[r,s],Et={category:[m("Hoofdpijn","head-outline"),m("Migraine","lightning-bolt-outline"),m("Aura","eye-outline")],symptoms:[m("Kloppende pijn","pulse"),m("Drukkende pijn","arrow-collapse"),m("Misselijkheid","stomach"),m("Braken","water-outline"),m("Lichtgevoelig","brightness-5"),m("Geluidsgevoelig","volume-low"),m("Nekpijn","human"),m("Duizelig","rotate-3d-variant")],prodrome:[m("Visuele verschijnselen","eye-outline"),m("Vermoeidheid","battery-low"),m("Moeite met concentreren","thought-bubble-outline"),m("Prikkelbaarheid","weather-lightning"),m("Honger","food-apple-outline"),m("Geeuwen","sleep")],medication:[m("Geen medicatie","pill-off")],relief:[m("Rusten","sofa-outline"),m("Donkere ruimte","weather-night"),m("Slapen","bed-outline"),m("Koel kompres","snowflake"),m("Warmte","radiator"),m("Water","cup-water")],impact:[m("Geen invloed","minus-circle-outline"),m("Werk gemist","briefcase-outline"),m("School gemist","school-outline"),m("Afspraak gemist","calendar-remove-outline"),m("Minder actief","walk"),m("Slaap verstoord","sleep-off"),m("Moeite met concentreren","target")],factors:[m("Stress","flash-outline"),m("Weinig slaap","sleep-off"),m("Fel licht","brightness-7"),m("Drukke dag","calendar-clock"),m("Weersverandering","weather-partly-cloudy"),m("Verandering in routine","calendar-sync-outline"),m("Geen idee","help-circle-outline")]},B=[["Wanneer was de aanval?","times"],["Welk type was het?","category"],["Wat was je hoogste pijnscore?","pain"],["Waar zat de pijn?","location"],["Wat merkte je tijdens de aanval?","symptoms"],["Wat merkte je vooraf?","prodrome"],["Wat heb je genomen?","medication"],["Wat heb je geprobeerd ter verlichting?","relief"],["Wat lukte minder goed?","impact"],["Welke factoren vermoed je?","factors"],["Notitie en overzicht","notes"]],xt={front:[["Slaap rechts",22,38],["Voorhoofd",50,23],["Slaap links",78,38],["Rond oog rechts",35,48],["Rond oog links",65,48],["Kaak rechts",33,73],["Kaak links",67,73]],back:[["Achterhoofd rechts",65,32],["Achterhoofd links",35,32],["Nek rechts",63,81],["Nek links",37,81]]},ve=r=>new Date(r*1e3).toISOString(),fe=r=>{let s=new Date(r*1e3);return new Date(s.getTime()-s.getTimezoneOffset()*6e4).toISOString().slice(0,23)},We=r=>r.split(/[,\n]/).map(s=>s.trim()).filter(Boolean),$e=class extends b{constructor(){super(...arguments);this.recent=[];this.busy=!1;this.step=0;this.details=Object.fromEntries(be.map(e=>[e,""]));this.start="";this.end="";this.pain=null;this.advanced=!1;this.backView=!1;this.error=""}static{this.properties={episode:{attribute:!1},busy:{type:Boolean},recent:{attribute:!1},step:{state:!0},details:{state:!0},start:{state:!0},end:{state:!0},pain:{state:!0},advanced:{state:!0},backView:{state:!0},error:{state:!0}}}static{this.styles=f`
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
    .head { position: relative; width: min(100%, 14rem); height: 14rem; margin: .75rem auto; }
    .face { position: absolute; inset: .25rem 18% 18%; border: 2px solid var(--primary-color);
      border-radius: 48% 48% 43% 43%; background: color-mix(in srgb, var(--primary-color) 12%, var(--card-background-color)); }
    .neck { position: absolute; bottom: .1rem; left: 36%; width: 28%; height: 28%; border: 2px solid var(--primary-color);
      border-radius: .4rem .4rem 1rem 1rem; }
    .eyes { position: absolute; top: 46%; left: 34%; right: 34%; display: flex; justify-content: space-between; }
    .eyes i { width: .9rem; height: .3rem; background: var(--divider-color); border-radius: 50%; }
    .point { position: absolute; transform: translate(-50%,-50%); width: 44px; height: 44px; border-radius: 50%;
      text-align: center; font-weight: 600; padding: 0; }
    .locations { justify-content: center; }
    .summary { overflow-wrap: anywhere; }
  `}firstUpdated(){let e=this.episode;e&&(this.start=fe(e.start),this.startExact=ve(e.start),e.end!==null&&(this.end=fe(e.end),this.endExact=ve(e.end)),this.pain=e.pain,this.details=Object.fromEntries(be.map(t=>[t,e[t]])))}quick(e,t){let i=t==null?null:Date.now()/1e3-t*60,n=i==null?"":fe(i),o=i==null?void 0:ve(i);e==="start"?(this.start=n,this.startExact=o):(this.end=n,this.endExact=o),this.error=""}setDetails(e,t){this.details={...this.details,[e]:t}}selected(e,t){return(e==="category"?[this.details[e].trim()]:We(this.details[e])).some(i=>i.toLowerCase()===t.toLowerCase())}toggle(e,t){if(e==="category"){this.setDetails(e,this.selected(e,t)?"":t);return}let i=We(this.details[e]),n=i.filter(u=>u.toLowerCase()!==t.toLowerCase()),o=["Geen medicatie","Geen invloed","Geen idee"],d=(n.length<i.length?n:o.includes(t)?[t]:[...n.filter(u=>!o.includes(u)),t]).join(", ");d.length<=300&&this.setDetails(e,d)}async go(e){if(e>this.step&&this.step===0&&!this.start.trim()){this.error="Kies eerst een begintijd.";return}this.error="",this.step=e,await this.updateComplete,this.renderRoot.querySelector("h4")?.focus()}save(){if(!this.start.trim()){this.step=0,this.error="Kies eerst een begintijd.";return}let e=this.episode,t=this.endExact||this.end.trim(),i={...this.details,start:this.startExact||this.start.trim(),...t?{end:t}:{},status:e?.status==="active"?"active":t?"closed":"unknown",pain:this.pain};this.dispatchEvent(new CustomEvent("attack-save",{detail:{action:e?"edit":"add",args:e?{episode:i,episode_id:e.id,version:e.version}:{episode:i}}}))}timeInput(e,t){return a`<label>${t}<input type=${this.advanced?"text":"datetime-local"} step="1" maxlength="40"
      .value=${v(this[e])} @input=${i=>{let n=i.target.value;e==="start"?(this.start=n,this.startExact=void 0):(this.end=n,this.endExact=void 0)}}></label>`}tiles(e){let t=[...Et[e]??[],...e==="medication"?this.recent.filter(i=>i!=="Geen medicatie").slice(0,5).map(i=>m(i,"pill")):[]];return a`<div class="tiles">${t.map(([i,n])=>a`
      <button class="tile" aria-pressed=${this.selected(e,i)} @click=${()=>this.toggle(e,i)}>
        <ha-icon icon=${"mdi:"+n} aria-hidden="true"></ha-icon>${i}</button>`)}</div>`}text(e,t){return a`<label>${t}<textarea maxlength=${e==="notes"?4e3:300} rows=${e==="notes"?4:2}
      .value=${v(this.details[e])} @input=${i=>this.setDetails(e,i.target.value)}></textarea></label>`}content(e){if(e==="times")return a`
      ${this.timeInput("start","Begintijd")}
      <div class="row"><button @click=${()=>this.quick("start",0)}>Zojuist begonnen</button>
        <button @click=${()=>this.quick("start",60)}>Een uur geleden</button></div>
      ${this.episode?.status==="active"?a`<p>Deze aanval loopt nog.</p>`:a`
        ${this.timeInput("end","Eindtijd (optioneel)")}
        <div class="row"><button @click=${()=>this.quick("end",0)}>Zojuist geëindigd</button>
          <button @click=${()=>this.quick("end",null)}>Eindtijd onbekend</button></div>`}
      <label><span><input type="checkbox" .checked=${this.advanced} @change=${t=>{this.advanced=t.target.checked}}> ISO-tijd met expliciete UTC-offset invoeren</span></label>
      ${this.advanced?a`<p class="muted">Bijvoorbeeld 2025-10-26T02:30:00+02:00.</p>`:l}`;if(e==="pain")return a`
      <label>Pijnscore <span class="score">${this.pain??"Niet ingevuld"}</span>
        <input type="range" min="0" max="10" step="1" .value=${String(this.pain??0)}
          @input=${t=>{this.pain=Number(t.target.value)}}></label>
      <div class="row scale"><span>0 · Geen pijn</span><span>10 · Hoogst denkbare pijn</span></div>
      <div class="row"><button @click=${()=>{this.pain=0}}>Geen pijn (0)</button>
        <button @click=${()=>{this.pain=null}}>Niet ingevuld</button></div>`;if(e==="location"){let t=xt[this.backView?"back":"front"];return a`
        <div class="row locations"><button aria-pressed=${!this.backView} @click=${()=>{this.backView=!1}}>Voorkant</button>
          <button aria-pressed=${this.backView} @click=${()=>{this.backView=!0}}>Achterkant</button></div>
        <div class="head"><div class="neck" aria-hidden="true"></div><div class="face" aria-hidden="true"></div>
          ${this.backView?l:a`<div class="eyes" aria-hidden="true"><i></i><i></i></div>`}
          ${t.map(([i,n,o],c)=>a`<button class="point" style=${`left:${n}%;top:${o}%`}
            aria-label=${i} title=${i} aria-pressed=${this.selected(e,i)}
            @click=${()=>this.toggle(e,i)}>${c+1}</button>`)}</div>
        <div class="tiles">${t.map(([i],n)=>a`<button class="tile" aria-pressed=${this.selected(e,i)}
          @click=${()=>this.toggle(e,i)}>${n+1}. ${i}</button>`)}</div>
        ${this.text("location","Gekozen plekken en eigen omschrijving")}`}return e==="notes"?a`
      ${this.text("notes","Notitie (optioneel)")}
      <p class="summary">${this.start||"Begintijd ontbreekt"} · ${this.end||(this.episode?.status==="active"?"Loopt nog":"Eindtijd onbekend")}
        · Pijnscore: ${this.pain??"Niet ingevuld"}</p>
      ${be.some(t=>t!=="notes"&&this.details[t])?a`<ul class="summary">
        ${B.filter(([,t])=>t!=="times"&&t!=="pain"&&t!=="notes"&&this.details[t]).map(([t,i])=>a`<li><strong>${t}</strong> ${this.details[i]}</li>`)}</ul>`:l}`:a`${this.tiles(e)}${this.text(e,e==="medication"?"Wat je hebt genomen (eigen naam en eventuele dosis)":e==="category"?"Eigen aanvalstype":"Eigen omschrijving of extra opties")}`}render(){let[e,t]=B[this.step],i=this.step===B.length-1;return a`<section aria-label="Aanval registreren">
      <header><h3>${this.episode?"Aanval aanpassen":"Aanval achteraf toevoegen"}</h3>
        <button ?disabled=${this.busy} @click=${()=>this.dispatchEvent(new Event("attack-cancel"))}>Annuleren</button></header>
      <p class="muted">Stap ${this.step+1} van ${B.length}</p>
      <progress aria-label="Voortgang" max=${B.length} value=${this.step+1}></progress>
      <h4 tabindex="-1">${e}</h4>
      ${this.content(t)}
      ${this.error?a`<p role="alert">${this.error}</p>`:l}
      <footer>
        ${this.step?a`<button ?disabled=${this.busy} @click=${()=>this.go(this.step-1)}>Terug</button>`:l}
        ${i?l:a`<button class="primary" ?disabled=${this.busy} @click=${()=>this.go(this.step+1)}>Volgende</button>
          ${this.step?a`<button ?disabled=${this.busy} @click=${()=>this.go(this.step+1)}>Overslaan</button>`:l}`}
        <button class=${i?"primary":""} ?disabled=${this.busy} @click=${this.save}>${i?"Aanval opslaan":"Nu opslaan"}</button>
      </footer>
    </section>`}};customElements.define("headache-attack-wizard",$e);var Tt=new Intl.DateTimeFormat("nl-NL",{day:"numeric",month:"short",year:"numeric"}),Rt=new Intl.DateTimeFormat("nl-NL",{hour:"2-digit",minute:"2-digit"});function Ct(r){if(r.status==="active")return"Loopt";if(r.end==null)return"Onbekend";let s=r.end-r.start,e=Math.floor(s/60);if(!e)return s?"< 1 min":"0 min";let t=Math.floor(e/60),i=e%60;return t?`${t} u${i?` ${i} min`:""}`:`${e} min`}var Ze=f`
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
`;function Je(r,s,e,t,i,n,o){return a`<section class="feature" aria-labelledby="recordings-title">
    <div class="record-heading">
      <h3 id="recordings-title">Registraties</h3>
      ${r.length?a`<p class="muted">${e?`${r.length} van ${s} getoond`:s===1?"1 registratie":`${s} registraties`}</p>`:l}
    </div>
    ${r.length?a`
      <table class="records" aria-labelledby="recordings-title">
        <thead><tr>
          <th scope="col">Begonnen</th><th scope="col" class="record-type">Type</th>
          <th scope="col" class="record-duration">Duur</th><th scope="col" class="record-score">Pijn</th>
          <th scope="col" class="record-actions">Acties</th>
        </tr></thead>
        <tbody>${r.map(c=>{let d=new Date(c.start*1e3),u=Ct(c),h=c.category||"Type onbekend",p=c.status==="active"?a`<span class="record-status">${u}</span>`:u;return a`<tr>
            <th scope="row">
              <time datetime=${d.toISOString()}>${Tt.format(d)}<span class="muted">${Rt.format(d)}</span></time>
              <span class="record-mobile muted">${h} · ${p}</span>
            </th>
            <td class="record-type">${h}</td>
            <td class="record-duration">${p}</td>
            <td class="record-score">${c.pain??a`<span title="Pijnscore onbekend" aria-label="Onbekend">–</span>`}</td>
            <td class="record-actions"><div class="record-buttons">
              <button aria-label="Aanpassen" title="Aanpassen" ?disabled=${t} @click=${()=>i(c)}>
                <ha-icon icon="mdi:pencil-outline" aria-hidden="true"></ha-icon></button>
              <button aria-label="Verwijderen" title="Verwijderen" ?disabled=${t} @click=${()=>n(c)}>
                <ha-icon icon="mdi:trash-can-outline" aria-hidden="true"></ha-icon></button>
            </div></td>
          </tr>`})}</tbody>
      </table>
      ${e?a`<button class="record-more" ?disabled=${t} @click=${o}>Meer registraties</button>`:l}
    `:a`<p class="muted">Geen registraties in deze periode.</p>`}
  </section>`}var Ye="important",Dt=" !"+Ye,Qe=z(class extends S{constructor(r){if(super(r),r.type!==k.ATTRIBUTE||r.name!=="style"||r.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(r){return Object.keys(r).reduce((s,e)=>{let t=r[e];return t==null?s:s+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${t};`},"")}update(r,[s]){let{style:e}=r.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(s)),this.render(s);for(let t of this.ft)s[t]==null&&(this.ft.delete(t),t.includes("-")?e.removeProperty(t):e[t]=null);for(let t in s){let i=s[t];if(i!=null){this.ft.add(t);let n=typeof i=="string"&&i.endsWith(Dt);t.includes("-")||n?e.setProperty(t,n?i.slice(0,-11):i,n?Ye:""):e[t]=i}}return $}});var zt=new Intl.DateTimeFormat("nl-NL",{month:"short",year:"numeric",timeZone:"UTC"}),Xe=new Intl.DateTimeFormat("nl-NL",{dateStyle:"medium",timeZone:"UTC"}),et=new Intl.NumberFormat("nl-NL",{maximumFractionDigits:2}),tt=new Intl.NumberFormat("nl-NL",{maximumFractionDigits:1,signDisplay:"exceptZero"}),ye=r=>new Date(r+"T00:00:00Z"),it=r=>`${Xe.format(ye(r.from))} \u2013 ${Xe.format(ye(r.through))}`,Pt=["Gekozen periode","Direct voorafgaand","Een jaar eerder"],st=f`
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
`;function Mt(r){return r==null?a`<p class="muted">Verschil onbekend door ontbrekende registraties.</p>`:a`<p>Verschil gekozen periode: ${tt.format(r.starts)} starts
    ${r.percent==null?l:a` (${tt.format(r.percent)}%)`}</p>`}function rt(r){if(!r.periods.length)return a`<section><h3>Analyse</h3><p>De gekozen periode is nog niet begonnen.</p></section>`;let s=Math.max(1,...r.months.map(e=>e.starts));return a`
    <section aria-label="Maandtrends">
      <h3>Maandtrends</h3>
      <p class="muted">Twaalf kalendermaanden tot en met het einde van je keuze. Een deelmaand loopt tot de
        laatste gekozen dag of vandaag.</p>
      <table class="analysis-table" aria-label="Registraties per maand">
        <thead><tr><th scope="col">Maand</th><th scope="col" class="trend">Starts</th><th scope="col">Dagen</th></tr></thead>
        <tbody>${r.months.map(e=>a`<tr>
          <th scope="row" title=${it(e)}>${zt.format(ye(e.from))}
            ${e.partial?a`<small> · deelmaand</small>`:l}</th>
          ${e.records?a`
            <td class="trend">${e.starts}<span class="trend-bar" aria-hidden="true"
              style=${Qe({width:`${e.starts/s*100}%`})}></span></td>
            <td>${e.days}</td>`:a`<td colspan="2" class="muted">Geen registraties</td>`}
        </tr>`)}</tbody>
      </table>
    </section>
    <section aria-label="Periodevergelijking">
      <h3>Periodevergelijking</h3>
      <p class="muted">De drie perioden hebben evenveel kalenderdagen. Registratievrije dagen zeggen niets over
        hoofdpijn op die dagen.</p>
      <div class="comparison">${r.periods.map((e,t)=>a`
        <article class="metric">
          <h4>${Pt[t]}</h4>
          <p class="muted">${it(e)}${e.partial?" \xB7 loopt nog":""}</p>
          ${e.records?a`
            <dl>
              <div><dt>Starts</dt><dd>${e.starts}</dd></div>
              <div><dt>Dagen met registratie</dt><dd>${e.days}</dd></div>
              <div><dt>Unieke duur</dt><dd>${e.duration_unique==null?"Onbekend":`${et.format(e.duration_unique/3600)} uur`}</dd></div>
              <div><dt>Gemiddelde pijn</dt><dd>${e.pain_mean==null?"Onbekend":`${et.format(e.pain_mean)} (${e.pain_n}/${e.starts})`}</dd></div>
            </dl>`:a`<p>Geen registraties</p>`}
          ${t?Mt(r.changes[t-1]):l}
        </article>`)}
      </div>
    </section>`}var Ot={category:"Zelfgerapporteerde typen",factors:"Gemelde factoren",symptoms:"Symptomen",impact:"Ervaren impact",medication:"Gemelde medicatie",relief:"Gemelde verlichting"},Nt=new Intl.NumberFormat("nl-NL",{maximumFractionDigits:2}),nt=new Intl.NumberFormat("nl-NL",{maximumFractionDigits:1,signDisplay:"exceptZero"}),Ht=new Intl.DateTimeFormat("nl-NL",{month:"long",year:"numeric",timeZone:"UTC"}),at=r=>Ht.format(new Date(r+"-01T00:00:00Z")),te=(r,s=1)=>r==null?"Onbekend":Nt.format(r/s),I=r=>r==null?"Onbekend":`${te(r,3600)} uur`;function ot(r){let[s,...e]=r.periods;return a`
    <h4>${at(r.month)}</h4>
    <p class="muted">Afgesloten kalendermaand · ${r.timezone} · Alle geregistreerde typen</p>
    ${s.records?a`
      <dl class="metric">
        <dt>Geregistreerde starts</dt><dd>${s.starts}</dd>
        <dt>Dagen met registratie</dt><dd>${s.days} van ${s.calendar_days} kalenderdagen</dd>
        <dt>Totale unieke duur</dt><dd>${I(s.duration_unique)}</dd>
        <dt>Bruto duur</dt><dd>${I(s.duration_gross)}</dd>
        <dt>Gemiddelde / mediane duur</dt>
        <dd>${I(s.duration_mean)} / ${I(s.duration_median)} (${s.closed}/${s.starts})</dd>
        <dt>Gemiddelde / mediane pijn</dt>
        <dd>${te(s.pain_mean)} / ${te(s.pain_median)} (${s.pain_n}/${s.starts})</dd>
      </dl>
      <p class="muted">${s.unknown_duration} met onbekende duur · ${s.active} nog actief.
        Dagen zonder registratie kunnen onbekend zijn.</p>`:a`<p>Voor deze maand zijn er geen registraties.</p>`}
    <h4>Vergelijking met afgesloten maanden</h4>
    <div class="comparison">${e.map((t,i)=>{let n=r.changes[i];return a`<article class="metric">
        <h4>${i?"Een jaar eerder":"Vorige maand"} · ${at(t.month)}</h4>
        ${t.records?a`
          <p>${t.starts} starts · ${t.days} dagen met registratie · ${I(t.duration_unique)} unieke duur</p>
          <p>Gemiddelde pijn: ${te(t.pain_mean)} (${t.pain_n}/${t.starts})</p>`:a`<p>Geen registraties</p>`}
        ${n?a`<p>Verschil met deze maand: ${nt.format(n.starts)} starts
          ${n.percent==null?l:a` (${nt.format(n.percent)}%)`}</p>`:a`<p class="muted">Verschil onbekend.</p>`}
      </article>`})}</div>
    ${s.starts?a`
      <h4>Gemeld bij aanvallen die deze maand begonnen</h4>
      <div class="comparison">${Object.entries(Ot).map(([t,i])=>{let n=r.groups[t];return a`<article class="metric">
          <h4>${i}</h4>
          <p class="muted">Ingevuld bij ${n.filled} van ${n.total} starts
            ${n.distinct>n.items.length?a` · Top ${n.items.length} van ${n.distinct}`:l}</p>
          ${n.items.length?a`<ul>${n.items.map(o=>a`<li>${o.label} · ${o.count}</li>`)}</ul>`:l}
        </article>`})}</div>`:l}
    <p class="muted">Dit overzicht beschrijft je dagboek. Gemelde factoren en verlichting kunnen
      toevallig samenvallen met aanvallen. Headache Insights stelt geen diagnoses en geeft geen behandeladvies.</p>
  `}var _e=r=>new Date(r.getTime()-r.getTimezoneOffset()*6e4).toISOString().slice(0,10),Lt=r=>new Date(r*1e3).toLocaleString(),Vt={invalid_interval:"Controleer de tijden. Het einde mag niet v\xF3\xF3r de start of in de toekomst liggen.",ambiguous_local_time:"Deze lokale tijd is dubbelzinnig of bestaat niet door de klokwisseling. Gebruik een ISO-tijd met expliciete UTC-offset.",invalid_time:"Vul een geldige datum en tijd in, bijvoorbeeld 2026-02-01T10:30.",invalid_report_month:"Kies een afgesloten kalendermaand.",invalid_period:"Kies een geldige periode van maximaal 366 dagen.",version_conflict:"Deze aanval is inmiddels gewijzigd. Sluit het formulier en laad de gegevens opnieuw.",already_active:"Er loopt al een hoofdpijnaanval.",not_loaded:"Headache Insights is nog niet ingesteld of tijdelijk niet beschikbaar.",unauthorized:"Meld je opnieuw aan om je dagboek te openen."},qt=[["diary","Dagboek","mdi:notebook-outline"],["analysis","Analyse","mdi:chart-line"],["data","Gegevens","mdi:database-outline"]],we=class extends b{constructor(){super(...arguments);this.section="diary";this.generation=0;this.error="";this.busy=!1;this.importing=!1;this.showingSources=!1;this.showingReport=!1;this.showingPatterns=!1;this.patternCheck=0;this.patternsChecked=!1;this.exportMessage="";this.exportPart=1;this.tick=Date.now();this.zone=Intl.DateTimeFormat().resolvedOptions().timeZone}static{this.properties={section:{state:!0},patternNotice:{state:!0},showingPatterns:{state:!0},showingReport:{state:!0},monthlyReport:{state:!0},data:{state:!0},editor:{state:!0},error:{state:!0},busy:{state:!0},tick:{state:!0},importing:{state:!0},exportMessage:{state:!0},showingSources:{state:!0}}}static{this.styles=[st,Ze,f`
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
    .muted { color: var(--secondary-text-color); }
    article { border-top: 1px solid var(--divider-color); padding-top: .75rem; }
    summary { cursor: pointer; }
  `]}static getStubConfig(){return{}}setConfig(e){}getCardSize(){return 7}set hass(e){let t=this.current?.user?.id!==e.user?.id||this.current?.connection!==e.connection;if(this.current=e,!t){this.showingSources&&this.requestUpdate();return}this.reset(),this.isConnected&&e.user&&this.load()}connectedCallback(){super.connectedCallback(),this.current?.user&&this.load(),this.timer=setInterval(()=>{this.data?.active.length&&(this.tick=Date.now())},1e3)}disconnectedCallback(){clearInterval(this.timer),this.reset(),super.disconnectedCallback()}reset(){this.generation++,this.resetPatternNotice(),this.section="diary",this.data=void 0,this.editor=void 0,this.error="",this.busy=!1,this.filters=void 0,this.importing=!1,this.showingSources=!1,this.showingReport=!1,this.showingPatterns=!1,this.monthlyReport=void 0,this.resetExport()}period(){if(this.filters)return this.filters;let e=new Date;return{from:_e(new Date(e.getFullYear(),e.getMonth(),1)),until:_e(new Date(e.getFullYear(),e.getMonth(),e.getDate()+1)),category:""}}async request(e,t){return await this.current.callWS({type:"headache_insights/"+e,...t})}async load(e=!1){let t=e?this.data?.episodes.at(-1):void 0;await this.run(async i=>{await this.fetchPage(i,t)})}async fetchPage(e,t){let i=await this.request("dashboard",{...this.period(),timezone:this.zone,...t?{cursor:[t.start,t.id]}:{}});e()&&(t&&this.data&&(i.episodes=[...this.data.episodes,...i.episodes],i.analysis=this.data.analysis),this.tick=Date.now(),this.data=i,this.patternsChecked||this.checkPatternNotice(),!t&&this.showingReport&&this.monthlyReport&&await this.fetchMonthlyReport(e,this.monthlyReport.month))}resetPatternNotice(){clearTimeout(this.patternTimer),this.patternCheck++,this.patternsChecked=!1,this.patternNotice=void 0}async checkPatternNotice(){if(!this.isConnected||!this.current?.user)return;let e=this.generation,t=++this.patternCheck;this.patternsChecked=!0;try{if(document.visibilityState==="visible"){let i=await this.request("sources_pattern_alert_check",{});if(e!==this.generation||t!==this.patternCheck||(i.notice&&(this.patternNotice=i.notice),!i.enabled))return}}catch{return}this.patternTimer=setTimeout(()=>void this.checkPatternNotice(),900*1e3)}async fetchMonthlyReport(e,t){let i=await this.request("monthly_report",{timezone:this.zone,...t?{month:t}:{}});e()&&this.showingReport&&(this.monthlyReport=i)}toggleReport(){this.showingReport=!this.showingReport,this.showingReport&&this.run(e=>this.fetchMonthlyReport(e,this.monthlyReport?.month))}selectReportMonth(e){e.preventDefault();let t=String(new FormData(e.currentTarget).get("report-month"));this.run(i=>this.fetchMonthlyReport(i,t))}reportSection(){let e=new Date,t=_e(new Date(e.getFullYear(),e.getMonth()-1,1)).slice(0,7);return a`<section aria-label="Maandoverzicht">
      <h3>Maandoverzicht</h3>
      <button ?disabled=${this.busy} aria-expanded=${this.showingReport} @click=${this.toggleReport}>
        ${this.showingReport?"Maandoverzicht sluiten":"Maandoverzicht openen"}
      </button>
      ${this.showingReport?a`
        <form class="row" @submit=${this.selectReportMonth}>
          <label>Rapportmaand <input type="month" name="report-month" required
            min="1900-01" max=${t} .value=${this.monthlyReport?.month??t}></label>
          <button ?disabled=${this.busy}>Maand bekijken</button>
        </form>
        ${this.monthlyReport?ot(this.monthlyReport):l}
      `:l}
    </section>`}async run(e){if(this.busy||!this.current?.user)return;let t=this.generation,i=()=>t===this.generation;this.busy=!0,this.error="";try{await e(i)}catch(n){i()&&(this.error=Vt[n.code??""]??"De actie kon niet worden uitgevoerd. Vernieuw het overzicht en probeer opnieuw.")}finally{i()&&(this.busy=!1)}}resetExport(){this.exportMessage="",this.exportCursor=void 0,this.exportPart=1}async downloadCsv(){await this.run(async e=>{let t=this.exportCursor,i=await this.request("export_csv",t?{cursor:t}:{});if(!e())return;let n=t||i.cursor?`-deel-${this.exportPart}`:"",o=URL.createObjectURL(new Blob([i.csv],{type:"text/csv;charset=utf-8"})),c=document.createElement("a");c.href=o,c.download=`headache-insights${n}.csv`,c.hidden=!0,this.renderRoot.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3),this.exportCursor=i.cursor??void 0,this.exportPart=i.cursor?this.exportPart+1:1,this.exportMessage=i.count===1?"CSV met 1 registratie gedownload.":`CSV met ${i.count} registraties gedownload.`})}async mutate(e,t={}){await this.run(async i=>{let n=["clear","delete"].includes(e)?t:{...t,timezone:this.zone};try{await this.request(e,n)}catch(o){if(o.code!=="overlap")throw o;if(!i()||!window.confirm("Deze registratie overlapt mogelijk met een andere. Toch opslaan?"))return;await this.request(e,{...n,allow_overlap:!0})}i()&&(this.editor=void 0,e==="clear"&&(this.importing=!1,this.showingSources=!1,this.monthlyReport=void 0,this.showingReport=!1,this.showingPatterns=!1,this.resetPatternNotice(),this.resetExport()),await this.fetchPage(i))})}editForm(){if(!this.editor)return l;let e=this.editor==="new"?void 0:this.editor,t=[...new Set((this.data?.episodes??[]).flatMap(i=>i.medication.split(/[,\n]/).map(n=>n.trim()).filter(Boolean)))];return V(e?.id??"new",a`<headache-attack-wizard
      .episode=${e} .recent=${t} .busy=${this.busy}
      @attack-save=${i=>this.mutate(i.detail.action,i.detail.args)}
      @attack-cancel=${()=>{this.editor=void 0}}>
    </headache-attack-wizard>`)}filtersSubmit(e){e.preventDefault();let t=new FormData(e.currentTarget);this.filters={from:String(t.get("from")),until:String(t.get("until")),category:String(t.get("category")).trim()},this.load()}stats(e){let t=(i,n=1,o="")=>{let c=e[i];return c==null?"Onbekend":(c/n).toLocaleString(void 0,{maximumFractionDigits:2})+o};return a`
      <section><h3>Gekozen periode</h3>
        ${e.records?a`<div class="grid">
          <div class="metric" title="Starts vanaf het begin tot aan het einde van de periode"><strong>${e.starts}</strong>Geregistreerde starts</div>
          <div class="metric" title="Unieke lokale kalenderdagen met geregistreerde hoofdpijn"><strong>${e.days}</strong>Dagen met registratie</div>
          <div class="metric" title="Afgesloten duur binnen de periode, met overlap één keer geteld"><strong>${t("duration_unique",3600," uur")}</strong>Unieke duur</div>
          <div class="metric" title="Som van afgesloten duur binnen de periode"><strong>${t("duration_gross",3600," uur")}</strong>Bruto duur</div>
          <div class="metric" title="Gemiddelde en mediaan onder ingevulde pijnscores, inclusief nul"><strong>${t("pain_mean")} / ${t("pain_median")}</strong>Gem. / med. pijn (${e.pain_n} van ${e.starts})</div>
          <div class="metric" title="Volledige duur van afgesloten aanvallen die in de periode begonnen"><strong>${t("duration_mean",3600)} / ${t("duration_median",3600)}</strong>Gem. / med. duur in uren (${e.closed} van ${e.starts})</div>
        </div><p class="muted">${e.unknown_duration} met onbekende duur · ${e.active} actieve starts
          ${e.last_start!=null?a` · Laatste start: ${Lt(e.last_start)}`:l}</p>`:a`<p>Voor deze periode zijn er geen registraties.</p>`}
        <p class="muted">Dagen zonder registratie kunnen onbekend zijn. Bij onbekende eindtijd telt alleen de startdag.
          Headache Insights is een dagboek met beschrijvende statistiek. Verbanden kunnen toevallig zijn.
          Het stelt geen diagnoses en geeft geen behandeladvies.</p>
      </section>`}edit(e){this.editor=e,this.updateComplete.then(()=>{this.renderRoot.querySelector("headache-attack-wizard")?.scrollIntoView({block:"nearest"})})}renderFilters(){let e=this.period();return a`<form class="row filters" ?hidden=${this.section==="data"} @submit=${this.filtersSubmit}>
      <label>Vanaf <input type="date" name="from" required .value=${e.from}></label>
      <label>Tot (exclusief) <input type="date" name="until" required .value=${e.until}></label>
      <label>Type <input name="category" maxlength="300" .value=${e.category}></label>
      <button ?disabled=${this.busy}>Filter toepassen</button>
    </form>`}renderDiary(e){return a`<div class="panel" ?hidden=${this.section!=="diary"}>
      <section class="feature" aria-label="Aanval registreren">
        ${e.active.map(t=>a`<div class="active-attack">
          <strong>Actieve aanval</strong>
          <p>Loopt ${Math.max(0,Math.floor((this.tick/1e3-t.start)/60))} min</p>
          <div class="row">
            <button class="primary" ?disabled=${this.busy} @click=${()=>this.mutate("stop",{episode_id:t.id,version:t.version})}>Aanval stoppen</button>
            <button ?disabled=${this.busy} @click=${()=>this.edit(t)}>Details aanpassen</button>
          </div>
        </div>`)}
        <div class="row">
          ${e.active.length?l:a`<button class="primary" ?disabled=${this.busy}
            @click=${()=>this.mutate("start")}>Start hoofdpijnaanval</button>`}
          <button ?disabled=${this.busy} @click=${()=>this.edit("new")}>Aanval achteraf toevoegen</button>
        </div>
        ${this.editForm()}
      </section>
      ${Je(e.episodes,e.stats.records??e.episodes.length,e.more,this.busy,t=>this.edit(t),t=>{window.confirm("Deze registratie verwijderen?")&&this.mutate("delete",{episode_id:t.id,version:t.version})},()=>this.load(!0))}
    </div>`}renderAnalysis(e,t){return a`<div class="panel" ?hidden=${this.section!=="analysis"}>
      <div class="feature">${this.stats(e.stats)}</div>
      ${e.analysis?a`<div class="feature panel">${rt(e.analysis)}</div>`:l}
      <section class="feature">
        <h3>Verkennende verbanden</h3>
        <button aria-expanded=${this.showingPatterns} @click=${()=>{this.showingPatterns=!this.showingPatterns}}>
          ${this.showingPatterns?"Verbanden sluiten":"Verbanden bekijken"}</button>
        ${this.showingPatterns?V(t,a`<headache-insights-patterns .zone=${this.zone}
          @pattern-alert-settings-changed=${()=>{this.resetPatternNotice(),this.checkPatternNotice()}}
          .request=${(i,n)=>t===this.generation?this.request(i,n):Promise.reject({code:"unauthorized"})}>
        </headache-insights-patterns>`):l}
      </section>
      <div class="feature panel">${this.reportSection()}</div>
    </div>`}renderData(e){return a`<div class="panel" ?hidden=${this.section!=="data"}>
      <section class="feature">
        <h3>Import en export</h3>
        <div class="row">
          <button aria-expanded=${this.importing} @click=${()=>{this.importing=!this.importing}}>
            ${this.importing?"CSV-import sluiten":"CSV importeren"}</button>
          <button ?disabled=${this.busy} @click=${this.downloadCsv}>
            ${this.exportCursor?"Volgend CSV-deel downloaden":"Mijn dagboek als CSV downloaden"}
          </button>
        </div>
        ${this.exportMessage?a`<p role="status">${this.exportMessage}</p>`:l}
        ${this.importing?V(e,a`<headache-csv-import .zone=${this.zone}
          .request=${(t,i)=>e===this.generation?this.request(t,i):Promise.reject({code:"unauthorized"})}
          @diary-changed=${()=>{e===this.generation&&this.load()}}>
        </headache-csv-import>`):l}
      </section>
      <section class="feature">
        <h3>Bronnen</h3>
        <button aria-expanded=${this.showingSources} @click=${()=>{this.showingSources=!this.showingSources}}>
          ${this.showingSources?"Mijn HA-bronnen sluiten":"Mijn HA-bronnen"}</button>
        ${this.showingSources?V(e,a`<headache-insights-sources .states=${this.current?.states}
          .request=${(t,i)=>e===this.generation?this.request(t,i):Promise.reject({code:"unauthorized"})}>
        </headache-insights-sources>`):l}
      </section>
      <details class="feature">
        <summary>Privacy</summary>
        <p>Hostbeheerders en Home Assistant-back-ups kunnen opgeslagen dagboekgegevens inzien.</p>
        <button ?disabled=${this.busy} @click=${()=>{window.confirm("Je dagboek en persoonlijke instellingen permanent wissen?")&&this.mutate("clear")}}>Mijn dagboek wissen</button>
      </details>
    </div>`}render(){let e=this.data,t=this.generation;return a`<ha-card>
      <header class="card-header">
        <ha-icon icon="mdi:notebook-outline" aria-hidden="true"></ha-icon><h2>Headache Insights</h2>
      </header>
      ${this.patternNotice?a`<aside class="metric" role="status">
        <strong>Patroonmelding · ${this.patternNotice.category}</strong>
        <p>Een conditie die in je eerdere registraties vaker voorkwam is gemeten.
          In beide tijdhelften was de waarde vóór geregistreerde starts
          ${this.patternNotice.direction==="higher"?"hoger":"lager"}.
          De analyse bevat ${this.patternNotice.cases} gematchte starts en ${this.patternNotice.references} referentievensters.</p>
        <p class="muted">Het verband kan toevallig zijn. Deze melding geeft geen medische voorspelling.</p>
        <button @click=${()=>{this.patternNotice=void 0}}>Melding sluiten</button>
      </aside>`:l}
      ${this.error?a`<p role="alert">${this.error}</p>`:l}
      ${this.busy?a`<p role="status">Bezig…</p>`:l}
      ${e?a`
        <nav class="sections" aria-label="Kaartonderdelen">
          ${qt.map(([i,n,o])=>a`
            <button aria-pressed=${this.section===i} @click=${()=>{this.section=i}}>
              <ha-icon icon=${o} aria-hidden="true"></ha-icon>${n}
            </button>`)}
        </nav>
        ${this.renderFilters()}
        ${this.renderDiary(e)}
        ${this.renderAnalysis(e,t)}
        ${this.renderData(t)}
      `:a`<button ?disabled=${this.busy} @click=${()=>this.load()}>Dagboek laden</button>`}
    </ha-card>`}};customElements.define("headache-insights-card",we);var Bt=window;(Bt.customCards??=[]).push({type:"headache-insights-card",name:"Headache Insights",description:"Je persoonlijke hoofdpijndagboek en beschrijvende statistieken."});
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

lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
