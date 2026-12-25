var V=globalThis,U=V.ShadowRoot&&(V.ShadyCSS===void 0||V.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,te=Symbol(),$e=new WeakMap,D=class{constructor(i,e,t){if(this._$cssResult$=!0,t!==te)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o,e=this.t;if(U&&i===void 0){let t=e!==void 0&&e.length===1;t&&(i=$e.get(e)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),t&&$e.set(e,i))}return i}toString(){return this.cssText}},ye=r=>new D(typeof r=="string"?r:r+"",void 0,te),$=(r,...i)=>{let e=r.length===1?r[0]:i.reduce((t,s,n)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+r[n+1],r[0]);return new D(e,r,te)},_e=(r,i)=>{if(U)r.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of i){let t=document.createElement("style"),s=V.litNonce;s!==void 0&&t.setAttribute("nonce",s),t.textContent=e.cssText,r.appendChild(t)}},ie=U?r=>r:r=>r instanceof CSSStyleSheet?(i=>{let e="";for(let t of i.cssRules)e+=t.cssText;return ye(e)})(r):r;var{is:it,defineProperty:st,getOwnPropertyDescriptor:nt,getOwnPropertyNames:rt,getOwnPropertySymbols:at,getPrototypeOf:ot}=Object,B=globalThis,we=B.trustedTypes,lt=we?we.emptyScript:"",dt=B.reactiveElementPolyfillSupport,z=(r,i)=>r,se={toAttribute(r,i){switch(i){case Boolean:r=r?lt:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,i){let e=r;switch(i){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},Se=(r,i)=>!it(r,i),ke={attribute:!0,type:String,converter:se,reflect:!1,useDefault:!1,hasChanged:Se};Symbol.metadata??=Symbol("metadata"),B.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,e=ke){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(i,e),!e.noAccessor){let t=Symbol(),s=this.getPropertyDescriptor(i,t,e);s!==void 0&&st(this.prototype,i,s)}}static getPropertyDescriptor(i,e,t){let{get:s,set:n}=nt(this.prototype,i)??{get(){return this[e]},set(o){this[e]=o}};return{get:s,set(o){let c=s?.call(this);n?.call(this,o),this.requestUpdate(i,c,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??ke}static _$Ei(){if(this.hasOwnProperty(z("elementProperties")))return;let i=ot(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(z("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(z("properties"))){let e=this.properties,t=[...rt(e),...at(e)];for(let s of t)this.createProperty(s,e[s])}let i=this[Symbol.metadata];if(i!==null){let e=litPropertyMetadata.get(i);if(e!==void 0)for(let[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let s=this._$Eu(e,t);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let e=[];if(Array.isArray(i)){let t=new Set(i.flat(1/0).reverse());for(let s of t)e.unshift(ie(s))}else i!==void 0&&e.push(ie(i));return e}static _$Eu(i,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(i.set(t,this[t]),delete this[t]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _e(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,e,t){this._$AK(i,t)}_$ET(i,e){let t=this.constructor.elementProperties.get(i),s=this.constructor._$Eu(i,t);if(s!==void 0&&t.reflect===!0){let n=(t.converter?.toAttribute!==void 0?t.converter:se).toAttribute(e,t.type);this._$Em=i,n==null?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(i,e){let t=this.constructor,s=t._$Eh.get(i);if(s!==void 0&&this._$Em!==s){let n=t.getPropertyOptions(s),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:se;this._$Em=s;let c=o.fromAttribute(e,n.type);this[s]=c??this._$Ej?.get(s)??c,this._$Em=null}}requestUpdate(i,e,t,s=!1,n){if(i!==void 0){let o=this.constructor;if(s===!1&&(n=this[i]),t??=o.getPropertyOptions(i),!((t.hasChanged??Se)(n,e)||t.useDefault&&t.reflect&&n===this._$Ej?.get(i)&&!this.hasAttribute(o._$Eu(i,t))))return;this.C(i,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,e,{useDefault:t,reflect:s,wrapped:n},o){t&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,o??e??this[i]),n!==!0||o!==void 0)||(this._$AL.has(i)||(this.hasUpdated||t||(e=void 0),this._$AL.set(i,e)),s===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[s,n]of t){let{wrapped:o}=n,c=this[s];o!==!0||this._$AL.has(s)||c===void 0||this.C(s,void 0,n,c)}}let i=!1,e=this._$AL;try{i=this.shouldUpdate(e),i?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw i=!1,this._$EM(),t}i&&this._$AE(e)}willUpdate(i){}_$AE(i){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(i){}firstUpdated(i){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[z("elementProperties")]=new Map,y[z("finalized")]=new Map,dt?.({ReactiveElement:y}),(B.reactiveElementVersions??=[]).push("2.1.2");var re=globalThis,je=r=>r,I=re.trustedTypes,Ae=I?I.createPolicy("lit-html",{createHTML:r=>r}):void 0,ae="$lit$",_=`lit$${Math.random().toFixed(9).slice(2)}$`,oe="?"+_,ct=`<${oe}>`,A=document,O=()=>A.createComment(""),H=r=>r===null||typeof r!="object"&&typeof r!="function",le=Array.isArray,Pe=r=>le(r)||typeof r?.[Symbol.iterator]=="function",ne=`[ 	
\f\r]`,M=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ee=/-->/g,Te=/>/g,S=RegExp(`>|${ne}(?:([^\\s"'>=/]+)(${ne}*=${ne}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Re=/'/g,Ce=/"/g,De=/^(?:script|style|textarea|title)$/i,de=r=>(i,...e)=>({_$litType$:r,strings:i,values:e}),a=de(1),zt=de(2),Mt=de(3),g=Symbol.for("lit-noChange"),l=Symbol.for("lit-nothing"),xe=new WeakMap,j=A.createTreeWalker(A,129);function ze(r,i){if(!le(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ae!==void 0?Ae.createHTML(i):i}var Me=(r,i)=>{let e=r.length-1,t=[],s,n=i===2?"<svg>":i===3?"<math>":"",o=M;for(let c=0;c<e;c++){let d=r[c],u,h,p=-1,m=0;for(;m<d.length&&(o.lastIndex=m,h=o.exec(d),h!==null);)m=o.lastIndex,o===M?h[1]==="!--"?o=Ee:h[1]!==void 0?o=Te:h[2]!==void 0?(De.test(h[2])&&(s=RegExp("</"+h[2],"g")),o=S):h[3]!==void 0&&(o=S):o===S?h[0]===">"?(o=s??M,p=-1):h[1]===void 0?p=-2:(p=o.lastIndex-h[2].length,u=h[1],o=h[3]===void 0?S:h[3]==='"'?Ce:Re):o===Ce||o===Re?o=S:o===Ee||o===Te?o=M:(o=S,s=void 0);let v=o===S&&r[c+1].startsWith("/>")?" ":"";n+=o===M?d+ct:p>=0?(t.push(u),d.slice(0,p)+ae+d.slice(p)+_+v):d+_+(p===-2?c:v)}return[ze(r,n+(r[e]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),t]},N=class r{constructor({strings:i,_$litType$:e},t){let s;this.parts=[];let n=0,o=0,c=i.length-1,d=this.parts,[u,h]=Me(i,e);if(this.el=r.createElement(u,t),j.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(s=j.nextNode())!==null&&d.length<c;){if(s.nodeType===1){if(s.hasAttributes())for(let p of s.getAttributeNames())if(p.endsWith(ae)){let m=h[o++],v=s.getAttribute(p).split(_),C=/([.?@])?(.*)/.exec(m);d.push({type:1,index:n,name:C[2],strings:v,ctor:C[1]==="."?G:C[1]==="?"?K:C[1]==="@"?W:T}),s.removeAttribute(p)}else p.startsWith(_)&&(d.push({type:6,index:n}),s.removeAttribute(p));if(De.test(s.tagName)){let p=s.textContent.split(_),m=p.length-1;if(m>0){s.textContent=I?I.emptyScript:"";for(let v=0;v<m;v++)s.append(p[v],O()),j.nextNode(),d.push({type:2,index:++n});s.append(p[m],O())}}}else if(s.nodeType===8)if(s.data===oe)d.push({type:2,index:n});else{let p=-1;for(;(p=s.data.indexOf(_,p+1))!==-1;)d.push({type:7,index:n}),p+=_.length-1}n++}}static createElement(i,e){let t=A.createElement("template");return t.innerHTML=i,t}};function E(r,i,e=r,t){if(i===g)return i;let s=t!==void 0?e._$Co?.[t]:e._$Cl,n=H(i)?void 0:i._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(r),s._$AT(r,e,t)),t!==void 0?(e._$Co??=[])[t]=s:e._$Cl=s),s!==void 0&&(i=E(r,s._$AS(r,i.values),s,t)),i}var F=class{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:e},parts:t}=this._$AD,s=(i?.creationScope??A).importNode(e,!0);j.currentNode=s;let n=j.nextNode(),o=0,c=0,d=t[0];for(;d!==void 0;){if(o===d.index){let u;d.type===2?u=new x(n,n.nextSibling,this,i):d.type===1?u=new d.ctor(n,d.name,d.strings,this,i):d.type===6&&(u=new Z(n,this,i)),this._$AV.push(u),d=t[++c]}o!==d?.index&&(n=j.nextNode(),o++)}return j.currentNode=A,s}p(i){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(i,t,e),e+=t.strings.length-2):t._$AI(i[e])),e++}},x=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,e,t,s){this.type=2,this._$AH=l,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=t,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,e=this._$AM;return e!==void 0&&i?.nodeType===11&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=E(this,i,e),H(i)?i===l||i==null||i===""?(this._$AH!==l&&this._$AR(),this._$AH=l):i!==this._$AH&&i!==g&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):Pe(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==l&&H(this._$AH)?this._$AA.nextSibling.data=i:this.T(A.createTextNode(i)),this._$AH=i}$(i){let{values:e,_$litType$:t}=i,s=typeof t=="number"?this._$AC(i):(t.el===void 0&&(t.el=N.createElement(ze(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===s)this._$AH.p(e);else{let n=new F(s,this),o=n.u(this.options);n.p(e),this.T(o),this._$AH=n}}_$AC(i){let e=xe.get(i.strings);return e===void 0&&xe.set(i.strings,e=new N(i)),e}k(i){le(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,s=0;for(let n of i)s===e.length?e.push(t=new r(this.O(O()),this.O(O()),this,this.options)):t=e[s],t._$AI(n),s++;s<e.length&&(this._$AR(t&&t._$AB.nextSibling,s),e.length=s)}_$AR(i=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);i!==this._$AB;){let t=je(i).nextSibling;je(i).remove(),i=t}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},T=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,e,t,s,n){this.type=1,this._$AH=l,this._$AN=void 0,this.element=i,this.name=e,this._$AM=s,this.options=n,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=l}_$AI(i,e=this,t,s){let n=this.strings,o=!1;if(n===void 0)i=E(this,i,e,0),o=!H(i)||i!==this._$AH&&i!==g,o&&(this._$AH=i);else{let c=i,d,u;for(i=n[0],d=0;d<n.length-1;d++)u=E(this,c[t+d],e,d),u===g&&(u=this._$AH[d]),o||=!H(u)||u!==this._$AH[d],u===l?i=l:i!==l&&(i+=(u??"")+n[d+1]),this._$AH[d]=u}o&&!s&&this.j(i)}j(i){i===l?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},G=class extends T{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===l?void 0:i}},K=class extends T{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==l)}},W=class extends T{constructor(i,e,t,s,n){super(i,e,t,s,n),this.type=5}_$AI(i,e=this){if((i=E(this,i,e,0)??l)===g)return;let t=this._$AH,s=i===l&&t!==l||i.capture!==t.capture||i.once!==t.once||i.passive!==t.passive,n=i!==l&&(t===l||s);s&&this.element.removeEventListener(this.name,this,t),n&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},Z=class{constructor(i,e,t){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(i){E(this,i)}},Oe={M:ae,P:_,A:oe,C:1,L:Me,R:F,D:Pe,V:E,I:x,H:T,N:K,U:W,B:G,F:Z},ut=re.litHtmlPolyfillSupport;ut?.(N,x),(re.litHtmlVersions??=[]).push("3.3.3");var He=(r,i,e)=>{let t=e?.renderBefore??i,s=t._$litPart$;if(s===void 0){let n=e?.renderBefore??null;t._$litPart$=s=new x(i.insertBefore(O(),n),n,void 0,e??{})}return s._$AI(r),s};var ce=globalThis,b=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=He(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return g}};b._$litElement$=!0,b.finalized=!0,ce.litElementHydrateSupport?.({LitElement:b});var ht=ce.litElementPolyfillSupport;ht?.({LitElement:b});(ce.litElementVersions??=[]).push("4.2.2");var w={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},P=r=>(...i)=>({_$litDirective$:r,values:i}),k=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,e,t){this._$Ct=i,this._$AM=e,this._$Ci=t}_$AS(i,e){return this.update(i,e)}update(i,e){return this.render(...e)}};var{I:Jt}=Oe;var Ne=r=>r.strings===void 0;var pt={},J=(r,i=pt)=>r._$AH=i;var Y=P(class extends k{constructor(){super(...arguments),this.key=l}render(r,i){return this.key=r,i}update(r,[i,e]){return i!==this.key&&(J(r),this.key=i),e}});var f=P(class extends k{constructor(r){if(super(r),r.type!==w.PROPERTY&&r.type!==w.ATTRIBUTE&&r.type!==w.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Ne(r))throw Error("`live` bindings can only contain a single expression")}render(r){return r}update(r,[i]){if(i===g||i===l)return i;let e=r.element,t=r.name;if(r.type===w.PROPERTY){if(i===e[t])return g}else if(r.type===w.BOOLEAN_ATTRIBUTE){if(!!i===e.hasAttribute(t))return g}else if(r.type===w.ATTRIBUTE&&e.getAttribute(t)===i+"")return g;return J(r),i}});var mt=192*1024,gt={start:"Start (verplicht)",start_time:"Starttijd apart",start_offset:"Startoffset (minuten of +uu:mm)",end:"Einde",end_time:"Eindtijd apart",end_offset:"Eindoffset (minuten of +uu:mm)",duration:"Duur",pain:"Pijnscore",category:"Zelfgerapporteerd type",location:"Pijnlocatie",symptoms:"Symptomen",prodrome:"Voorafgaande verschijnselen",factors:"Vermoedelijke factoren",impact:"Activiteit of impact",medication:"Gemelde medicatie",relief:"Ervaren verlichting",notes:"Notitie",record_id:"Stabiele bronrecord-ID",timezone:"Tijdzone per rij"},Le={start:"Meettijdstip (verplicht)",start_time:"Tijd apart",start_offset:"UTC-offset (minuten of +uu:mm)",source:"Bronkolom",quality:"Kwaliteit (optioneel)"},bt={...Le,metric:"Meetcategorie",value:"Meetwaarde",unit:"Eenheid"},ft=new Set(["location","symptoms","prodrome","factors","impact","medication","relief"]),R={new:"Nieuw",duplicate:"Dubbel",invalid:"Ongeldig",conflict:"Conflict",removed:"Eerder verwijderd",update:"Bestaande registratie bijwerken",skip:"Overslaan",measurement_source_required:"Koppel een bronkolom of vul een vaste bronnaam in.",measurement_columns_required:"Koppel de waarde en kies een meetcategorie en eenheid.",measurement_wide_columns:"Kies per meetkolom een verschillende kolom en categorie. Vul ook de eenheid in.",measurement_metadata:"Bron, meetcategorie of eenheid ontbreekt of is te lang.",measurement_invalid_value:"De waarde is geen geldig eindig getal.",measurement_future:"Het meettijdstip ligt in de toekomst.",measurement_limit:"Kies maximaal 4000 metingen per bestand.",measurement_in_file_conflict:"Dezelfde bron, categorie en tijd staan met verschillende gegevens in het bestand.",measurement_existing_conflict:"Er staat al een andere meting voor deze bron, categorie en tijd.",csv_size:"Kies een CSV van maximaal 192 KiB.",csv_encoding:"De tekstcodering klopt niet. Kies de codering van je bestand.",csv_limits:"De CSV overschrijdt de limiet voor rijen, kolommen of veldlengte.",csv_malformed:"De CSV bevat een onjuist geciteerd veld.",csv_open_headers:"De kolommen horen niet bij Headache Insights v1. Kies anders Generieke CSV.",csv_header:"De gekozen headerregel is niet gevonden.",csv_empty:"Er zijn geen gegevensrijen.",csv_data_start:"De eerste gegevensregel moet na de headerregel komen.",csv_headers_changed:"De kolommen zijn veranderd. Controleer en koppel ze opnieuw.",csv_mapping_start:"Koppel een kolom aan Start.",csv_mapping_column:"Een gekoppelde kolom ontbreekt.",csv_missing_start:"Begintijd ontbreekt.",csv_incomplete_end:"Einddatum ontbreekt.",csv_invalid_duration:"Duur past niet bij de gekozen eenheid of notatie.",csv_duration_conflict:"Eindtijd en duur spreken elkaar tegen.",csv_invalid_offset:"Gebruik offsetminuten of een offset zoals +02:00.",csv_offset_conflict:"De tijdstempel heeft een andere offset dan de offsetkolom.",csv_row_width:"Aantal velden wijkt af van de header.",csv_field_length:"Een gekoppeld veld is te lang.",csv_in_file_duplicate:"Identieke rij in deze CSV.",csv_existing_duplicate:"Al eerder geregistreerd.",csv_previously_deleted:"Een eerdere registratie is verwijderd.",csv_possible_match:"De tijd of bronrecord-ID komt overeen met een andere registratie.",csv_in_file_source:"Dezelfde bronrecord-ID staat meermaals in deze CSV. Corrigeer of splits het bestand.",csv_preview_changed:"Het dagboek of de invoer is veranderd. Maak opnieuw een preview.",csv_multiple_updates:"Meerdere rijen werken dezelfde registratie bij. Kies \xE9\xE9n update.",invalid_time:"Datum of tijd past niet bij het gekozen formaat.",invalid_interval:"Controleer de volgorde en datum van de tijden.",ambiguous_local_time:"Lokale tijd is dubbelzinnig of bestaat niet. Gebruik een offset of kies expliciet bij de instellingen.",invalid_pain:"Pijnscore past niet bij de gekozen schaal.",invalid_timezone:"Gebruik een IANA-tijdzone zoals Europe/Amsterdam."};function Q(r,i){if(i==null)return new Date(r*1e3).toLocaleString();let e=new Date((r+i*60)*1e3).toLocaleString(void 0,{timeZone:"UTC"}),t=Math.abs(i),s=String(Math.floor(t/60)).padStart(2,"0"),n=String(t%60).padStart(2,"0");return`${e} \xB7 UTC${i<0?"-":"+"}${s}:${n}`}var ue=class extends b{constructor(){super(...arguments);this.zone="UTC";this.busy=!1;this.message="";this.file="";this.fileName="";this.rules={encoding:"utf-8-sig",preset:"migraine_buddy",timezone:"",date_format:"iso",duration_unit:"minutes",decimal:".",dst:"reject",pain_scale:10,missing:[],tag_separator:"",mapping:{}};this.corrections={};this.decisions={};this.dirty=!1;this.page=0;this.batches=[];this.profiles=[];this.selectedProfile=""}static{this.properties={request:{attribute:!1},zone:{attribute:!1},busy:{state:!0},message:{state:!0},rules:{state:!0},inspection:{state:!0},preview:{state:!0},batches:{state:!0},profiles:{state:!0},selectedProfile:{state:!0},page:{state:!0},storedObservations:{state:!0},dirty:{state:!0},decisions:{state:!0},fileName:{state:!0}}}static{this.styles=$`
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
  `}connectedCallback(){super.connectedCallback(),this.run(async()=>this.refreshLists())}send(e,t={}){return this.request("import_"+e,t)}async run(e){if(!(this.busy||!this.request)){this.busy=!0,this.message="";try{await e()}catch(t){this.message=R[t.code??""]??"De importactie is niet uitgevoerd."}finally{this.busy=!1}}}fileArgs(){let{timezone:e,...t}=this.rules;return{file:this.file,rules:{...t,timezone:e||this.zone}}}changeRules(e,t=!1){if(this.rules={...this.rules,...e},this.dirty=!0,t){this.inspection=void 0,this.preview=void 0,this.corrections={},this.selectedProfile="";let{signature:s,...n}=this.rules;this.rules={...n,mapping:{},wide_columns:[]}}}chooseFile(e){let t=e.target.files?.[0];this.file="",this.fileName="",this.changeRules({delimiter:void 0,header:void 0,data_start:void 0,...this.inspection?.preset==="headache_insights_v1"?{preset:"migraine_buddy"}:{}},!0),t&&this.run(async()=>{if(!t.size||t.size>mt){this.message=R.csv_size;return}let s=new Uint8Array(await t.arrayBuffer()),n="";for(let o of s)n+=String.fromCharCode(o);this.file=btoa(n),this.fileName=t.name,await this.inspectFile()})}changeTarget(e){this.changeRules({delimiter:void 0,header:void 0,data_start:void 0,...e},!0),this.file&&this.run(()=>this.inspectFile())}async inspectFile(){let e=await this.send("inspect",this.fileArgs());this.inspection=e,this.changeRules({delimiter:e.delimiter,header:e.header,data_start:e.data_start,signature:e.signature,mapping:e.mapping,date_format:e.date_format,preset:e.preset,...e.preset==="migraine_buddy"?{duration_unit:"hours_minutes",decimal:e.date_format==="dmy_dash_short"?",":"."}:this.rules.preset==="migraine_buddy"?{duration_unit:"minutes",decimal:"."}:{}})}async refreshLists(){[this.batches,this.profiles]=await Promise.all([this.send("batches"),this.send("mapping_list")])}async loadProfile(e){let t=await this.send("mapping_read",{name:e});if(t.signature!==this.inspection?.signature||(t.rules.target??"episodes")!==(this.rules.target??"episodes")||this.rules.target==="observations"&&(t.rules.layout??"long")!==(this.rules.layout??"long")){this.message=R.csv_headers_changed;return}let{delimiter:s,header:n,data_start:o}=this.inspection;this.rules={...t.rules,delimiter:s,header:n,data_start:o},this.selectedProfile=e,this.dirty=!0,this.preview=void 0,this.corrections={}}saveProfile(){let e=window.prompt("Naam van het importprofiel",this.selectedProfile)?.trim();!e||e.length>60||this.profiles.some(t=>t.name===e)&&!window.confirm("Dit importprofiel overschrijven?")||this.run(async()=>{await this.send("mapping_save",{...this.fileArgs(),name:e}),this.selectedProfile=e,await this.refreshLists(),this.message="Importprofiel opgeslagen."})}async makePreview(){this.preview=await this.send("preview",{...this.fileArgs(),corrections:this.corrections}),this.dirty=!1,this.decisions={},this.page=0}selectedCount(e){return e.rows.filter(t=>(this.decisions[t.key??t.row]??(t.status==="new"?"new":"skip"))!=="skip").length}async commit(){if(!this.preview||this.dirty)return;let e=this.selectedCount(this.preview);if(!e||!window.confirm(`${e} geselecteerde ${this.rules.target==="observations"?"metingen":"rijen"} verwerken? Alle overige rijen worden overgeslagen.`))return;let t=await this.send("commit",{...this.fileArgs(),corrections:this.corrections,decisions:this.decisions,token:this.preview.token,confirmed:!0});this.preview=void 0,this.corrections={},t.target==="observations"?await this.refreshObservations():this.dispatchEvent(new Event("diary-changed")),await this.refreshLists(),this.message=`${t.created} toegevoegd, ${t.updated} bijgewerkt, ${t.skipped} overgeslagen.`}async refreshObservations(){this.storedObservations=await this.send("observations")}async rollback(e){let t=e.batch_id;if(!window.confirm("De wijzigingen uit deze batch terugdraaien?"))return;let s=await this.send("rollback",{batch_id:t,confirmed:!0});if(s.conflicts.length){this.message=`${s.conflicts.length} metingen of registraties zijn later gewijzigd of verwijderd. De batch is niet teruggedraaid.`;return}this.dirty=!0,e.target==="observations"?await this.refreshObservations():this.dispatchEvent(new Event("diary-changed")),await this.refreshLists(),this.message=s.undone===1?"1 wijziging teruggedraaid.":`${s.undone} wijzigingen teruggedraaid.`}select(e,t,s,n){return a`<label>${e}<select @change=${o=>n(o.target.value)}>
      ${t.map(([o,c])=>a`<option value=${o} .selected=${f(o===s)}>${c}</option>`)}
    </select></label>`}input(e,t,s,n="text"){return a`<label>${e}<input type=${n} .value=${f(String(t))}
      @change=${o=>s(o.target.value)}></label>`}parsing(){let e=this.rules;return a`
      <div class="grid">
        ${this.select("Importtype",[["episodes","Hoofdpijnaanvallen"],["observations","Historische sensormetingen"]],e.target??"episodes",t=>this.changeTarget({target:t,preset:t==="episodes"?"migraine_buddy":"generic"}))}
        ${e.target==="observations"?this.select("Indeling",[["long","Long-form (\xE9\xE9n meting per rij)"],["wide","Wide-form (meerdere meetkolommen)"]],e.layout??"long",t=>this.changeTarget({layout:t})):this.select("Preset",[["generic","Generieke CSV"],["migraine_buddy","Migraine Buddy (NL/EN)"],["headache_insights_v1","Headache Insights v1"]],e.preset,t=>this.changeRules({preset:t,header:void 0,data_start:void 0,delimiter:void 0,duration_unit:t==="migraine_buddy"?"hours_minutes":"minutes",decimal:"."},!0))}
        ${this.select("Tekstcodering",[["utf-8-sig","UTF-8"],["cp1252","Windows-1252"],["iso-8859-1","ISO-8859-1"]],e.encoding,t=>this.changeRules({encoding:t},!0))}
        ${this.select("Scheidingsteken",[["","Automatisch"],[",","Komma"],[";","Puntkomma"],["	","Tab"]],e.delimiter??"",t=>this.changeRules({delimiter:t||void 0,header:void 0,data_start:void 0},!0))}
        ${this.input("Headerregel",e.header??"",t=>this.changeRules({header:t?Number(t):void 0,data_start:void 0},!0),"number")}
        ${this.input("Eerste gegevensregel",e.data_start??"",t=>this.changeRules({data_start:t?Number(t):void 0},!0),"number")}
      </div>
      <button ?disabled=${!this.file} @click=${()=>this.run(()=>this.inspectFile())}>CSV lezen</button>`}mappingEditor(e){let t=this.rules,s=t.target==="observations",n=s&&t.layout==="wide",o=s?n?Le:bt:gt,c=e.headers.map((d,u)=>[String(u),`${u+1}. ${d||"(lege header)"}`]);return a`<section>
      <h4>Kolommen koppelen</h4>
      <details><summary>Voorbeeld uit het bestand</summary>
        ${e.sample.map(d=>a`<p>Rij ${d.row} · ${d.cells.join(" | ")}</p>`)}
      </details>
      <div class="row">
        ${this.select("Opgeslagen profiel",[["","Kies een passend profiel"],...this.profiles.filter(d=>d.signature===e.signature&&d.target===(t.target??"episodes")&&(!s||d.layout===(t.layout??"long"))).map(({name:d})=>[d,d])],this.selectedProfile,d=>{d?this.run(()=>this.loadProfile(d)):this.selectedProfile=""})}
        <button @click=${this.saveProfile}>Profiel opslaan / dupliceren</button>
      </div>
      <div class="grid">
        ${Object.entries(o).map(([d,u])=>{let h=t.mapping[d];return ft.has(d)?a`<label>${u}<select multiple size="3"
            @change=${p=>{let m={...t.mapping},v=Array.from(p.target.selectedOptions,C=>Number(C.value));v.length?m[d]=v:delete m[d],this.changeRules({mapping:m})}}>
            ${c.map(([p,m])=>a`<option value=${p}
              .selected=${f((Array.isArray(h)?h:[h]).includes(Number(p)))}>${m}</option>`)}
          </select></label>`:this.select(u,[["","Overslaan"],...c],String(h??""),p=>{let m={...t.mapping};p?m[d]=Number(p):delete m[d],this.changeRules({mapping:m})})})}
      </div>
      ${s?this.sensorMapping(n,c):l}
      <details><summary>Datums, getallen en labels</summary><div class="grid">
        ${this.select("Datumformaat",[["iso","ISO 8601"],["dmy_dash_short","d-m-jj uu:mm"],["dmy_slash","d/m/jjjj uu:mm"],["dmy_dash","d-m-jjjj uu:mm"],["mdy_slash","m/d/jjjj uu:mm"],["mdy_slash_short","m/d/jj uu:mm"],["mdy_ampm","m/d/jjjj u:mm AM/PM"]],t.date_format,d=>this.changeRules({date_format:d}))}
        ${s?l:this.select("Duureenheid",[["minutes","Minuten"],["hours","Uren"],["hh:mm","uu:mm"],["hours_minutes","3h 33m"]],t.duration_unit,d=>this.changeRules({duration_unit:d}))}
        ${this.select("Decimaalteken",[[".","Punt"],[",","Komma"]],t.decimal,d=>this.changeRules({decimal:d}))}
        ${this.input("Tijdzone",t.timezone||this.zone,d=>this.changeRules({timezone:d}))}
        ${this.select("Dubbele lokale tijd",[["reject","Vraag correctie"],["earlier","Eerste voorkomen"],["later","Tweede voorkomen"]],t.dst,d=>this.changeRules({dst:d}))}
        ${s?l:this.input("Maximum bronschaal pijn (1\u2013100)",t.pain_scale,d=>this.changeRules({pain_scale:Number(d)}),"number")}
        ${s?l:this.input("Labels scheiden op",t.tag_separator,d=>this.changeRules({tag_separator:d}))}
        ${this.input("Onbekende waarden (;-gescheiden)",t.missing.join(";"),d=>this.changeRules({missing:d.split(";").map(u=>u.trim()).filter(Boolean)}))}
        ${s?l:this.input("Type-aliases (oud=nieuw; oud=nieuw)",Object.entries(t.category_aliases??{}).map(([d,u])=>`${d}=${u}`).join("; "),d=>this.changeRules({category_aliases:Object.fromEntries(d.split(";").map(u=>u.split("=",2).map(h=>h.trim())).filter(([u,h])=>u&&h))}))}
        ${s?l:this.input("Bronnaam voor stabiele record-ID\u2019s",t.source??"",d=>this.changeRules({source:d.trim()||void 0}))}
      </div></details>
      <button @click=${()=>this.run(()=>this.makePreview())}>Importpreview maken</button>
    </section>`}sensorMapping(e,t){let s=this.rules.observation_defaults??{},n=this.rules.wide_columns??[],o=(d,u)=>this.input(d,s[u]??"",h=>this.changeRules({observation_defaults:{...s,[u]:h.trim()}})),c=(d,u)=>this.changeRules({wide_columns:n.map((h,p)=>p===d?{...h,...u}:h)});return a`<section>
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
    </section>`}observationText(e){return a`${Q(e.measured_at,e.offset_minutes)} · ${e.source} · ${e.metric}
      · ${e.value==null?"Onbekende waarde":e.value.toLocaleString()} ${e.unit}
      ${e.quality?a` · kwaliteit: ${e.quality}`:l}`}previewRow(e){let t=this.inspection;return a`<article>
      <strong>Rij ${e.row}${e.column===void 0?"":` \xB7 kolom ${e.column+1}`} · ${R[e.status]}</strong>
      ${e.observation?a`<p>${this.observationText(e.observation)}</p>`:l}
      ${e.previous_observation?a`<p>Bestaande meting · ${this.observationText(e.previous_observation)}</p>`:l}
      ${e.reason?a`<p>${R[e.reason]??e.reason}</p>`:l}
      ${e.record?a`<p>${Q(e.record.start,e.record.offset_minutes)}
        · ${e.record.end==null?"Duur onbekend":Q(e.record.end,e.record.end_offset_minutes)}
        · Pijnscore ${e.record.pain??"onbekend"} · ${e.record.category||"Type onbekend"}</p>`:l}
      ${e.target?a`<p>Mogelijke match · ${Q(e.target.start,e.target.offset_minutes)}
        · Pijnscore ${e.target.pain??"onbekend"} · ${e.target.category||"Type onbekend"}</p>`:l}
      ${e.status==="new"||e.choices?this.select("Actie",(e.choices??["new","skip"]).map(s=>[s,s==="new"?"Als nieuw toevoegen":s==="update"&&e.observation?"Bestaande meting bijwerken":R[s]]),this.decisions[e.key??e.row]??(e.status==="new"?"new":"skip"),s=>{this.decisions={...this.decisions,[e.key??e.row]:s}}):l}
      <details><summary>Bronwaarden bekijken of corrigeren</summary>
        ${Object.entries(e.original).map(([s,n])=>this.input(`${Number(s)+1}. ${t.headers[Number(s)]}`,this.corrections[e.row]?.[s]??n,o=>{let c=this.corrections[e.row]??{};this.corrections={...this.corrections,[e.row]:{...c,[s]:o}},this.dirty=!0}))}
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
          <p>${Object.entries(e.counts).map(([s,n])=>`${R[s]} ${n}`).join(" \xB7 ")}</p>
          ${this.dirty?a`<p>Maak een nieuwe preview na je wijzigingen.</p>`:l}
          ${!this.dirty&&!t?a`<p>Geen rijen geselecteerd om te verwerken.</p>`:l}
          ${e.rows.slice(this.page*20,(this.page+1)*20).map(s=>this.previewRow(s))}
          <div class="row">
            <button ?disabled=${!this.page} @click=${()=>this.page--}>Vorige rijen</button>
            <span>Pagina ${this.page+1} van ${Math.ceil(e.rows.length/20)}</span>
            <button ?disabled=${(this.page+1)*20>=e.rows.length} @click=${()=>this.page++}>Volgende rijen</button>
            <button ?disabled=${this.dirty||!t} @click=${()=>this.run(()=>this.commit())}>Geselecteerde rijen verwerken</button>
          </div>
        </section>`:l}
        <details><summary>Importprofielen beheren</summary>
          ${this.profiles.map(({name:s})=>a`<p>${s} <button @click=${()=>{window.confirm("Dit importprofiel verwijderen?")&&this.run(async()=>{await this.send("mapping_delete",{name:s}),s===this.selectedProfile&&(this.selectedProfile=""),await this.refreshLists()})}}>Verwijderen</button></p>`)}
        </details>
        <details><summary>Opgeslagen CSV-metingen</summary>
          <button @click=${()=>this.run(()=>this.refreshObservations())}>CSV-metingen laden</button>
          ${this.storedObservations?a`
            ${this.storedObservations.groups.length?a`<ul>
              ${this.storedObservations.groups.map(s=>a`<li>${s.source} · ${s.metric} · ${s.unit}
                · ${s.known} van ${s.count} waarden bekend
                · ${new Date(s.first*1e3).toLocaleString()} tot ${new Date(s.last*1e3).toLocaleString()}</li>`)}
            </ul><details><summary>Laatste ${this.storedObservations.rows.length} CSV-metingen</summary>
              <ul>${this.storedObservations.rows.map(s=>a`<li>${this.observationText(s)}</li>`)}</ul>
            </details>`:a`<p>Er zijn geen CSV-metingen opgeslagen.</p>`}
          `:l}
        </details>
        <details><summary>Eerdere batches</summary>
          ${this.batches.map(s=>a`<p>${new Date(s.created_at*1e3).toLocaleString()}
            · ${s.target==="observations"?"Sensormetingen":"Hoofdpijnaanvallen"} · ${s.created} toegevoegd · ${s.updated} bijgewerkt
            <button @click=${()=>this.run(()=>this.rollback(s))}>Terugdraaien</button></p>`)}
        </details>
      </fieldset>
    </section>`}};customElements.define("headache-csv-import",ue);function qe(r){let i=new Date;return i.setDate(i.getDate()+r),new Date(i.getTime()-i.getTimezoneOffset()*6e4).toISOString().slice(0,10)}var he=r=>new Date(r*1e3).toLocaleString(),vt=()=>({entity_id:"",attribute:"",category:"",unit:"",stale_minutes:180,enabled:!0,collect:!1}),$t={ok:"Beschikbaar",missing:"Geen actuele waarde",unavailable:"Niet beschikbaar",unknown:"Onbekende waarde",non_numeric:"Geen numerieke waarde",stale:"Verouderd",unit_mismatch:"Eenheid gewijzigd of wijkt af",forbidden:"Leesrecht ontbreekt",disabled:"Uitgeschakeld"},yt={source_forbidden:"Je hebt geen leesrecht voor deze entiteit.",source_non_numeric:"Kies een numerieke sensorwaarde of een numeriek attribuut.",source_unit_mismatch:"De opgegeven eenheid komt niet overeen met de gemelde eenheid.",source_duplicate:"Deze entiteit en dit veld zijn al aan dezelfde categorie gekoppeld.",source_missing:"Deze entiteit staat niet meer in Home Assistant. Kies een beschikbare entiteit.",source_limit:"Je kunt maximaal 32 bronnen koppelen.",history_disabled:"Schakel de bron in om Recorder-historie op te halen.",history_recorder_unavailable:"Recorder is uitgeschakeld, nog niet klaar of tijdelijk onbereikbaar.",history_period:"Kies een geldige periode van maximaal 31 dagen.",history_source_changed:"De bron is intussen gewijzigd. Open de historie opnieuw.",history_busy:"Er loopt al een Recorder-import voor jouw account.",history_too_many_rows:"Deze periode heeft te veel Recorder-rijen. Kies een kortere periode.",not_found:"Deze bron bestaat niet meer. Vernieuw het overzicht."},pe=class extends b{constructor(){super(...arguments);this.configs=[];this.entities=[];this.more=!1;this.busy=!1;this.error="";this.message="";this.revision=0}static{this.properties={request:{attribute:!1},states:{attribute:!1,noAccessor:!0},configs:{state:!0},draft:{state:!0},busy:{state:!0},error:{state:!0},message:{state:!0},entities:{state:!0},more:{state:!0},current:{state:!0},historySource:{state:!0},history:{state:!0}}}static{this.styles=$`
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
  `}set states(e){let t=this.previousStates;this.previousStates=e,!(!t||!e||t===e||!this.isConnected)&&this.configs.some(({enabled:s,entity_id:n})=>s&&t[n]!==e[n])&&this.scheduleRefresh()}connectedCallback(){super.connectedCallback(),this.run(()=>this.reload())}disconnectedCallback(){clearTimeout(this.refreshTimer),clearTimeout(this.staleTimer),super.disconnectedCallback()}send(e,t={}){return this.request("sources_"+e,t)}async run(e){if(!(this.busy||!this.request||!this.isConnected)){this.busy=!0,this.error="",this.message="";try{await e()}catch(t){this.error=yt[t.code??""]??"De bronactie kon niet worden uitgevoerd."}finally{this.busy=!1}}}scheduleRefresh(){this.refreshTimer||(this.refreshTimer=setTimeout(()=>{this.refreshTimer=void 0,this.isConnected&&(this.busy?this.scheduleRefresh():this.reload().catch(()=>{}))},350))}async reload(){let e=++this.revision,t=await this.send("list");if(e!==this.revision||!this.isConnected)return;this.configs=t,clearTimeout(this.staleTimer);let s=t.flatMap(({reading:n})=>n.status==="ok"&&n.fresh_for!=null?[n.fresh_for*1e3]:[]);s.length&&this.isConnected&&(this.staleTimer=setTimeout(()=>this.scheduleRefresh(),Math.min(...s)+100))}edit(e){this.draft=e?{source_id:e.id,entity_id:e.entity_id,attribute:e.attribute,category:e.category,unit:e.unit,stale_minutes:e.stale_minutes,enabled:!!e.enabled,collect:!!e.collect}:vt(),this.entities=[],this.more=!1,this.current=void 0,e?.reading.status!=="forbidden"&&e&&this.run(()=>this.loadPreview())}patch(e,t=!1){this.draft={...this.draft,...e},t&&(this.current=void 0)}search(e){e.preventDefault();let t=String(new FormData(e.currentTarget).get("query")??"");this.run(async()=>{let s=await this.send("search",{query:t});this.entities=s.entities,this.more=s.more,s.entities.length||(this.message="Geen leesbare entiteiten gevonden.")})}async loadPreview(){let{entity_id:e,attribute:t,unit:s,stale_minutes:n}=this.draft;e&&(this.current=await this.send("preview",{entity_id:e,attribute:t,unit:s,stale_minutes:n}))}async selectEntity(e){this.patch({entity_id:e,attribute:"",unit:""},!0),this.entities=[],this.more=!1,await this.loadPreview()}save(e){e.preventDefault();let t=this.draft;this.run(async()=>{await this.send("save",t),this.draft=void 0,this.current=void 0,await this.reload(),this.message="Bronkoppeling opgeslagen."})}removeSource(e){window.confirm("Deze bronkoppeling en de lokaal opgeslagen metingen verwijderen?")&&this.run(async()=>{await this.send("delete",{source_id:e.id}),this.draft?.source_id===e.id&&(this.draft=void 0),this.historySource===e.id&&(this.historySource=void 0,this.history=void 0),await this.reload(),this.message="Bronkoppeling verwijderd."})}async openHistory(e){this.historySource=e.id,this.history=void 0,this.history=await this.send("history",{source_id:e.id})}backfill(e,t){e.preventDefault();let s=new FormData(e.currentTarget),n=new Date(`${s.get("start")}T00:00`).getTime()/1e3,o=new Date(`${s.get("end")}T00:00`).getTime()/1e3;window.confirm("Beschikbare Recorder-historie voor deze bron lokaal opslaan?")&&this.run(async()=>{let c=await this.send("backfill",{source_id:t.id,start:n,end:o,confirmed:!0});await this.openHistory(t),this.message=`${c.saved} uurwaarden toegevoegd of bijgewerkt. Recorder leverde geldige waarden voor ${c.available_buckets} van ${c.requested_buckets} uurvakken. ${c.skipped} onbruikbare rijen overgeslagen.`})}clearHistory(e){window.confirm("Alle lokaal opgeslagen metingen van deze koppeling verwijderen?")&&this.run(async()=>{await this.send("history_clear",{source_id:e.id,confirmed:!0}),this.history=void 0,e.reading.status!=="forbidden"&&await this.openHistory(e),this.message="De lokaal opgeslagen metingen zijn verwijderd."})}historyPanel(e){let t=this.history;return a`<section>
      <h4>Opgeslagen metingen · ${e.category}</h4>
      <p class="muted">De laatste geldige HA-waarde per UTC-uur. Onbekende uren blijven leeg.</p>
      ${t?.groups.length?a`<ul>
        ${t.groups.map(s=>a`<li>${s.category} · ${s.entity_id}${s.attribute?` \xB7 ${s.attribute}`:""}
          · ${s.unit||"eenheid onbekend"} · ${s.buckets} uurwaarden · ${he(s.first)} tot ${he(s.last)}</li>`)}
      </ul>
      <details><summary>Laatste ${t.rows.length} uurwaarden</summary><ul>
        ${t.rows.map(s=>a`<li>${he(s.reported_at)} · ${s.category} · ${s.value.toLocaleString()}
          ${s.unit} · ${s.provenance==="live"?"Live via HA":"Uit Recorder"}</li>`)}
      </ul></details>`:t?a`<p>Voor deze bron zijn geen leesbare metingen opgeslagen.</p>`:l}
      ${e.enabled&&e.reading.status!=="forbidden"?a`
        <form class="row" @submit=${s=>this.backfill(s,e)}>
          <label>Recorder vanaf <input name="start" type="date" required .value=${qe(-7)}></label>
          <label>Recorder tot (exclusief) <input name="end" type="date" required .value=${qe(1)}></label>
          <button>Recorder-historie ophalen</button>
        </form>`:l}
      <div class="row">
        <button @click=${()=>this.run(()=>this.openHistory(e))}>Historie vernieuwen</button>
        <button @click=${()=>this.clearHistory(e)}>Opgeslagen metingen wissen</button>
        <button @click=${()=>{this.historySource=void 0,this.history=void 0}}>Historie sluiten</button>
      </div>
    </section>`}reading(e){return a`<p>
      ${$t[e.status]??e.status}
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
          ${this.entities.map(({id:s,name:n})=>a`<li><button @click=${()=>this.run(()=>this.selectEntity(s))}>
            ${n} <span class="muted">(${s})</span></button></li>`)}
        </ul>`:l}
        ${this.more?a`<p>Verfijn de zoekterm voor meer resultaten.</p>`:l}
        <form @submit=${this.save}>
          <div class="grid">
            <label>Entiteits-ID <input required maxlength="160" placeholder="sensor.voorbeeld"
              .value=${f(e.entity_id)} @change=${s=>{let n=s.target.value.trim();n!==e.entity_id&&this.patch({entity_id:n,attribute:"",unit:""},!0)}}></label>
            <label>Waarde of attribuut
              <select @change=${s=>{this.patch({attribute:s.target.value,unit:""}),this.run(()=>this.loadPreview())}}>
                <option value="" .selected=${f(!e.attribute)}>Entiteitswaarde</option>
                ${Array.from(t,s=>a`<option value=${s}
                  .selected=${f(s===e.attribute)}>${s}</option>`)}
              </select>
            </label>
            <label>Eigen meetcategorie <input required maxlength="80" placeholder="Bijvoorbeeld slaapduur"
              .value=${f(e.category)} @input=${s=>this.patch({category:s.target.value})}></label>
            <label>Eenheid (optioneel) <input maxlength="48" placeholder="Gebruik de eenheid van HA"
              .value=${f(e.unit)} @input=${s=>this.patch({unit:s.target.value})}></label>
            <label>Verouderd na (minuten) <input type="number" min="1" max="10080" required
              .value=${f(String(e.stale_minutes))}
              @input=${s=>this.patch({stale_minutes:Number(s.target.value)})}></label>
            <label class="check"><input type="checkbox" .checked=${f(e.enabled)}
              @change=${s=>this.patch({enabled:s.target.checked})}>Ingeschakeld</label>
            <label class="check"><input type="checkbox" .checked=${f(e.collect)}
              @change=${s=>this.patch({collect:s.target.checked})}>Nieuwe metingen lokaal bewaren</label>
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
    </section>`}};customElements.define("headache-insights-sources",pe);var Ve=r=>`${String(Math.floor(r/60)).padStart(2,"0")}:${String(r%60).padStart(2,"0")}`,Ue=r=>{let[i,e]=r.split(":").map(Number);return i*60+e},L=new Intl.NumberFormat("nl-NL",{maximumFractionDigits:2}),Be=r=>{let i=new Date;return new Date(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate()+r)).toISOString().slice(0,10)},me=class extends b{constructor(){super(...arguments);this.zone="UTC";this.sources=[];this.csvSeries=[];this.busy=!1;this.alertMessage="";this.error="";this.start=Be(-364);this.end=Be(1)}static{this.properties={request:{attribute:!1},zone:{attribute:!1},sources:{state:!0},csvSeries:{state:!0},alertSettings:{state:!0},alertMessage:{state:!0},busy:{state:!0},result:{state:!0},error:{state:!0}}}static{this.styles=$`
    form { display: flex; flex-wrap: wrap; align-items: end; gap: .6rem; }
    label { display: grid; gap: .25rem; min-width: 0; }
    input, select, button { font: inherit; color: inherit; min-width: 0; max-width: 100%; padding: .55rem;
      border: 1px solid var(--divider-color); border-radius: .5rem; background: var(--card-background-color); }
    button { min-height: 44px; cursor: pointer; }
    .muted { color: var(--secondary-text-color); }
  `}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.busy=!0;try{let[e,t,s]=await Promise.all([this.request("sources_list",{}),this.request("sources_csv_pattern_series",{}),this.request("sources_pattern_alert_settings",{})]);this.csvSeries=t,this.alertSettings=s,this.sources=e.filter(({reading:n})=>n.status!=="forbidden")}catch{this.error="Bronnen konden niet worden geladen."}finally{this.busy=!1}}async compare(e){if(e.preventDefault(),!this.busy){this.busy=!0,this.error="",this.result=void 0;try{let{series:t,...s}=Object.fromEntries(new FormData(e.currentTarget)),[n,o]=String(t).split(":"),c=n==="csv";this.result=await this.request(c?"sources_csv_patterns":"sources_patterns",{...s,timezone:this.zone,...c?{series_id:o}:{source_id:o}})}catch(t){let s=t.code;this.error=s==="patterns_mixed_units"?"De bron bevat verschillende eenheden in deze periode.":s==="invalid_period"?"Kies een geldige periode van maximaal 366 dagen.":"De vergelijking kon niet worden gemaakt. Controleer of je de bron nog kunt lezen."}finally{this.busy=!1}}}async saveAlertSettings(e){if(e.preventDefault(),this.busy)return;this.busy=!0,this.alertMessage="";let t=new FormData(e.currentTarget),s=t.has("enabled"),n=String(t.get("alert_source")??"");try{await this.request("sources_pattern_alert_save",{enabled:s,...n?{source_id:n}:{},timezone:this.alertSettings?.zone??this.zone,quiet_from:Ue(String(t.get("quiet_from"))),quiet_until:Ue(String(t.get("quiet_until")))}),this.dispatchEvent(new Event("pattern-alert-settings-changed")),this.alertSettings=await this.request("sources_pattern_alert_settings",{}),this.alertMessage=s?"Patroonmeldingen ingeschakeld.":"Patroonmeldingen uitgeschakeld."}catch(o){this.alertMessage=o.code==="alert_source_required"?"Kies een HA-bron voor patroonmeldingen.":"De meldingsinstellingen konden niet worden opgeslagen."}finally{this.busy=!1}}alerts(e){return a`<section>
      <h4>Patroonmeldingen</h4>
      <p class="muted">Privé in deze kaart, maximaal één keer per 24 uur. Een actuele HA-bron is nodig.</p>
      <form @submit=${this.saveAlertSettings}>
        <label><span><input type="checkbox" name="enabled" .checked=${e.enabled}>
          Patroonmeldingen inschakelen</span></label>
        <label>Meldingsbron <select name="alert_source">
          <option value="">Kies een HA-bron</option>
          ${this.sources.filter(({reading:t})=>t.status!=="disabled").map(t=>a`<option value=${t.id} .selected=${t.id===e.source_id}>${t.category} · ${t.entity_id}</option>`)}
        </select></label>
        <label>Stil vanaf <input name="quiet_from" type="time" required .value=${Ve(e.quiet_from)}></label>
        <label>Stil tot <input name="quiet_until" type="time" required .value=${Ve(e.quiet_until)}></label>
        <button ?disabled=${this.busy}>Meldingen opslaan</button>
      </form>
      <p class="muted">Stille uren in ${e.zone}. Gelijke tijden schakelen stille uren uit.</p>
      ${this.alertMessage?a`<p role="status">${this.alertMessage}</p>`:l}
    </section>`}summary(e){let t=e.comparison,s=n=>`${L.format(n.median)} (middelste 50%: ${L.format(n.q1)}\u2013${L.format(n.q3)})`;return a`
      <h4>${e.category}${e.source?` \xB7 ${e.source}`:""}</h4>
      <p>${e.covered} van ${e.eligible} startvensters hadden voldoende sensordekking.
        ${e.cases} startvensters konden worden gekoppeld aan ${e.references} referentievensters.</p>
      ${t?a`
        <ul>
          <li>Mediaan vóór geregistreerde starts: ${s(t.cases)} ${e.unit}</li>
          <li>Mediaan in referentievensters: ${s(t.references)} ${e.unit}</li>
          <li>Verschil tussen medianen: ${L.format(t.difference)} ${e.unit}</li>
        </ul>
        ${e.halves?a`<p>Verschil in de eerste en tweede helft:
          ${e.halves.map(n=>`${L.format(n.difference)} ${e.unit} (${n.cases}/${n.references})`).join(" en ")}.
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
    `}};customElements.define("headache-insights-patterns",me);var Ie="important",_t=" !"+Ie,Fe=P(class extends k{constructor(r){if(super(r),r.type!==w.ATTRIBUTE||r.name!=="style"||r.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(r){return Object.keys(r).reduce((i,e)=>{let t=r[e];return t==null?i:i+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${t};`},"")}update(r,[i]){let{style:e}=r.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(i)),this.render(i);for(let t of this.ft)i[t]==null&&(this.ft.delete(t),t.includes("-")?e.removeProperty(t):e[t]=null);for(let t in i){let s=i[t];if(s!=null){this.ft.add(t);let n=typeof s=="string"&&s.endsWith(_t);t.includes("-")||n?e.setProperty(t,n?s.slice(0,-11):s,n?Ie:""):e[t]=s}}return g}});var wt=new Intl.DateTimeFormat("nl-NL",{month:"short",year:"numeric",timeZone:"UTC"}),Ge=new Intl.DateTimeFormat("nl-NL",{dateStyle:"medium",timeZone:"UTC"}),Ke=new Intl.NumberFormat("nl-NL",{maximumFractionDigits:2}),We=new Intl.NumberFormat("nl-NL",{maximumFractionDigits:1,signDisplay:"exceptZero"}),ge=r=>new Date(r+"T00:00:00Z"),Ze=r=>`${Ge.format(ge(r.from))} \u2013 ${Ge.format(ge(r.through))}`,kt=["Gekozen periode","Direct voorafgaand","Een jaar eerder"],Je=$`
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
`;function St(r){return r==null?a`<p class="muted">Verschil onbekend door ontbrekende registraties.</p>`:a`<p>Verschil gekozen periode: ${We.format(r.starts)} starts
    ${r.percent==null?l:a` (${We.format(r.percent)}%)`}</p>`}function Ye(r){if(!r.periods.length)return a`<section><h3>Analyse</h3><p>De gekozen periode is nog niet begonnen.</p></section>`;let i=Math.max(1,...r.months.map(e=>e.starts));return a`
    <section aria-label="Maandtrends">
      <h3>Maandtrends</h3>
      <p class="muted">Twaalf kalendermaanden tot en met het einde van je keuze. Een deelmaand loopt tot de
        laatste gekozen dag of vandaag.</p>
      <table class="analysis-table" aria-label="Registraties per maand">
        <thead><tr><th scope="col">Maand</th><th scope="col" class="trend">Starts</th><th scope="col">Dagen</th></tr></thead>
        <tbody>${r.months.map(e=>a`<tr>
          <th scope="row" title=${Ze(e)}>${wt.format(ge(e.from))}
            ${e.partial?a`<small> · deelmaand</small>`:l}</th>
          ${e.records?a`
            <td class="trend">${e.starts}<span class="trend-bar" aria-hidden="true"
              style=${Fe({width:`${e.starts/i*100}%`})}></span></td>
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
          <h4>${kt[t]}</h4>
          <p class="muted">${Ze(e)}${e.partial?" \xB7 loopt nog":""}</p>
          ${e.records?a`
            <dl>
              <div><dt>Starts</dt><dd>${e.starts}</dd></div>
              <div><dt>Dagen met registratie</dt><dd>${e.days}</dd></div>
              <div><dt>Unieke duur</dt><dd>${e.duration_unique==null?"Onbekend":`${Ke.format(e.duration_unique/3600)} uur`}</dd></div>
              <div><dt>Gemiddelde pijn</dt><dd>${e.pain_mean==null?"Onbekend":`${Ke.format(e.pain_mean)} (${e.pain_n}/${e.starts})`}</dd></div>
            </dl>`:a`<p>Geen registraties</p>`}
          ${t?St(r.changes[t-1]):l}
        </article>`)}
      </div>
    </section>`}var jt={category:"Zelfgerapporteerde typen",factors:"Gemelde factoren",symptoms:"Symptomen",impact:"Ervaren impact",medication:"Gemelde medicatie",relief:"Gemelde verlichting"},At=new Intl.NumberFormat("nl-NL",{maximumFractionDigits:2}),Qe=new Intl.NumberFormat("nl-NL",{maximumFractionDigits:1,signDisplay:"exceptZero"}),Et=new Intl.DateTimeFormat("nl-NL",{month:"long",year:"numeric",timeZone:"UTC"}),Xe=r=>Et.format(new Date(r+"-01T00:00:00Z")),X=(r,i=1)=>r==null?"Onbekend":At.format(r/i),q=r=>r==null?"Onbekend":`${X(r,3600)} uur`;function et(r){let[i,...e]=r.periods;return a`
    <h4>${Xe(r.month)}</h4>
    <p class="muted">Afgesloten kalendermaand · ${r.timezone} · Alle geregistreerde typen</p>
    ${i.records?a`
      <dl class="metric">
        <dt>Geregistreerde starts</dt><dd>${i.starts}</dd>
        <dt>Dagen met registratie</dt><dd>${i.days} van ${i.calendar_days} kalenderdagen</dd>
        <dt>Totale unieke duur</dt><dd>${q(i.duration_unique)}</dd>
        <dt>Bruto duur</dt><dd>${q(i.duration_gross)}</dd>
        <dt>Gemiddelde / mediane duur</dt>
        <dd>${q(i.duration_mean)} / ${q(i.duration_median)} (${i.closed}/${i.starts})</dd>
        <dt>Gemiddelde / mediane pijn</dt>
        <dd>${X(i.pain_mean)} / ${X(i.pain_median)} (${i.pain_n}/${i.starts})</dd>
      </dl>
      <p class="muted">${i.unknown_duration} met onbekende duur · ${i.active} nog actief.
        Dagen zonder registratie kunnen onbekend zijn.</p>`:a`<p>Voor deze maand zijn er geen registraties.</p>`}
    <h4>Vergelijking met afgesloten maanden</h4>
    <div class="comparison">${e.map((t,s)=>{let n=r.changes[s];return a`<article class="metric">
        <h4>${s?"Een jaar eerder":"Vorige maand"} · ${Xe(t.month)}</h4>
        ${t.records?a`
          <p>${t.starts} starts · ${t.days} dagen met registratie · ${q(t.duration_unique)} unieke duur</p>
          <p>Gemiddelde pijn: ${X(t.pain_mean)} (${t.pain_n}/${t.starts})</p>`:a`<p>Geen registraties</p>`}
        ${n?a`<p>Verschil met deze maand: ${Qe.format(n.starts)} starts
          ${n.percent==null?l:a` (${Qe.format(n.percent)}%)`}</p>`:a`<p class="muted">Verschil onbekend.</p>`}
      </article>`})}</div>
    ${i.starts?a`
      <h4>Gemeld bij aanvallen die deze maand begonnen</h4>
      <div class="comparison">${Object.entries(jt).map(([t,s])=>{let n=r.groups[t];return a`<article class="metric">
          <h4>${s}</h4>
          <p class="muted">Ingevuld bij ${n.filled} van ${n.total} starts
            ${n.distinct>n.items.length?a` · Top ${n.items.length} van ${n.distinct}`:l}</p>
          ${n.items.length?a`<ul>${n.items.map(o=>a`<li>${o.label} · ${o.count}</li>`)}</ul>`:l}
        </article>`})}</div>`:l}
    <p class="muted">Dit overzicht beschrijft je dagboek. Gemelde factoren en verlichting kunnen
      toevallig samenvallen met aanvallen. Headache Insights stelt geen diagnoses en geeft geen behandeladvies.</p>
  `}var tt={category:"Zelfgerapporteerd type",location:"Pijnlocatie",symptoms:"Symptomen",prodrome:"Voorafgaande verschijnselen",factors:"Vermoedelijke factoren",impact:"Activiteit of impact",medication:"Gemelde medicatie",relief:"Ervaren verlichting",notes:"Notitie"},be=r=>new Date(r.getTime()-r.getTimezoneOffset()*6e4).toISOString().slice(0,10),fe=r=>new Date(r*1e3).toLocaleString(),ee=r=>{let i=new Date(r*1e3);return new Date(i.getTime()-i.getTimezoneOffset()*6e4).toISOString().slice(0,23)},Tt={invalid_interval:"Controleer de tijden. Het einde mag niet v\xF3\xF3r de start of in de toekomst liggen.",ambiguous_local_time:"Deze lokale tijd is dubbelzinnig of bestaat niet door de klokwisseling. Gebruik een ISO-tijd met expliciete UTC-offset.",invalid_time:"Vul een geldige datum en tijd in, bijvoorbeeld 2026-02-01T10:30.",invalid_report_month:"Kies een afgesloten kalendermaand.",invalid_period:"Kies een geldige periode van maximaal 366 dagen.",version_conflict:"Deze aanval is inmiddels gewijzigd. Sluit het formulier en laad de gegevens opnieuw.",already_active:"Er loopt al een hoofdpijnaanval.",not_loaded:"Headache Insights is nog niet ingesteld of tijdelijk niet beschikbaar.",unauthorized:"Meld je opnieuw aan om je dagboek te openen."},ve=class extends b{constructor(){super(...arguments);this.generation=0;this.error="";this.busy=!1;this.importing=!1;this.showingSources=!1;this.showingReport=!1;this.showingPatterns=!1;this.patternCheck=0;this.patternsChecked=!1;this.exportMessage="";this.exportPart=1;this.tick=Date.now();this.zone=Intl.DateTimeFormat().resolvedOptions().timeZone}static{this.properties={patternNotice:{state:!0},showingPatterns:{state:!0},showingReport:{state:!0},monthlyReport:{state:!0},data:{state:!0},editor:{state:!0},error:{state:!0},busy:{state:!0},tick:{state:!0},importing:{state:!0},exportMessage:{state:!0},showingSources:{state:!0}}}static{this.styles=[Je,$`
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
  `]}static getStubConfig(){return{}}setConfig(e){}getCardSize(){return 7}set hass(e){let t=this.current?.user?.id!==e.user?.id||this.current?.connection!==e.connection;if(this.current=e,!t){this.showingSources&&this.requestUpdate();return}this.reset(),this.isConnected&&e.user&&this.load()}connectedCallback(){super.connectedCallback(),this.current?.user&&this.load(),this.timer=setInterval(()=>{this.data?.active.length&&(this.tick=Date.now())},1e3)}disconnectedCallback(){clearInterval(this.timer),this.reset(),super.disconnectedCallback()}reset(){this.generation++,this.resetPatternNotice(),this.data=void 0,this.editor=void 0,this.error="",this.busy=!1,this.filters=void 0,this.importing=!1,this.showingSources=!1,this.showingReport=!1,this.showingPatterns=!1,this.monthlyReport=void 0,this.resetExport()}period(){if(this.filters)return this.filters;let e=new Date;return{from:be(new Date(e.getFullYear(),e.getMonth(),1)),until:be(new Date(e.getFullYear(),e.getMonth(),e.getDate()+1)),category:""}}async request(e,t){return await this.current.callWS({type:"headache_insights/"+e,...t})}async load(e=!1){let t=e?this.data?.episodes.at(-1):void 0;await this.run(async s=>{await this.fetchPage(s,t)})}async fetchPage(e,t){let s=await this.request("dashboard",{...this.period(),timezone:this.zone,...t?{cursor:[t.start,t.id]}:{}});e()&&(t&&this.data&&(s.episodes=[...this.data.episodes,...s.episodes],s.analysis=this.data.analysis),this.tick=Date.now(),this.data=s,this.patternsChecked||this.checkPatternNotice(),!t&&this.showingReport&&this.monthlyReport&&await this.fetchMonthlyReport(e,this.monthlyReport.month))}resetPatternNotice(){clearTimeout(this.patternTimer),this.patternCheck++,this.patternsChecked=!1,this.patternNotice=void 0}async checkPatternNotice(){if(!this.isConnected||!this.current?.user)return;let e=this.generation,t=++this.patternCheck;this.patternsChecked=!0;try{if(document.visibilityState==="visible"){let s=await this.request("sources_pattern_alert_check",{});if(e!==this.generation||t!==this.patternCheck||(s.notice&&(this.patternNotice=s.notice),!s.enabled))return}}catch{return}this.patternTimer=setTimeout(()=>void this.checkPatternNotice(),900*1e3)}async fetchMonthlyReport(e,t){let s=await this.request("monthly_report",{timezone:this.zone,...t?{month:t}:{}});e()&&this.showingReport&&(this.monthlyReport=s)}toggleReport(){this.showingReport=!this.showingReport,this.showingReport&&this.run(e=>this.fetchMonthlyReport(e,this.monthlyReport?.month))}selectReportMonth(e){e.preventDefault();let t=String(new FormData(e.currentTarget).get("report-month"));this.run(s=>this.fetchMonthlyReport(s,t))}reportSection(){let e=new Date,t=be(new Date(e.getFullYear(),e.getMonth()-1,1)).slice(0,7);return a`<section aria-label="Maandoverzicht">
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
        ${this.monthlyReport?et(this.monthlyReport):l}
      `:l}
    </section>`}async run(e){if(this.busy||!this.current?.user)return;let t=this.generation,s=()=>t===this.generation;this.busy=!0,this.error="";try{await e(s)}catch(n){s()&&(this.error=Tt[n.code??""]??"De actie kon niet worden uitgevoerd. Vernieuw het overzicht en probeer opnieuw.")}finally{s()&&(this.busy=!1)}}resetExport(){this.exportMessage="",this.exportCursor=void 0,this.exportPart=1}async downloadCsv(){await this.run(async e=>{let t=this.exportCursor,s=await this.request("export_csv",t?{cursor:t}:{});if(!e())return;let n=t||s.cursor?`-deel-${this.exportPart}`:"",o=URL.createObjectURL(new Blob([s.csv],{type:"text/csv;charset=utf-8"})),c=document.createElement("a");c.href=o,c.download=`headache-insights${n}.csv`,c.hidden=!0,this.renderRoot.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3),this.exportCursor=s.cursor??void 0,this.exportPart=s.cursor?this.exportPart+1:1,this.exportMessage=s.count===1?"CSV met 1 registratie gedownload.":`CSV met ${s.count} registraties gedownload.`})}async mutate(e,t={}){await this.run(async s=>{let n=["clear","delete"].includes(e)?t:{...t,timezone:this.zone};try{await this.request(e,n)}catch(o){if(o.code!=="overlap")throw o;if(!s()||!window.confirm("Deze registratie overlapt mogelijk met een andere. Toch opslaan?"))return;await this.request(e,{...n,allow_overlap:!0})}s()&&(this.editor=void 0,e==="clear"&&(this.importing=!1,this.showingSources=!1,this.monthlyReport=void 0,this.showingReport=!1,this.showingPatterns=!1,this.resetPatternNotice(),this.resetExport()),await this.fetchPage(s))})}save(e){e.preventDefault();let t=new FormData(e.currentTarget),s=String(t.get("start")).trim(),n=String(t.get("end")??"").trim(),o=this.editor==="new"?void 0:this.editor,c=t.get("pain"),d={start:o&&s===ee(o.start)?new Date(o.start*1e3).toISOString():s,...n?{end:o?.end!=null&&n===ee(o.end)?new Date(o.end*1e3).toISOString():n}:{},status:o?.status==="active"?"active":n?"closed":"unknown",pain:c===""?null:Number(c),...Object.fromEntries(Object.keys(tt).map(u=>[u,t.get(u)]))};this.mutate(o?"edit":"add",{episode:d,...o?{episode_id:o.id,version:o.version}:{}})}editForm(){if(!this.editor)return l;let e=this.editor==="new"?void 0:this.editor;return a`<section>
      <h3>${e?"Aanval aanpassen":"Aanval achteraf toevoegen"}</h3>
      <form @submit=${this.save}>
        <p class="muted">Lokale tijd (${this.zone}). Formaat: 2026-02-01T10:30. Bij een klokwisseling kun je een UTC-offset toevoegen.</p>
        <div class="grid">
          <label>Start <input name="start" required maxlength="40" .value=${e?ee(e.start):""}></label>
          ${e?.status==="active"?l:a`
            <label>Einde (optioneel) <input name="end" maxlength="40"
              .value=${e?.end!=null?ee(e.end):""}></label>`}
          <label>Pijnscore (optioneel) <input name="pain" type="number" step="any" min="0" max="10"
            .value=${e?.pain?.toString()??""}></label>
          ${Object.entries(tt).map(([t,s])=>a`
            <label>${s}<textarea name=${t} rows="2" maxlength=${t==="notes"?4e3:300}
              .value=${e?.[t]??""}></textarea></label>`)}
        </div>
        <div class="row"><button class="primary" ?disabled=${this.busy}>Opslaan</button>
          <button type="button" @click=${()=>{this.editor=void 0}}>Annuleren</button></div>
      </form>
    </section>`}filtersSubmit(e){e.preventDefault();let t=new FormData(e.currentTarget);this.filters={from:String(t.get("from")),until:String(t.get("until")),category:String(t.get("category")).trim()},this.load()}stats(e){let t=(s,n=1,o="")=>{let c=e[s];return c==null?"Onbekend":(c/n).toLocaleString(void 0,{maximumFractionDigits:2})+o};return a`
      <section><h3>Gekozen periode</h3>
        ${e.records?a`<div class="grid">
          <div class="metric" title="Starts vanaf het begin tot aan het einde van de periode"><strong>${e.starts}</strong>Geregistreerde starts</div>
          <div class="metric" title="Unieke lokale kalenderdagen met geregistreerde hoofdpijn"><strong>${e.days}</strong>Dagen met registratie</div>
          <div class="metric" title="Afgesloten duur binnen de periode, met overlap één keer geteld"><strong>${t("duration_unique",3600," uur")}</strong>Unieke duur</div>
          <div class="metric" title="Som van afgesloten duur binnen de periode"><strong>${t("duration_gross",3600," uur")}</strong>Bruto duur</div>
          <div class="metric" title="Gemiddelde en mediaan onder ingevulde pijnscores, inclusief nul"><strong>${t("pain_mean")} / ${t("pain_median")}</strong>Gem. / med. pijn (${e.pain_n} van ${e.starts})</div>
          <div class="metric" title="Volledige duur van afgesloten aanvallen die in de periode begonnen"><strong>${t("duration_mean",3600)} / ${t("duration_median",3600)}</strong>Gem. / med. duur in uren (${e.closed} van ${e.starts})</div>
        </div><p class="muted">${e.unknown_duration} met onbekende duur · ${e.active} actieve starts
          ${e.last_start!=null?a` · Laatste start: ${fe(e.last_start)}`:l}</p>`:a`<p>Voor deze periode zijn er geen registraties.</p>`}
        <p class="muted">Dagen zonder registratie kunnen onbekend zijn. Bij onbekende eindtijd telt alleen de startdag.
          Headache Insights is een dagboek met beschrijvende statistiek. Verbanden kunnen toevallig zijn.
          Het stelt geen diagnoses en geeft geen behandeladvies.</p>
      </section>`}render(){let e=this.data,t=this.period(),s=this.generation;return a`<ha-card>
      <h2>Headache Insights</h2>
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
        ${e.active.map(n=>a`<p>Actieve aanval · ${Math.max(0,Math.floor((this.tick/1e3-n.start)/60))} min</p>
          <div class="row"><button class="primary" ?disabled=${this.busy} @click=${()=>this.mutate("stop",{episode_id:n.id,version:n.version})}>Aanval stoppen</button>
          <button @click=${()=>{this.editor=n}}>Details aanpassen</button></div>`)}
        <div class="row">
          ${e.active.length?l:a`<button class="primary" ?disabled=${this.busy}
            @click=${()=>this.mutate("start")}>Start hoofdpijnaanval</button>`}
          <button @click=${()=>{this.editor="new"}}>Aanval achteraf toevoegen</button>
        </div>
        ${this.editForm()}
        <section><form class="row" @submit=${this.filtersSubmit}>
          <label>Vanaf <input type="date" name="from" required .value=${t.from}></label>
          <label>Tot (exclusief) <input type="date" name="until" required .value=${t.until}></label>
          <label>Type <input name="category" maxlength="300" .value=${t.category}></label>
          <button ?disabled=${this.busy}>Toepassen / vernieuwen</button>
        </form></section>
        ${this.stats(e.stats)}
        ${e.analysis?Ye(e.analysis):l}
        <section>
          <h3>Verkennende verbanden</h3>
          <button aria-expanded=${this.showingPatterns} @click=${()=>{this.showingPatterns=!this.showingPatterns}}>
            ${this.showingPatterns?"Verbanden sluiten":"Verbanden bekijken"}</button>
          ${this.showingPatterns?Y(s,a`<headache-insights-patterns .zone=${this.zone}
            @pattern-alert-settings-changed=${()=>{this.resetPatternNotice(),this.checkPatternNotice()}}
            .request=${(n,o)=>s===this.generation?this.request(n,o):Promise.reject({code:"unauthorized"})}>
          </headache-insights-patterns>`):l}
        </section>
        ${this.reportSection()}
        <section><h3>Registraties</h3>
          ${e.episodes.map(n=>a`<article>
            <strong>${fe(n.start)}</strong>
            <p>${n.category||"Type onbekend"} · ${n.pain??"Pijnscore onbekend"}
              · ${n.status==="active"?"Actief":n.end==null?"Duur onbekend":fe(n.end)}</p>
            <div class="row"><button @click=${()=>{this.editor=n}}>Aanpassen</button>
              <button ?disabled=${this.busy} @click=${()=>{window.confirm("Deze registratie verwijderen?")&&this.mutate("delete",{episode_id:n.id,version:n.version})}}>Verwijderen</button></div>
          </article>`)}
          ${e.more?a`<button ?disabled=${this.busy} @click=${()=>this.load(!0)}>Meer registraties</button>`:l}
        </section>
        <button aria-expanded=${this.importing} @click=${()=>{this.importing=!this.importing}}>
          ${this.importing?"CSV-import sluiten":"CSV importeren"}</button>
        ${this.importing?Y(s,a`<headache-csv-import .zone=${this.zone}
          .request=${(n,o)=>s===this.generation?this.request(n,o):Promise.reject({code:"unauthorized"})}
          @diary-changed=${()=>{s===this.generation&&this.load()}}>
        </headache-csv-import>`):l}
        <button aria-expanded=${this.showingSources} @click=${()=>{this.showingSources=!this.showingSources}}>
          ${this.showingSources?"Mijn HA-bronnen sluiten":"Mijn HA-bronnen"}</button>
        ${this.showingSources?Y(s,a`<headache-insights-sources .states=${this.current?.states}
          .request=${(n,o)=>s===this.generation?this.request(n,o):Promise.reject({code:"unauthorized"})}>
        </headache-insights-sources>`):l}
        <details><summary>Privacy</summary>
          <p>Hostbeheerders en Home Assistant-back-ups kunnen opgeslagen dagboekgegevens inzien.</p>
          <button ?disabled=${this.busy} @click=${this.downloadCsv}>
            ${this.exportCursor?"Volgend CSV-deel downloaden":"Mijn dagboek als CSV downloaden"}
          </button>
          ${this.exportMessage?a`<p role="status">${this.exportMessage}</p>`:l}
          <button ?disabled=${this.busy} @click=${()=>{window.confirm("Je dagboek en persoonlijke instellingen permanent wissen?")&&this.mutate("clear")}}>Mijn dagboek wissen</button>
        </details>`:a`<button ?disabled=${this.busy} @click=${()=>this.load()}>Dagboek laden</button>`}
    </ha-card>`}};customElements.define("headache-insights-card",ve);var Rt=window;(Rt.customCards??=[]).push({type:"headache-insights-card",name:"Headache Insights",description:"Je persoonlijke hoofdpijndagboek en beschrijvende statistieken."});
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
