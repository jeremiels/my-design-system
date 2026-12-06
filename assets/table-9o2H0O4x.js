import{g as e,o as t,t as n,v as r}from"./static-html-nHh6_fqx.js";import{d as i,f as a,l as o,o as s,p as c}from"./unicorne-DHBNyqIa.js";import{t as l}from"./spinner-DLuFPct5.js";import{t as u}from"./chevron-down-x-zJLdCV.js";import{t as d}from"./chevron-up-BcrLHSTq.js";import{t as f}from"./chevron-up-down-BIeIHS-F.js";import{n as p,r as m,t as h}from"./live-DXOYALEm.js";var g=t(`.toggle{gap:0 var(--u-toggle-gap);font-family:var(--u-field-font-family);font-size:var(--u-field-font-size);line-height:var(--u-field-line-height);color:var(--u-field-text-color);grid-template-columns:auto 1fr;align-items:start;display:grid}.control-area{min-block-size:calc(1em * var(--u-field-line-height));place-items:center;display:inline-grid;position:relative}.text{gap:var(--u-toggle-text-gap);display:grid}:host([label-hidden]) .toggle{grid-template-columns:auto}.control{opacity:0;cursor:pointer;border:0;block-size:100%;inline-size:100%;margin:0;padding:0;position:absolute;inset:0}.control:focus-visible{outline:none}.control:disabled{cursor:default}`),_=t(`:host{--u-toggle-gap:var(--u-spacing-sm);--u-toggle-text-gap:var(--u-spacing-2xs)}`),v=class extends p{constructor(...e){super(...e),this.checked=!1,this.value=`on`,this.groupReadOnly=!1}static{this.styles=[super.styles??[],_,g]}get isReadOnly(){return this.readOnly||this.groupReadOnly}get formValue(){return this.checked?this.value:null}formResetCallback(){super.formResetCallback(),this.value=this.getAttribute(`value`)??`on`,this.checked=this.hasAttribute(`checked`)}formStateRestoreCallback(e){this.checked=typeof e==`string`}get controlRole(){return r}get controlIndeterminate(){return!1}renderControl(){return e`
      <input
        part="input"
        class="control"
        id=${m.control}
        type="checkbox"
        role=${this.controlRole}
        .checked=${h(this.checked)}
        .indeterminate=${this.controlIndeterminate}
        ?required=${this.required}
        ?disabled=${this.isDisabled}
        aria-readonly=${this.isReadOnly?`true`:r}
        aria-invalid=${this.controlInvalid}
        aria-describedby=${this.controlDescribedBy}
        @click=${this.handleClick}
        @input=${this.handleInput}
        @change=${this.handleChange}
      />
      ${this.renderIndicator()}
    `}render(){return e`
      <div class="toggle${this.hasError?` toggle--invalid`:``}">
        <span class="control-area">${this.renderControl()}</span>
        <span class="text">${this.renderLabel()} ${this.renderHint()} ${this.renderError()}</span>
      </div>
    `}handleClick(e){this.isReadOnly&&e.preventDefault()}handleInput(e){this.checked=e.target.checked}};o([a({type:Boolean})],v.prototype,`checked`,void 0),o([a({type:String})],v.prototype,`value`,void 0),o([a({attribute:!1})],v.prototype,`groupReadOnly`,void 0);var y=t(`.box{box-sizing:border-box;inline-size:var(--u-checkbox-size);block-size:var(--u-checkbox-size);background-color:var(--u-checkbox-background-color);border:var(--u-checkbox-border-width) solid var(--u-checkbox-border-color);border-radius:var(--u-checkbox-border-radius);pointer-events:none;place-items:center;display:grid}.control:checked+.box,.control:indeterminate+.box{background-color:var(--u-checkbox-checked-background-color);border-color:var(--u-checkbox-checked-background-color)}.control:checked+.box:after{content:"";box-sizing:border-box;border:solid var(--u-checkbox-mark-color);border-width:0 calc(var(--u-checkbox-border-width) * 2) calc(var(--u-checkbox-border-width) * 2) 0;block-size:65%;inline-size:35%;margin-block-start:-15%;transform:rotate(45deg)}.control:indeterminate+.box:after{content:"";inline-size:55%;block-size:calc(var(--u-checkbox-border-width) * 2);background-color:var(--u-checkbox-mark-color)}.control:focus-visible+.box{outline:var(--u-checkbox-focus-ring-width) solid var(--u-checkbox-focus-ring-color);outline-offset:var(--u-checkbox-focus-ring-offset)}.toggle--invalid .control:not(:checked)+.box{border-color:var(--u-checkbox-border-color-invalid)}@media (forced-colors:active){.box{border-color:canvastext}.control:checked+.box,.control:indeterminate+.box{background-color:highlight;border-color:highlight}.control:checked+.box:after{border-color:highlighttext}.control:indeterminate+.box:after{background-color:highlighttext}}`),b=t(`:host{--u-checkbox-size:var(--u-size-choice);--u-checkbox-border-width:var(--u-border-width);--u-checkbox-border-color:var(--u-color-border-control);--u-checkbox-border-color-invalid:var(--u-color-text-danger);--u-checkbox-border-radius:var(--u-radius-sm);--u-checkbox-background-color:var(--u-color-surface-default);--u-checkbox-checked-background-color:var(--u-color-action-background);--u-checkbox-mark-color:var(--u-color-action-text);--u-checkbox-focus-ring-color:var(--u-color-focus-ring);--u-checkbox-focus-ring-width:var(--u-focus-ring-width);--u-checkbox-focus-ring-offset:var(--u-focus-ring-offset)}`),x=class extends v{constructor(...e){super(...e),this.indeterminate=!1}static{this.componentName=`checkbox`}static{this.styles=[super.styles??[],b,y]}get controlIndeterminate(){return this.indeterminate}handleInput(e){super.handleInput(e),this.indeterminate=!1}renderIndicator(){return e`<span part="box" class="box" aria-hidden="true"></span>`}};o([a({type:Boolean,reflect:!0})],x.prototype,`indeterminate`,void 0);function S(e,t){let n=new Set(t);return e.filter(e=>n.has(e.value)).map(e=>e.value)}function C(e,t,n){let r=e.find(e=>e.value===n);return!r||r.disabled?t:t.includes(n)?t.filter(e=>e!==n):S(e,[...t,n])}function w(e,t){let n=new Set(t),r=e.filter(e=>!e.disabled),i=r.length>0&&r.every(e=>n.has(e.value));return e.filter(e=>e.disabled?n.has(e.value):!i).map(e=>e.value)}var T=class{#e;#t;#n;#r;constructor(e,t){this.start=!1,this.end=!1,this.scrolls=!1,this.#i=()=>{let e=this.#n;if(!e)return;let t=Math.abs(e.scrollLeft),n=t>1,r=t+e.clientWidth<e.scrollWidth-1,i=e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;(n!==this.start||r!==this.end||i!==this.scrolls)&&(this.start=n,this.end=r,this.scrolls=i,this.#e.requestUpdate())},this.#e=e,this.#t=t,e.addController(this)}hostUpdated(){let e=this.#t()??void 0;e!==this.#n&&(this.#n?.removeEventListener(`scroll`,this.#i),this.#r?.disconnect(),this.#n=e,e&&typeof ResizeObserver==`function`&&(e.addEventListener(`scroll`,this.#i,{passive:!0}),this.#r=new ResizeObserver(this.#i),this.#r.observe(e))),this.#i()}hostDisconnected(){this.#n?.removeEventListener(`scroll`,this.#i),this.#r?.disconnect(),this.#n=void 0}scroll(e){let t=this.#n;if(!t)return;let n=getComputedStyle(t).direction===`rtl`,r=e===`end`===n?-1:1;t.scrollBy({left:r*t.clientWidth*.8,behavior:`smooth`})}#i},E=class extends Event{constructor(e,t){super(`u-sort`,{bubbles:!0,composed:!0,cancelable:!0}),this.key=e,this.direction=t}};function D(e,t){return e?.key===t?{key:t,direction:e.direction===`ascending`?`descending`:`ascending`}:{key:t,direction:`ascending`}}var O=t(`:host{--u-table-font-family:var(--u-font-family-body);--u-table-font-size:var(--u-font-size-md);--u-table-text-color:var(--u-color-text-default);--u-table-background-color:var(--u-color-surface-default);--u-table-header-background-color:var(--u-color-surface-raised);--u-table-header-font-weight:var(--u-font-weight-semibold);--u-table-border-color:var(--u-color-border-default);--u-table-border-width:var(--u-border-width);--u-table-border-radius:var(--u-radius-md);--u-table-cell-padding-inline:var(--u-spacing-sm);--u-table-cell-padding-block:var(--u-spacing-xs);--u-table-caption-gap:var(--u-spacing-xs);--u-table-caption-font-size:var(--u-font-size-lg);--u-table-caption-font-weight:var(--u-font-weight-semibold);--u-table-row-background-color-selected:var(--u-color-surface-raised);--u-table-sort-icon-size:var(--u-size-icon-sm);--u-table-max-block-size:var(--u-size-table);--u-table-sort-icon-opacity:var(--u-opacity-disabled);--u-table-focus-ring-color:var(--u-color-focus-ring);--u-table-focus-ring-width:var(--u-focus-ring-width);--u-table-focus-ring-offset:var(--u-focus-ring-offset);--u-table-loading-opacity:var(--u-opacity-disabled)}`),k=t(`:host{display:contents}.cell{padding-inline:var(--u-table-cell-padding-inline);padding-block:var(--u-table-cell-padding-block);text-align:start;vertical-align:top}:host([align=end]) .cell{text-align:end;font-variant-numeric:tabular-nums}`),A=class extends c{constructor(...e){super(...e),this.align=`start`,this.colspan=1}static{this.componentName=`table-cell`}static{this.styles=[super.styles??[],O,k]}render(){let t=this.colspan>1?this.colspan:1;return e`<td
      part="cell"
      class="cell"
      role="cell"
      colspan=${t>1?t:r}
      aria-colspan=${t>1?t:r}
    >
      <slot></slot>
    </td>`}};o([a({type:String,reflect:!0})],A.prototype,`align`,void 0),o([a({type:Number})],A.prototype,`colspan`,void 0);var j=t(`:host{display:contents}.header{padding-inline:var(--u-table-cell-padding-inline);padding-block:var(--u-table-cell-padding-block);text-align:start;vertical-align:top}:host([align=end]) .header{text-align:end}:host([scope=col]) .header{z-index:1;background-color:var(--u-table-header-background-color);font-weight:var(--u-table-header-font-weight);white-space:nowrap;position:sticky;inset-block-start:0}:host([scope=row]) .header{font-weight:inherit}.sort{align-items:center;gap:var(--u-table-cell-padding-block);color:inherit;font:inherit;text-align:inherit;cursor:pointer;background:0 0;border:none;margin:0;padding:0;display:inline-flex}.sort:focus-visible{outline:var(--u-table-focus-ring-width) solid var(--u-table-focus-ring-color);outline-offset:var(--u-table-focus-ring-offset)}.sort-icon{--u-icon-size:var(--u-table-sort-icon-size);opacity:var(--u-table-sort-icon-opacity);flex:none}.sort[data-sorted] .sort-icon{opacity:1}@media (forced-colors:active){.sort:focus-visible{outline-color:highlight}}`),M=class extends c{constructor(...e){super(...e),this.scope=`col`,this.sortKey=``,this.align=`start`,this.colspan=1,this.#t=()=>{this.#e?.requestSort(this.sortKey)}}static{s.bundle({"chevron-down":u,"chevron-up":d,"chevron-up-down":f})}static{this.componentName=`table-header-cell`}static{this.dependencies=[s]}static{this.styles=[super.styles??[],O,j]}render(){let e=this.colspan>1?this.colspan:1,t=this.sortKey!==``&&this.scope===`col`;return n`<th
      part="header-cell"
      class="header"
      role=${this.scope===`row`?`rowheader`:`columnheader`}
      colspan=${e>1?e:r}
      aria-colspan=${e>1?e:r}
      aria-sort=${t&&this.sorted?this.sorted:r}
    >
      ${t?n`<button
              part="sort-button"
              class="sort"
              type="button"
              data-sorted=${this.sorted??r}
              @click=${this.#t}
            >
              <slot></slot
              ><${this.tagFor(s)}
                class="sort-icon"
                name=${this.sorted===`ascending`?`chevron-up`:this.sorted===`descending`?`chevron-down`:`chevron-up-down`}
              ></${this.tagFor(s)}>
            </button>`:n`<slot></slot>`}
    </th>`}get#e(){let e=this.parentElement?.parentElement;return e&&typeof e.requestSort==`function`?e:void 0}#t};o([a({type:String,reflect:!0})],M.prototype,`scope`,void 0),o([a({type:String,attribute:`sort-key`})],M.prototype,`sortKey`,void 0),o([a({type:String,reflect:!0})],M.prototype,`align`,void 0),o([a({type:Number})],M.prototype,`colspan`,void 0),o([a({attribute:!1})],M.prototype,`sorted`,void 0);var N=t(`:host{border-block-start:var(--u-table-border-width) solid var(--u-table-border-color);display:table-row}:host([slot=head]){border-block-start:none}:host([selected]:not([slot=head])){background-color:var(--u-table-row-background-color-selected)}.select{inline-size:1%;padding-inline:var(--u-table-cell-padding-inline);padding-block:var(--u-table-cell-padding-block);vertical-align:top;display:table-cell}:host([slot=head]) .select{z-index:1;background-color:var(--u-table-header-background-color);position:sticky;inset-block-start:0}@media (forced-colors:active){:host([selected]:not([slot=head])){outline-offset:-2px;outline:2px solid highlight}}`),P=class extends c{constructor(...e){super(...e),this.value=``,this.selected=!1,this.selectable=!1,this.indeterminate=!1,this.selectLabel=e=>e,this.name=``,this.#n=()=>{let e=Array.from(this.children),t=e.find(e=>e.getAttribute(`scope`)===`row`)??e[0];this.name=(t?.textContent??``).replace(/\s+/g,` `).trim()},this.#r=e=>{e.stopPropagation(),this.#t?.toggleRow(this)}}static{this.componentName=`table-row`}static{this.dependencies=[x]}static{this.styles=[super.styles??[],O,N]}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`row`)}firstUpdated(e){super.firstUpdated(e),this.#n()}updated(e){super.updated(e);let t=this.slot===`head`;this.selectable&&!t&&this.value!==``?this.setAttribute(`aria-selected`,String(this.selected)):this.removeAttribute(`aria-selected`),e.has(`value`)&&e.get(`value`)!==void 0&&this.#t?.requestUpdate()}render(){return e`${this.selectable?this.#e():r}<slot
        @slotchange=${this.#n}
      ></slot>`}#e(){let t=this.slot===`head`,i=this.tagFor(x),a=t||this.value!==``?n`<${i}
            part="select"
            label-hidden
            label=${this.selectLabel(this.name)}
            .checked=${this.selected}
            .indeterminate=${this.indeterminate}
            @change=${this.#r}
          ></${i}>`:r;return e`<div part="select-cell" class="select" role="cell">${a}</div>`}get#t(){let e=this.parentElement;return e&&typeof e.toggleRow==`function`?e:void 0}#n;#r};o([a({type:String})],P.prototype,`value`,void 0),o([a({type:Boolean,reflect:!0})],P.prototype,`selected`,void 0),o([a({attribute:!1})],P.prototype,`selectable`,void 0),o([a({attribute:!1})],P.prototype,`indeterminate`,void 0),o([a({attribute:!1})],P.prototype,`selectLabel`,void 0),o([i()],P.prototype,`name`,void 0);var F=t(`:host{font-family:var(--u-table-font-family);font-size:var(--u-table-font-size);color:var(--u-table-text-color);display:block}.scroller{max-block-size:var(--u-table-max-block-size);border:var(--u-table-border-width) solid var(--u-table-border-color);border-radius:var(--u-table-border-radius);position:relative;overflow:auto}.scroller:focus-visible{outline:var(--u-table-focus-ring-width) solid var(--u-table-focus-ring-color);outline-offset:var(--u-table-focus-ring-offset)}.table{border-collapse:collapse;background-color:var(--u-table-background-color);inline-size:100%;display:table}.head{display:table-header-group}.body{display:table-row-group}.caption{padding-inline:var(--u-table-cell-padding-inline);padding-block:var(--u-table-caption-gap);font-size:var(--u-table-caption-font-size);font-weight:var(--u-table-caption-font-weight);text-align:start;background-color:var(--u-table-background-color);display:table-caption}.empty{padding-inline:var(--u-table-cell-padding-inline);padding-block:var(--u-table-cell-padding-block);text-align:center}:host([loading]) .body{opacity:var(--u-table-loading-opacity)}.loading{pointer-events:none;place-items:center;display:grid;position:absolute;inset:0}.loading--empty{padding-block:var(--u-table-cell-padding-block);position:static}.caption[hidden],.empty[hidden],.loading[hidden]{display:none}@media (forced-colors:active){.scroller:focus-visible{outline-color:highlight}}`),I=class extends c{constructor(...e){super(...e),this.label=``,this.sortKey=``,this.sortDirection=`ascending`,this.selectable=!1,this.loading=!1,this.loadingLabel=`Loading…`,this.values=[],this.selectMessage=e=>`Select ${e}`.trim(),this.selectAllLabel=`Select all rows`,this.empty=!0,this.#e=new T(this,()=>this.renderRoot?.querySelector(`.scroller`)),this.#n=()=>this.selectAllLabel}static{this.componentName=`table`}static{this.dependencies=[P,A,M,l]}static{this.styles=[super.styles??[],O,F]}#e;#t;#n;connectedCallback(){super.connectedCallback(),this.#t??=new MutationObserver(()=>this.requestUpdate()),this.#t.observe(this,{childList:!0,subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.#t?.disconnect()}get#r(){return Array.from(this.children??[]).filter(e=>e instanceof P&&e.slot===`head`)}get#i(){return Array.from(this.children??[]).filter(e=>e instanceof P&&e.slot===``)}get#a(){return this.#i.filter(e=>e.value!==``).map(e=>({value:e.value}))}requestSort(e){let t=D(this.sortKey?{key:this.sortKey,direction:this.sortDirection}:void 0,e);this.dispatchEvent(new E(t.key,t.direction))&&(this.sortKey=t.key,this.sortDirection=t.direction)}toggleRow(e){let t=this.#a,n=new Set(t.map(e=>e.value)),r=this.values.filter(e=>!n.has(e)),i=this.values.filter(e=>n.has(e));this.values=[...r,...e.slot===`head`?w(t,i):C(t,i,e.value)],this.dispatchEvent(new Event(`change`,{bubbles:!0}))}willUpdate(e){super.willUpdate(e);let t=this.#i;this.empty=t.length===0}updated(e){super.updated(e);let t=new Set(this.values),n=this.#a,r=n.filter(e=>t.has(e.value)).length,i=n.length>0&&r===n.length;for(let e of[...this.#r,...this.#i]){if(!e.hasUpdated){e.updateComplete.then(()=>this.requestUpdate());continue}let n=e.slot===`head`;if(e.selectable=this.selectable,e.selected=n?i:t.has(e.value),e.indeterminate=n&&r>0&&!i,e.selectLabel=n?this.#n:this.selectMessage,n)for(let t of e.children)t instanceof M&&(t.sorted=t.sortKey!==``&&t.sortKey===this.sortKey?this.sortDirection:void 0)}}render(){let e=this.#e.scrolls,t=this.tagFor(l);return n`
      <div
        part="scroller"
        class="scroller"
        tabindex=${e?0:r}
        role=${e?`region`:r}
        aria-labelledby=${e&&this.label?`caption`:r}
      >
        <div
          part="table"
          class="table"
          role="table"
          aria-labelledby=${this.label?`caption`:r}
          aria-busy=${this.loading?`true`:r}
        >
          <div
            part="caption"
            class="caption"
            id="caption"
            aria-hidden="true"
            ?hidden=${!this.label}
          >
            ${this.label}
          </div>
          <div class="head" role="rowgroup"><slot name="head"></slot></div>
          <div class="body" role="rowgroup"><slot></slot></div>
        </div>
        <div part="empty" class="empty" ?hidden=${!this.empty||this.loading}>
          <slot name="empty"></slot>
        </div>
        <div
          part="loading"
          class="loading${this.empty?` loading--empty`:``}"
          ?hidden=${!this.loading}
        >
          <${t} part="spinner" label=${this.loadingLabel}></${t}>
        </div>
      </div>
    `}};o([a({type:String})],I.prototype,`label`,void 0),o([a({type:String,attribute:`sort-key`})],I.prototype,`sortKey`,void 0),o([a({type:String,attribute:`sort-direction`})],I.prototype,`sortDirection`,void 0),o([a({type:Boolean,reflect:!0})],I.prototype,`selectable`,void 0),o([a({type:Boolean,reflect:!0})],I.prototype,`loading`,void 0),o([a({type:String,attribute:`loading-label`})],I.prototype,`loadingLabel`,void 0),o([a({attribute:!1})],I.prototype,`values`,void 0),o([a({attribute:!1})],I.prototype,`selectMessage`,void 0),o([a({type:String,attribute:`select-all-label`})],I.prototype,`selectAllLabel`,void 0),o([i()],I.prototype,`empty`,void 0);export{T as a,x as c,A as i,v as l,P as n,S as o,M as r,C as s,I as t};