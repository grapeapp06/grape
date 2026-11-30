# Grape 1.0.11 — Test and screenshot report

**Build tested:** Grape 1.0.11 (Windows x64)
**Installer:** `GrapeSetup-1.0.11.exe` (SHA-256 `1a1967989148376fff4386e61e02298f47dd6f13c474a55570f2b0b621353318`)
**Installed application:** `%LOCALAPPDATA%\Grape\app\Grape.exe`
**Test date:** 2026-11-29

## Authenticity statement

Every screenshot in this report was captured from the running Grape 1.0.11 Windows application (WinForms host + WebView2) or from the real guest page it served. The guest was a normal Chrome window, not a mockup. The desktop content used for screen sharing was a real Windows desktop: the official browser version of **Minecraft Classic** (`https://classic.minecraft.net/`), File Explorer, and Notepad. The camera image came from the machine's **Integrated Camera**; no OBS, virtual camera, generated UI, HTML recreation, or edited application UI was used.

Because Minecraft Java/Bedrock was not installed on this machine, the real, playable browser version of Minecraft Classic was used. It is genuine Minecraft content, but it must not be described as Java or Bedrock Edition.

## Environment

- Windows 10 Pro 10.0.19045, x64, session 1, 1366 x 768 (work area 1366 x 738).
- Google Chrome 156.0.8078.80 for the guest; Grape's embedded WebView2 for the host.
- Host display through Grape: 1272 x 618 CSS pixels.
- Guest display: 1350 x 617 CSS pixels (Chrome viewport).
- Host network: local machine; guest joined over the host's Radmin VPN address `26.22.182.86`.
- Room: **Produto** / code **GDJMMNXUG646** / limit 8 / 3 participants.
- Participants: **ethan** (host, Itachi avatar), **chloe** (Nezuko avatar), **noah** (Gojo avatar).
- Anime profile pictures were user-supplied Pinterest images; no stock or AI-generated faces were used.

## Artifact index

| Screenshot | What it shows |
|---|---|
| `home/grape_home.png` | Real Grape home screen, build 1.0.11, signed-in local profile, empty room form. |
| `rooms/room_creation.png` | Room creation filled with the real room name and capacity. |
| `rooms/room_multiple_participants.png` | Host room with ethan and chloe in the participant list. |
| `settings/device_settings.png` | Settings modal with real camera, microphone, and speaker devices, anime avatars visible behind it. |
| `camera/camera_active.png` | Host camera active using the physical Integrated Camera. The image is dark because the camera is covered/shuttered; it is not simulated. |
| `chat/room_chat.png` | Real room chat with short, informal Portuguese messages. |
| `screen_transmission/windows_desktop_transmission.png` | Host viewing chloe's real entire-screen share: Minecraft Classic, File Explorer, and Notepad. |
| `screen_transmission/minecraft_transmission.png` | Host viewing chloe's enlarged Minecraft Classic window. |
| `multiple_screens/multiple_screens.png` | Host's **Várias telas** view with two simultaneous screen shares: chloe's desktop and noah's File Explorer window. |
| `app_close/app_close.png` | Guest page after the host closed Grape: `Reconectando...`, host shown as `Sem conexão`. |

## Test results

### 1. Installation and launch — passed

- The official v1.0.11 asset downloaded from the GitHub release and its SHA-256 was recorded.
- Grape installed and launched as version 1.0.11; the app created its local HTTPS endpoint on port 8443.
- The home page rendered correctly in the embedded WebView2, including the version/build label.
- The installer was run with an explicit `/DIR` to keep the installed files under `%LOCALAPPDATA%\Grape\app`; without that, the test setup had staged the app in a temporary directory.

### 2. Home and local profile — passed

- The local profile was set to **ethan** with the Itachi anime avatar.
- The name field, avatar preview, create-room section, and join-by-link section all worked.
- No account or login was required, matching the documented account-free model.

### 3. Room creation — passed

- Created room **Produto** with capacity **8**.
- A random room code, **GDJMMNXUG646**, was generated and displayed in the room header.
- The room URL was usable by both the host and a browser guest.

### 4. Guest join / second participant — passed with one persistence warning

- A second Chrome profile opened the real guest URL: `https://26.22.182.86:8443/room.php?code=GDJMMNXUG646`.
- **chloe** joined without an account; the participant count changed from 1 to 2.
- The guest could be heard/seen as a participant and appeared in the host list with the Nezuko avatar.
- When the guest avatar was updated inside the room, the room updated but Chrome also showed: `Perfil atualizado na sala, mas a persistência local ou online falhou`. The change held for the live session but is a real persistence limitation to document.

### 5. Participant list — passed

- Host view showed **Membros (3)** after the third guest joined.
- The host badge, mute controls, overflow menu, camera/screen state labels, and participant avatars all rendered.
- **ethan** displayed `Só áudio` after the host camera was turned off; **chloe** and **noah** displayed `Transmitindo` while their screen shares were active.

### 6. Camera — passed as a hardware test; limited by the physical camera

- The host camera toggle requested the real **Integrated Camera** (`04f2:b6d9`).
- Chrome/WebView2 showed the actual camera feed; no virtual camera or simulated image was used.
- The feed was almost entirely black with black side bars. This is consistent with a closed privacy shutter or covered lens on this laptop; it is a hardware/environment limitation, not generated content.
- An intermittent state-sync issue was observed: after one camera toggle the participant list still showed `Câmera ligada` while the button's accessible label had changed to `Ligar câmera`. A later toggle correctly showed `Só áudio`.

### 7. Microphone and device selectors — passed

