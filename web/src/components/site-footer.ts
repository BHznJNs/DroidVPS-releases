import { html, css } from "lit";
import { msg } from "@lit/localize";
import { LocalizedElement } from "./base";

class SiteFooter extends LocalizedElement {
  static override styles = [
    super.styles,
    css`
      footer {
        font-size: 14px;
      }
      footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
    `,
  ];

  protected override render() {
    return html`<footer>
      <b>${msg("DroidVPS · 口袋服务器", { id: "footer" })}</b
      ><a href="https://github.com/BHznJNs/DroidVPS-releases/releases"
        >${msg("前往发布页 ↗", { id: "releases" })}</a
      >
    </footer>`;
  }
}
customElements.define("site-footer", SiteFooter);
