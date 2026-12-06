import{g as e,o as t,t as n,v as r}from"./static-html-nHh6_fqx.js";import{c as i,d as a,f as o,l as s,o as c,p as l}from"./unicorne-DHBNyqIa.js";import{t as u}from"./chevron-down-x-zJLdCV.js";import{t as d}from"./chevron-up-BcrLHSTq.js";var f=t(`:host{--u-side-nav-font-family:var(--u-font-family-body);--u-side-nav-font-size:var(--u-font-size-md);--u-side-nav-text-color:var(--u-color-text-default);--u-side-nav-item-padding-inline:var(--u-spacing-sm);--u-side-nav-item-padding-block:var(--u-spacing-sm);--u-side-nav-item-border-radius:var(--u-radius-md);--u-side-nav-item-background-color-hover:var(--u-color-neutral-background);--u-side-nav-indent:var(--u-spacing-md);--u-side-nav-current-text-color:var(--u-color-action-foreground);--u-side-nav-current-font-weight:var(--u-font-weight-semibold);--u-side-nav-current-indicator-color:var(--u-color-action-background);--u-side-nav-current-indicator-width:var(--u-border-width-thick);--u-side-nav-chevron-size:var(--u-size-icon-sm);--u-side-nav-gap:var(--u-spacing-xs);--u-side-nav-focus-ring-width:var(--u-focus-ring-width);--u-side-nav-focus-ring-color:var(--u-color-focus-ring);--u-side-nav-focus-ring-offset:var(--u-focus-ring-offset)}`),p=t(`:host{display:block}.link,.toggle{box-sizing:border-box;align-items:center;gap:var(--u-side-nav-gap);inline-size:100%;padding-block:var(--u-side-nav-item-padding-block);padding-inline:var(--u-side-nav-item-padding-inline);border:0;border-inline-start:var(--u-side-nav-current-indicator-width) solid transparent;border-radius:var(--u-side-nav-item-border-radius);font:inherit;color:inherit;text-align:start;cursor:pointer;background:0 0;text-decoration:none;display:flex}.link:hover,.toggle:hover{background-color:var(--u-side-nav-item-background-color-hover)}.link:focus-visible,.toggle:focus-visible{outline:var(--u-side-nav-focus-ring-width) solid var(--u-side-nav-focus-ring-color);outline-offset:calc(var(--u-side-nav-focus-ring-offset) * -1)}.link[aria-current],.toggle[aria-current]{color:var(--u-side-nav-current-text-color);font-weight:var(--u-side-nav-current-font-weight)}.link[aria-current]{border-inline-start-color:var(--u-side-nav-current-indicator-color)}.label{flex:1}.chevron{--u-icon-size:var(--u-side-nav-chevron-size)}.group{padding-inline-start:var(--u-side-nav-indent)}[hidden]{display:none}@media (forced-colors:active){.link[aria-current]{border-inline-start-color:highlight}}`),m=class e extends l{constructor(...e){super(...e),this.label=``,this.current=!1,this.expanded=!1,this.group=!1,this.#t=()=>{this.expanded=!this.expanded,this.dispatchEvent(new Event(`toggle`))}}static{this.componentName=`side-nav-item`}static{this.dependencies=[c]}static{c.bundle({"chevron-down":u,"chevron-up":d})}static{this.styles=[super.styles??[],f,p]}get items(){return Array.from(this.children??[]).filter(t=>t instanceof e)}get#e(){return this.items.some(e=>e.current||e.#e)}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`listitem`)}firstUpdated(e){super.firstUpdated(e),this.group=this.items.length>0,this.#e&&(this.expanded=!0)}#t;render(){let e=this.group,t=this.tagFor(c);return n`
      <a
        part="link"
        class="link"
        href=${i(this.href)}
        aria-current=${this.current&&!e?`page`:r}
        ?hidden=${e}
        >${this.label}</a
      >
      <button
        part="toggle"
        class="toggle"
        type="button"
        aria-expanded=${this.expanded?`true`:`false`}
        aria-controls="group"
        aria-current=${e&&this.#e?`true`:r}
        ?hidden=${!e}
        @click=${this.#t}
      >
        <span class="label">${this.label}</span>
        <${t}
          part="chevron"
          class="chevron"
          name=${this.expanded?`chevron-up`:`chevron-down`}
        ></${t}>
      </button>
      <div part="group" class="group" id="group" role="list" ?hidden=${!e||!this.expanded}>
        <slot
          @slotchange=${()=>{this.group=this.items.length>0}}
        ></slot>
      </div>
    `}};s([o({type:String})],m.prototype,`label`,void 0),s([o({type:String})],m.prototype,`href`,void 0),s([o({type:Boolean,reflect:!0})],m.prototype,`current`,void 0),s([o({type:Boolean,reflect:!0})],m.prototype,`expanded`,void 0),s([a()],m.prototype,`group`,void 0);var h=t(`:host{font-family:var(--u-side-nav-font-family);font-size:var(--u-side-nav-font-size);color:var(--u-side-nav-text-color);display:block}`),g=class extends l{constructor(...e){super(...e),this.label=`Section`}static{this.componentName=`side-nav`}static{this.dependencies=[m]}static{this.styles=[super.styles??[],f,h]}render(){return e`
      <nav part="nav" aria-label=${this.label}>
        <div part="list" class="list" role="list"><slot></slot></div>
      </nav>
    `}};s([o({type:String})],g.prototype,`label`,void 0);export{m as n,g as t};