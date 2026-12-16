import { html, css } from "lit";
import { msg } from "@lit/localize";
import { LocalizedElement } from "./base";

class FaqSection extends LocalizedElement {
  static override styles = [
    super.styles,
    css`
      details {
        padding: 18px 0;
      }
      details + details {
        border-top: 1px solid #17364b24;
      }
      summary {
        font-weight: bold;
        cursor: pointer;
      }
    `,
  ];

  protected override render() {
    return html`<section>
      <h2>${msg("开始之前", { id: "faq" })}</h2>
      <details open>
        <summary>${msg("我的旧手机能用吗？", { id: "compatibility" })}</summary>
        <p>
          ${msg("需要搭载 Android 9 或更新系统的 ARM64 手机，无需 Root。能同时运行多少个服务，取决于手机的可用内存和存储空间。", { id: "compatibilityAnswer" })}
        </p>
      </details>
      <details>
        <summary>${msg("怎样装好第一个服务？", { id: "install" })}</summary>
        <p>
          ${msg("从 GitHub 发布页下载 APK 并安装。打开「模板库」，选择想用的服务，按提示填写信息并安装。回到「服务」查看运行状态。网盘授权、设备配对等设置需要在对应服务里完成。", { id: "installAnswer" })}
        </p>
      </details>
      <details>
        <summary>
          ${msg("怎么知道手机还能不能带得动？", { id: "capacity" })}
        </summary>
        <p>
          ${msg("在「概览」查看内存、存储和电池温度。资源紧张时，可以在「服务」里停掉暂时不用的服务。遇到启动问题，也可以查看对应的运行日志。", { id: "capacityAnswer" })}
        </p>
      </details>
    </section>`;
  }
}
customElements.define("faq-section", FaqSection);