- The settings modal listed concrete devices:
  - `Integrated Camera (04f2:b6d9)`
  - `Microfone (Realtek High Definition Audio)`
  - `Alto-falantes (Realtek High Definition Audio)`
- The microphone selector and save action worked; saving showed the toast `Configurações salvas`.
- Chrome asked for microphone permission when a guest started a screen share; the prompt is a real Chrome permission UI. Audio routing itself was not audibly verified in this test.

### 8. Chat — passed

- Chat messages were sent and displayed in real time between host and guest.
- Messages used in the final capture were deliberately short and informal: `eae kkk tá me ouvindo?`, `tô sim, de boa`, `boa, vou testar compartilhar a tela aqui`.
- As documented by the product, chat history is not retained after the room/session; this is expected behavior, not a defect.

### 9. Screen transmission — passed

- The guest used Chrome's native getDisplayMedia picker to share the **entire screen**.
- The host selected **chloe** in the participant list and opened the **Tela** tab, which showed the live desktop stream.
- The shared desktop contained real, recognizable content: Minecraft Classic, File Explorer at `C:\Users\kaua\Documents\grape-site`, and a Notepad window with a Portuguese test checklist.
- The Chrome `Parar de compartilhar` bar is visible in the whole-screen capture. That is Chrome's own sharing UI, not an app mockup.
- A separate capture showed the Minecraft Classic window enlarged; it remains real browser gameplay, not a video or image.

### 10. Multiple simultaneous screen shares — passed

- A third participant, **noah**, joined with a Gojo anime avatar.
- chloe continued sharing the entire desktop; noah started a second share of a real **File Explorer** window.
- The host used **Ver várias telas ao mesmo tempo** and added noah's stream. The **Várias telas** view displayed both live streams side by side.
- The participant list simultaneously showed both chloe and noah as `Transmitindo`.
- This verifies that the host can receive and display more than one screen stream at the same time in this build.

### 11. Application close — passed, with expected guest reconnect

- The host window was closed with a normal window-close request.
- The local server on port 8443 stopped; a subsequent TCP connection to `127.0.0.1:8443` failed.
- The guest page changed to `Reconectando...` and the host participant showed `Sem conexão`.
- The guest does not receive a definitive room-closed page; it stays in a reconnect loop while the host is gone. This is the observed shutdown behavior and should be communicated to users.

## Problems and limitations found

1. **Website version/download metadata is stale.** The public site still advertises `v1.0.7 · Windows · 457 MB`, while the actual tested release is v1.0.11 and the installer is 310,368,283 bytes (about 296 MiB). This can mislead users about the current build and download size.
2. **Guest profile persistence warning.** Updating the guest profile in-room produced `Perfil atualizado na sala, mas a persistência local ou online falhou`. The live session updated, but persistence is unreliable.
3. **Host profile changes can leave stale visuals.** Changing the host's profile did not always refresh the large video-stage placeholder until a reload; the participant list updated. The room itself remained usable.
4. **Camera state can be stale.** The camera indicator/list and the toggle button briefly disagreed after a toggle. The final tested state (`Só áudio`) was correct, but the intermediate inconsistency is real.
5. **The physical camera feed is dark.** The Integrated Camera was covered or privacy-shuttered. This is a hardware limitation; the capture was intentionally not replaced with a simulated image.
6. **Host native screen picker was unreliable.** The host's embedded WebView2 picker did not appear consistently. Guest Chrome's native picker was reliable when driven manually.
7. **Chrome's `--auto-select-desktop-capture-source` flag was ignored.** Chrome 156 still displayed the native picker; it could not be bypassed by the launch flag. The picker had to be operated manually.
8. **Chrome window list did not always include the Minecraft window.** While selecting noah's window share, Chrome listed multiple Chrome/Explorer/Notepad windows but not the Minecraft Chrome window at that moment; a File Explorer window was shared instead for the second stream. The Minecraft content was still tested through chloe's entire-screen share.
9. **Whole-screen shares include Chrome's sharing toolbar.** The `Parar de compartilhar` bar appears inside the captured screen. This is expected browser behavior, but it is visible in the screenshots.
10. **No central relay/TURN verification.** The test used the local machine and the Radmin VPN address; external NAT traversal and the no-central-relay claim were not independently verified with packet capture.
11. **Chat is intentionally ephemeral.** No chat history is available after leaving/reloading; this matches the documented design.

## What worked

- Installation, launch, and version display.
- Account-free local profile and anime avatar selection.
- Room creation with random code and capacity.
- Browser guest join over the LAN/Radmin address.
- Participant list, host badge, mute controls, and participant state labels.
- Real camera activation (hardware-limited dark image), microphone selection, and device settings.
- Real-time informal chat.
- Entire-screen sharing from Chrome, host `Tela` view, and a second simultaneous window share.
- Multiple-screen host layout with two live streams.
- Graceful host close, server shutdown, and guest disconnect/reconnect indication.

## Reproducibility notes

- Start Grape 1.0.11 and create a room; use the displayed guest link.
- For a guest, open the link in Chrome with `--ignore-certificate-errors` for the local self-signed certificate, or accept the certificate warning normally.
- Use the in-room settings (gear) to set the display name and upload the anime avatar.
- For a screen share, click the screen icon and choose a real Chrome picker source; the native picker is part of Chrome and is not controlled by Grape.
- To see multiple streams, start a share as a second guest, then use the host's **Ver várias telas ao mesmo tempo** button and add that participant.

## Files retained

All final screenshots are under `C:\Users\kaua\Documents\grape-site\screenshots`; the report is this file (`TEST_REPORT.md`). Temporary browser profiles and intermediate captures remain outside the deliverable folder and are not part of the final screenshot set.
