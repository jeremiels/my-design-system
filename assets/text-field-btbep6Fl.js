import{g as e}from"./static-html-nHh6_fqx.js";import{c as t,f as n,l as r}from"./unicorne-DHBNyqIa.js";import{n as i,t as a}from"./live-DXOYALEm.js";var o=class extends i{constructor(...e){super(...e),this.type=`text`}static{this.componentName=`text-field`}renderControl(){return e`
      <input
        part="input"
        class="control"
        id="control"
        type=${this.type}
        .value=${a(this.value)}
        ?required=${this.required}
        ?readonly=${this.readOnly}
        ?disabled=${this.isDisabled}
        autocomplete=${t(this.autocomplete)}
        minlength=${t(this.minLength)}
        maxlength=${t(this.maxLength)}
        pattern=${t(this.pattern)}
        aria-invalid=${this.controlInvalid}
        aria-describedby=${this.controlDescribedBy}
        @input=${this.handleInput}
        @change=${this.handleChange}
        @keydown=${this.submitOnEnter}
      />
    `}};r([n({type:String})],o.prototype,`type`,void 0),r([n({type:Number,attribute:`minlength`})],o.prototype,`minLength`,void 0),r([n({type:Number,attribute:`maxlength`})],o.prototype,`maxLength`,void 0),r([n({type:String})],o.prototype,`pattern`,void 0);export{o as t};