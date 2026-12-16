import { html, css } from "lit";
import { msg } from "@lit/localize";
import { LocalizedElement } from "./base";
import "./phone-preview";
class HeroSection extends LocalizedElement {
  static override styles = [
    super.styles,
    css`
      .hero {
        display: grid;
        grid-template-columns: 53% 47%;
        align-items: center;
        padding: 34px 0 54px;
      }
      h1 {
        font-size: clamp(42px, 5.1vw, 72px);
        line-height: 1.22;
        letter-spacing: -0.045em;
        margin: 20px 0;
      }
      em {
        font-style: normal;
        color: #d45220;
      }
      .intro {
        max-width: 465px;
        font-size: 19px;
        margin-bottom: 32px;
      }
      .actions {
        justify-content: flex-start;
        gap: 24px;
        margin-bottom: 12px;
        font-weight: bold;
      }
      .cta {
        background: #19374f;
        color: white;
        border-radius: 14px;
        padding: 15px 25px;
        display: inline-block;
      }
      .cta:hover {
        color: white;
        background: #305575;
      }
      .hero {
        border: 0;
      }
      .actions {
        display: flex;
        align-items: center;
      }
      :host(:lang(en)) h1 {
        font-size: clamp(38px, 4.6vw, 65px);
      }
      @media (max-width: 850px) {
        .hero {
          grid-template-columns: 1fr;
          text-align: center;
        }
        .intro {
          margin: 20px auto;
          font-size: 16px;
        }
        .actions {
          justify-content: center;
          gap: 16px;
          font-size: 14px;
        }
        .cta {
          padding: 13px 16px;
        }
        h1 {
          font-size: clamp(32px, 9.5vw, 58px);
        }
      }
      @media (max-width: 480px) {
        .actions {
          flex-wrap: wrap;
        }
      }
    `,
  ];

  protected override render() {
    return html`<section class="hero">
      <div>
        <h1>
          <span>${msg("把闲置安卓手机", { id: "headlineFirst" })}</span
          ><br /><span>${msg("变成", { id: "headlineSecond" })}</span
          ><em>${msg("口袋服务器", { id: "headlineAccent" })}</em>
        </h1>
        <p class="intro">
          ${msg(html`在 DroidVPS 里选好模板，跟着提示就能开始，<strong>无需 Root</strong>。`, { id: "intro" })}
        </p>
        <div class="actions">
          <a
            class="cta"
            href="https://github.com/BHznJNs/DroidVPS-releases/releases/latest"
            >${msg("点此下载", { id: "download" })}</a
          ><a href="#uses">${msg("看看能做什么 ↓", { id: "explore" })}</a>
        </div>
        <small
          >${msg("Android 9 及以上 · ARM64", { id: "requirements" })}</small
        >
      </div>
      <phone-preview></phone-preview>
    </section>`;
  }
}
customElements.define("hero-section", HeroSection);
