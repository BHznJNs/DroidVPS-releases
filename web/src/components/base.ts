import { LitElement, css, type CSSResultGroup } from "lit";
import { updateWhenLocaleChanges } from "@lit/localize";
export class LocalizedElement extends LitElement {
  constructor() {
    super();
    updateWhenLocaleChanges(this);
  }
  static override styles: CSSResultGroup = css`
    :host {
      display: block;
      min-width: 0;
    }
    * {
      box-sizing: border-box;
    }
    a {
      color: inherit;
      text-decoration: none;
    }
    a:hover,
    summary:hover {
      color: #be481a;
    }
    p,
    small {
      color: #536575;
    }
    button {
      border: none;
      background: none;
      color: #42586a;
      cursor: pointer;
      border-radius: 22px;
    }
    section,
    footer {
      border-top: 1px solid #17364b24;
      padding: 46px 0;
    }
    h2 {
      font-size: clamp(28px, 3vw, 40px);
      margin: 0 0 26px;
      letter-spacing: -0.04em;
    }
  `;
}
export const iconStyles = css`
  svg {
    width: 39px;
    height: 39px;
    padding: 8px;
    background: #dfeeff;
    color: #246799;
    border-radius: 12px;
    stroke: currentColor;
    stroke-width: 2;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
`;
export const dotStyles = css`
  .live:before {
    content: "";
    display: inline-block;
    background: #21a477;
    width: 8px;
    height: 8px;
    border-radius: 100%;
    margin-right: 9px;
  }
`;
