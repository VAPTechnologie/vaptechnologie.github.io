CorelDRAW → VersaWorks 7 — README (version 1.5.2)
VAP Technologie — https://vaptechnologie.fr/en/

The VW button exports your work as a PDF and drops it into the VersaWorks queue you choose. The button itself does not start any printing or cutting.

TESTED WITH
Windows 11, CorelDRAW Technical Suite 2026 (27.2), VersaWorks 7.8.1. Other versions are not validated.

CHECK YOUR DOWNLOAD
The installer is not signed: Windows may show a warning. Do not turn off your protections. If in doubt, do not run it.
File: VAP_Technologie_VersaWorks7_v1.5.2.exe
In PowerShell, from your download folder:
  Get-FileHash .\VAP_Technologie_VersaWorks7_v1.5.2.exe -Algorithm SHA256
Expected hash:
  50a18c7e26419cb96d65b51ba8e5d857829507ac7ec56c69c5a34ceb9059f144

INSTALL
1. Close CorelDRAW.
2. Run the installer and choose your language.
3. The active workspace is detected; "Choose…" lets you pick another one.
4. Click "Install" and wait for "Installation successful".
5. Open CorelDRAW: the VW button is on the VAP Technologie toolbar.

SEND A JOB
BEFORE YOUR FIRST SEND: depending on its settings, a queue may process a file as soon as it arrives. For your tests, choose a queue with no automatic action (no RIP, no printing, no cutting).
1. Open your document and click VW.
2. Choose "Active page" or "Cropped selection" (select the objects before clicking; this option replaces the clipboard content).
3. Choose the Roland printer and the queue, then "Choose". "Cancel" sends nothing.
4. Check in VersaWorks that the job has arrived in the right queue before printing or cutting. CorelDRAW shows no confirmation.

QUEUES
The window offers the queues open in VersaWorks; "Show all queues" lists them all.
VersaWorks saves the open queues when it closes: after adding or removing a queue, close VersaWorks, then click VW again. Do not choose a removed queue.

SPOT COLOURS
The export is set to keep them without conversion. This was not re-checked on the final 1.5.2 version: check them in VersaWorks before any production.

UPDATE
Close CorelDRAW, run the new installer and click "Install", even if the window says "Installed".
- Recognised earlier VAP macro: backed up, then replaced ("Update done").
- Different, unknown macro: it is kept ("Warning: a different macro was kept") and is NOT updated. Close CorelDRAW, back up that file, check where it comes from, and only then rename it and run the installation again.

UNINSTALL (REMOVES THE BUTTON)
Close CorelDRAW, run the installer, click "Uninstall". The macro is not deleted; the toolbar and other buttons stay.

LIMITS
RIP processing, printing and cutting are not validated. Uninstallation was not re-tested on a real computer in the last test. A VersaWorks update may change how open queues are listed.

HELP
The "Feedback / bug" link in the installer, or vapfrenchtec@gmail.com.

LICENCE
© 2026 VAP Technologie. Free software, provided without warranty. Free for personal and professional use. No modification or redistribution without written permission. Not affiliated with Corel or Roland DG; CorelDRAW and VersaWorks belong to their owners.
