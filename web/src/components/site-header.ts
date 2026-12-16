import { html, css } from "lit";
import { msg } from "@lit/localize";
import { LocalizedElement } from "./base";
import logo from "../../../assets/icon.svg";
import { getLocale, changeLanguage } from "../l10n/locale";
class SiteHeader extends LocalizedElement {
  static override styles = [
    super.styles,
    css`
      header {
        height: 86px;
        border-bottom: 1px solid #17364b24;
      }
      .brand {
        font: bold 23px Arial;
        gap: 10px;
      }
      img {
        width: 41px;
        border-radius: 12px;
      }
      nav {
        gap: 34px;
        font-size: 15px;
      }
      #language {
        border: 1px solid #19374f55;
        font-weight: bold;
        padding: 6px 12px;
      }
      header,
      nav,
      .brand {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      @media (max-width: 850px) {
        nav {
          gap: 14px;
          font-size: 13px;
        }
        nav a:first-child {
          display: none;
        }
        .brand {
          font-size: 18px;
        }
        img {
          width: 33px;
        }
        header {
          height: 70px;
        }
      }
      @media (max-width: 480px) {
        nav a[href^="https"] {
          display: none;
        }
      }
      @media (max-width: 350px) {
        nav {
          gap: 6px;
        }
        .brand {
          gap: 4px;
          font-size: 16px;
        }
      }
    `,
  ];
  switchLanguage() {
    return changeLanguage(getLocale() === "en" ? "zh-CN" : "en");
  }
  protected override render() {
    const target = getLocale() === "en" ? "zh-CN" : "en";
    return html`<header>
      <a class="brand" href="#"><img src="${logo}" alt="" />DroidVPS</a>
      <nav>
        <a href="#uses">${msg("使用场景", { id: "navUses" })}</a
        ><a href="#faq">${msg("常见问题", { id: "navFaq" })}</a
        ><a href="https://github.com/BHznJNs/DroidVPS-releases">GitHub ↗</a
        ><button id="language" lang=${target} @click=${this.switchLanguage}>
          ${target === "en" ? "English" : "中文"}
        </button>
      </nav>
    </header>`;
  }
}
customElements.define("site-header", SiteHeader);
