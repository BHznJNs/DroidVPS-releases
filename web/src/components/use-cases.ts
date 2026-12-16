import { html, css } from "lit";
import { msg } from "@lit/localize";
import { LocalizedElement, iconStyles } from "./base";
import { serviceIcon } from "../icon";
class UseCases extends LocalizedElement {
  static override styles = [
    super.styles,
    iconStyles,
    css`
      .cards {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
      }
      article {
        padding: 28px;
        background: white;
        border: 1px solid #e5e6df;
        border-radius: 22px;
      }
      h3 {
        font-size: 22px;
        margin: 18px 0 6px;
      }
      .agent {
        margin-top: 20px;
        background: #19374f;
        color: white;
        border-radius: 22px;
        padding: 28px;
        display: grid;
        grid-template-columns: 1.3fr 1fr;
        gap: 26px;
        align-items: center;
      }
      blockquote {
        margin: 0;
        color: #19374f;
        background: #ffdfbf;
        padding: 18px;
        border-radius: 16px 16px 2px 16px;
      }
      article svg {
        width: 50px;
        height: 50px;
        padding: 11px;
      }
      article p,
      .agent h3 {
        margin: 0;
      }
      .agent p {
        color: #e0ebf3;
        margin: 8px 0 0;
      }
      article:nth-child(2) svg {
        color: #be501c;
        background: #ffead8;
      }
      article:nth-child(3) svg {
        color: #167567;
        background: #dcf4ee;
      }
      @media (max-width: 850px) {
        .agent,
        .cards {
          grid-template-columns: 1fr;
        }
      }
    `,
  ];

  protected override render() {
    return html`<section>
      <h2>${msg("旧手机还能帮你做这些事", { id: "uses" })}</h2>
      <div class="cards">
        <article>
          ${serviceIcon("OpenList")}
          <h3>${msg("多个网盘，一个入口", { id: "drivesTitle" })}</h3>
          <p>
            ${msg("忘了文件存在哪个网盘？用 OpenList 把常用网盘接到一起，在一个网页里就能逐个浏览和整理。", { id: "drivesBody" })}
          </p>
        </article>
        <article>
          ${serviceIcon("FreshRSS")}
          <h3>${msg("把想读的文章收在一起", { id: "feedsTitle" })}</h3>
          <p>
            ${msg("把喜欢的博客和新闻源加到 FreshRSS。旧手机每半小时刷新一次，打开浏览器就能读到更新。", { id: "feedsBody" })}
          </p>
        </article>
        <article>
          ${serviceIcon("Syncthing")}
          <h3>${msg("让文件跟着你走", { id: "syncTitle" })}</h3>
          <p>
            ${msg("用 Syncthing 在多台设备间同步文件夹。在一台设备上改完文档，其他设备联网后就能自动同步更新。", { id: "syncBody" })}
          </p>
        </article>
      </div>
      <div class="agent">
        <div>
          <h3>
            ${msg("不会用服务器？告诉 Agent 你想做什么", { id: "agentTitle" })}
          </h3>
          <p>
            ${msg("DroidVPS 内置 MCP 服务。在「概览」复制 MCP 地址，把它添加到你日常使用的 Agent 中，就能用日常语言让它帮你部署服务。", { id: "agentBody" })}
          </p>
        </div>
        <blockquote>
          ${msg("“我想在浏览器里读博客，帮我在这部手机上安装并启动 FreshRSS，再告诉我怎么打开它。”", { id: "agentQuote" })}
        </blockquote>
      </div>
    </section>`;
  }
}
customElements.define("use-cases", UseCases);
