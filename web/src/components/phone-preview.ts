import { html, css } from "lit";
import { msg } from "@lit/localize";
import { LocalizedElement, iconStyles, dotStyles } from "./base";
import { serviceIcon, type ServiceName } from "../icon";

function serviceRow(name: ServiceName, hint: string): [ServiceName, string, SVGElement] {
  return [name, hint, serviceIcon(name)];
}

class PhonePreview extends LocalizedElement {
  static override styles = [
    super.styles,
    iconStyles,
    dotStyles,
    css`
      .stage {
        position: relative;
        display: grid;
        place-items: center;
        height: 570px;
        isolation: isolate;
      }
      .stage:before {
        content: "";
        position: absolute;
        width: 94%;
        aspect-ratio: 1;
        background:
          radial-gradient(#fff6 1px, transparent 1.5px) 0 0/13px 13px,
          #ffb47b;
        border-radius: 50%;
        z-index: -2;
      }
      .stage:after {
        content: "";
        position: absolute;
        width: 98%;
        height: min(46%, 45vw);
        transform: rotate(-32deg);
        border: 1px solid #93522d80;
        border-radius: 100%;
        z-index: -1;
      }
      .phone {
        width: 272px;
        height: 536px;
        background: #eff3f7;
        border: 8px solid #102333;
        border-radius: 39px;
        box-shadow:
          0 0 0 2px #627381,
          10px 23px 35px #452c2130;
        padding: 10px 14px;
        position: relative;
        font-size: 14px;
      }
      .status {
        font: bold 11px Arial;
        margin: 0 7px 22px;
        display: flex;
        justify-content: space-between;
      }
      .status:before {
        content: "";
        position: absolute;
        left: 48%;
        background: #102333;
        width: 11px;
        height: 11px;
        border-radius: 50%;
      }
      strong {
        font-size: 21px;
      }
      .panel {
        background: #213f59;
        color: white;
        padding: 17px;
        border-radius: 18px;
        margin: 14px 0 18px;
      }
      .row {
        background: white;
        border-radius: 15px;
        padding: 13px 10px;
        margin: 9px 0;
        gap: 10px;
      }
      .live {
        color: #167357;
      }
      .tabs {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        position: absolute;
        bottom: 16px;
        left: 12px;
        right: 12px;
      }
      button[aria-pressed="true"] {
        background: #ccdfef;
        color: #143653;
        font-weight: bold;
      }
      .note {
        position: absolute;
        bottom: -17px;
        font-size: 12px;
      }
      .row {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .panel b {
        font: bold 29px/1.6 Arial;
        display: block;
      }
      .row span {
        flex: 1;
        font-weight: bold;
      }
      .row small {
        display: block;
        font-weight: normal;
      }
      .row:nth-child(4) svg {
        color: #be501c;
        background: #ffead8;
      }
      .row:nth-child(5) svg {
        color: #167567;
        background: #dcf4ee;
      }
      .tabs button {
        padding: 9px 0;
      }
      :host(:lang(en)) .tabs button {
        font-size: 12px;
      }
      :host(:lang(en)) .row {
        gap: 5px;
        padding: 13px 6px;
      }
      :host(:lang(en)) .row small {
        font-size: 11px;
      }
      @media (max-width: 850px) {
        .stage {
          margin: 25px auto 0;
          width: min(100%, 510px);
        }
        .phone {
          text-align: left;
        }
      }
    `,
  ];

  static override properties = { active: { state: true } };
  declare private active: number;

  constructor() {
    super();
    this.active = 1;
  }
  private screen(title: string) {
    const dashboard = this.active === 0;
    const [summary, value] = [
      [msg("应用运行时间", { id: "uptime" }), "02:18:36"],
      [msg("正在运行", { id: "running" }), "3 / 3"],
      [msg("精选模板", { id: "featured" }), msg("快速安装", { id: "quick" })],
    ][this.active];
    const rows: [string, string, SVGElement?][] = dashboard
      ? [
          [msg("内存占用", { id: "memory" }), "2.6 / 6 GB"],
          [msg("手机存储占用", { id: "storage" }), "42 / 128 GB"],
          [
            msg("电池状态", { id: "battery" }),
            msg("正在充电 · 32 °C", { id: "charging" }),
          ],
        ]
      : [
          serviceRow("OpenList", msg("多网盘管理", { id: "drives" })),
          serviceRow("FreshRSS", msg("订阅阅读", { id: "feeds" })),
          serviceRow("Syncthing", msg("文件同步", { id: "sync" })),
        ];
    return html`<strong>${title}</strong>
      <div class="panel">${summary}<b>${value}</b></div>
      ${rows.map(
        ([name, hint, icon]) =>
          html`<div class="row">
            ${icon}<span
              >${name}<small>${hint}</small></span
            >${this.active === 1 ? html`<small class="live">${msg("运行中", { id: "live" })}</small>` : null}
          </div>`,
      )}`;
  }
  protected override render() {
    const labels = [
      msg("概览", { id: "dashboard" }),
      msg("服务", { id: "services" }),
      msg("模板库", { id: "gallery" }),
    ];
    return html`<div class="stage">
      <div class="phone">
        <div class="status">9:41 <span>▴ ▰</span></div>
        <div id="screen" aria-live="polite">
          ${this.screen(labels[this.active])}
        </div>
        <div class="tabs">
          ${labels.map((label, index) => html`<button aria-pressed=${index === this.active} @click=${() => (this.active = index)}>${label}</button>`)}
        </div>
      </div>
      <small class="note"
        >${msg("界面示意 · 点按底部标签切换", { id: "preview" })}</small
      >
    </div> `;
  }
}
customElements.define("phone-preview", PhonePreview);
