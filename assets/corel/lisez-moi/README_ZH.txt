适用于 CorelDRAW 的 VAP Technologie 按钮 — CutStudio 与 VersaWorks 7
VAP Technologie — https://vaptechnologie.fr/en/

CutStudio 1.1.2：从 CorelDRAW 打开 Roland CutStudio。
VersaWorks 7 1.6.2：导出为 PDF 并放入所选的 VersaWorks 队列。
管理器 0.6.3：在一个窗口中添加或移除两个按钮。
按钮本身不会启动打印或切割。

系统要求
CorelDRAW（工具栏不会出现在 Corel DESIGNER 中）。CutStudio 按钮需要 Roland CutStudio 及其 CorelDRAW 插件。VersaWorks 按钮需要 VersaWorks 7 和至少一台已配置的 Roland 打印机。

测试环境（仅一台电脑）
Windows 11 Pro, CorelDRAW Technical Suite 2026 (27.2.0.135), Roland CutStudio 3.14.0, Roland VersaWorks 7.8.1. 其他版本未经验证。

文件未签名
程序未经数字签名：Windows 可能显示警告。请勿关闭安全防护。请核对 SHA-256 值；如不一致或有疑问，请勿运行。
  Get-FileHash .\VAP_Technologie_*.exe -Algorithm SHA256
54f020f1cba0bd2991bf239071daa80f353aeee2b42c14afd402ff722d783c7e  VAP_Technologie_CutStudio_v1.1.2.exe  (v1.1.2)
e34f1705ef0860ef1692a7499acc88677d8688740e0ba6dff4be5b8b3e163b5e  VAP_Technologie_VersaWorks7_v1.6.2.exe  (v1.6.2)
ff3e185e29b43eb88ce2b83fc8f13c2e0ddfb98b9cf6c8351848353ad6e216ee  VAP_Technologie_Gestionnaire_v0.6.3.exe  (v0.6.3)

安装
1. 关闭 CorelDRAW。
2. 运行所需程序并选择语言。
3. 点击“安装”，等待成功提示。
4. 打开 CorelDRAW：按钮位于 VAP Technologie 工具栏。

首次发送到 VersaWorks 之前
根据设置，队列可能在文件到达后立即处理。请先用没有自动操作（不 RIP、不打印、不切割）的队列测试。

恢复原状
1. 移除按钮：关闭 CorelDRAW 后点击“卸载”。宏和其他按钮会保留。
2. 管理器：在已安装项目标签页中，对所需备份点击“还原…”。
3. 手动：关闭 CorelDRAW，打开 %APPDATA%\VAP Technologie\Installateur\Sauvegardes；备份中的 manifeste.txt 说明每个副本应放回的位置。

限制
RIP 处理、打印和切割未经验证。 1.6.2 版未重新测试“裁剪后的选区”。未测试 VersaWorks 7.8.4。

帮助
vapfrenchtec@gmail.com

许可
© 2026 VAP Technologie。免费软件，不提供任何担保。个人和商业用途均可免费使用。未经书面许可，不得修改或再分发。
CorelDRAW 是 Corel Corporation 和/或其子公司在加拿大、美国和/或其他国家/地区的商标或注册商标。VersaWorks 和 CutStudio 是 Roland DG Corporation 的商标。VAP Technologie 是独立项目，与 Corel 或 Roland DG 无关联，也未获其认可或赞助。其他商标归各自所有者所有。
