import{f as e,l as t,o as n,p as r}from"./unicorne-DHBNyqIa.js";import{o as i,t as a}from"./static-html-nHh6_fqx.js";import{t as o}from"./button-4rmN03U8.js";var s=class extends Event{constructor(){super(`u-close`,{bubbles:!0,composed:!0})}},c=i(`:host{font-family:var(--u-notice-font-family);color:var(--u-notice-text-color);background-color:var(--u-notice-background-color);display:block}:host([hidden]){display:none}.notice{box-sizing:border-box;align-items:center;gap:var(--u-notice-gap);max-inline-size:var(--u-notice-max-inline-size);padding-block:var(--u-notice-padding-block);padding-inline:var(--u-notice-padding-inline);margin-inline:auto;display:flex}.message{flex:1}.close[hidden]{display:none}`),l=i(`:host{--u-notice-background-color:var(--u-color-information-background);--u-notice-text-color:var(--u-color-information-text);--u-notice-max-inline-size:var(--u-size-page);--u-notice-padding-inline:var(--u-spacing-md);--u-notice-padding-block:var(--u-spacing-sm);--u-notice-gap:var(--u-spacing-sm);--u-notice-font-family:var(--u-font-family-body)}:host([variant=warning]){--u-notice-background-color:var(--u-color-warning-background);--u-notice-text-color:var(--u-color-warning-text)}:host([variant=danger]){--u-notice-background-color:var(--u-color-danger-background);--u-notice-text-color:var(--u-color-danger-text)}`),u=class extends r{constructor(...e){super(...e),this.variant=`information`,this.dismissible=!1,this.closeLabel=`Close`,this.#e=()=>{this.hidden=!0,this.dispatchEvent(new s)}}static{this.componentName=`notice`}static{this.dependencies=[o,n]}static{this.styles=[super.styles??[],l,c]}#e;render(){let e=this.tagFor(o),t=this.tagFor(n);return a`
      <div part="notice" class="notice">
        <${t} part="icon" class="icon" name=${this.variant}></${t}>
        <div part="message" class="message"><slot></slot></div>
        <${e}
          part="close-button"
          class="close"
          variant=${this.variant}
          label=${this.closeLabel}
          ?hidden=${!this.dismissible}
          @click=${this.#e}
        >
          <${t} name="close"></${t}>
        </${e}>
      </div>
    `}};t([e({type:String,reflect:!0})],u.prototype,`variant`,void 0),t([e({type:Boolean,reflect:!0})],u.prototype,`dismissible`,void 0),t([e({type:String,attribute:`close-label`})],u.prototype,`closeLabel`,void 0);export{u as t};