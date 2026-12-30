CorelDRAW → VersaWorks 7 — 自述文件（版本 1.5.2）
VAP Technologie — https://vaptechnologie.fr

VW 按钮将您的作品导出为 PDF，并放入所选的 VersaWorks 队列。按钮本身不会启动打印或切割。

测试环境
Windows 11、CorelDRAW Technical Suite 2026（27.2）、VersaWorks 7.8.1。其他版本未经验证。

检查下载文件
安装程序未签名：Windows 可能显示警告。请勿关闭安全防护。如有疑问，请勿运行。
文件：VAP_Technologie_VersaWorks7_v1.5.2.exe
在下载文件夹中打开 PowerShell：
  Get-FileHash .\VAP_Technologie_VersaWorks7_v1.5.2.exe -Algorithm SHA256
应得的哈希值：
  50a18c7e26419cb96d65b51ba8e5d857829507ac7ec56c69c5a34ceb9059f144

安装
1. 关闭 CorelDRAW。
2. 运行安装程序并选择语言。
3. 程序会检测当前工作区；点击“选择…”可选择其他工作区。
4. 点击“安装”，等待出现“安装成功”。
5. 打开 CorelDRAW：VW 按钮位于 VAP Technologie 工具栏上。

发送作业
首次发送前：根据设置，队列可能在文件到达后立即处理。测试时请选择没有自动操作的队列（不进行 RIP、打印或切割）。
1. 打开文档并点击 VW。
2. 选择“当前页面”或“裁剪后的选区”（请在点击前选中对象；此选项会替换剪贴板内容）。
3. 选择 Roland 打印机和队列，然后点击“选择”。点击“取消”则不发送任何内容。
4. 打印或切割前，请在 VersaWorks 中确认作业已到达正确的队列。CorelDRAW 不显示确认信息。

队列
窗口列出 VersaWorks 中已打开的队列；“显示所有队列”可显示全部队列。
VersaWorks 在关闭时保存已打开的队列：添加或删除队列后，请关闭 VersaWorks，然后再次点击 VW。请勿选择已删除的队列。

专色
导出设置为保留专色且不做转换。此项未在最终版 1.5.2 上重新检查：投入生产前请在 VersaWorks 中核对。

更新
关闭 CorelDRAW，运行新的安装程序并点击“安装”，即使窗口显示“已安装”。
- 可识别的旧版 VAP 宏：先备份，再替换（“更新完成”）。
- 不同的未知宏：予以保留（“注意：保留了另一个宏”），且不会更新。请关闭 CorelDRAW，备份该文件并确认其来源，之后再重命名并重新安装。

卸载（移除按钮）
关闭 CorelDRAW，运行安装程序，点击“卸载”。宏不会被删除；工具栏和其他按钮保留。

限制
RIP 处理、打印和切割未经验证。上次测试中未在实机上重新测试卸载。VersaWorks 更新可能改变已打开队列的显示方式。

帮助
使用安装程序中的“建议 / 问题”链接，或发送邮件至 vapfrenchtec@gmail.com。

许可
© 2026 VAP Technologie。免费软件，不提供任何担保。个人和专业用途均可自由使用。未经书面许可，不得修改或再分发。与 Corel 和 Roland DG 无关联；CorelDRAW 和 VersaWorks 归各自所有者所有。
