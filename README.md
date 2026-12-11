# EASyWEB
EASyWEB is a Trilithic EASyPLUS simulator designed for anyone that doesn't have access to a real unit.

## So... what can EASyWEB do?
EASyWEB is designed as an EAS decoder, not a full ENDEC. Technically, you can encode alerts but you have to actually get a SAME header. It has a character generator (CGEN) similar to the EASyPLUS, including all of its scroll positions and color options. Oh yea, you can apply a motion blur to it too. It has distorted audio just like the real EASyPLUS that took off the shelf parts. That's pretty much it, a fancier WEBDEC.

## THANKS TO:
https://youtube.com/@gigabyte97-z9b for programming most of the way
https://youtube.com/@unixproto and imharv.dev for the idea and inspiration
https://youtube.com/@jim_9996, https://youtube.com/@verysmartdummy, https://youtube.com/@theguyeasmocks https://youtube.com/@leviathan7627, and https://youtube.com/@xyzlojones, https://youtube.com/@WildDiamond07, and https://youtube.com/@CloudysoftCorpWX for suggestions
Trilithic for existing
The fans for enjoying!

## Legal disclaimer:
This system is intended for hobbyist use only. It is not intended for use as a real system or life-saving information. All EAS tones it can generate are COMPLETELY VALID and could lead you to federal prison if played over TV or radio airwaves.

EASyPLUS and Trilithic are owned by VIAVI, Inc. We do not claim to own the trademarks.

## AI usage disclaimer:
Generative AI (Claude and ChatGPT) has been fully used in this project's code. However, the idea, the imagery, the fonts, the documentation, etc. was all done by humans. Yes, we are lazy and we don't know how to code. 

## If you like EASyWEB...
You can also check out
https://xpdev.itch.io/easyplus-mini - EASyPLUS simulator for the NES (not made by us, but we thought it was cool)
https://webdec.imharv.dev - an online based EAS decoder that was the inspiration for this project
https://eas.tools - a suite of EAS tools for your next EAS mock, you can even generate SAME headers

## Release notes
v1.00 - initial release
v1.01 - fixes a bug where you cannot upload audio and fixes the 24 fps glitch.
v1.02 - accurately decodes EANs, fixes tune-to screen and alert crawl
v1.03 - added a clear EAS log button and call-sign override
v1.10 - added older firmware releases, fixed grey color for more accuracy, added Local Access Alerts, added an option for a short RWT, fixed scroll positions 10 and 11, added a confirmation message for aborting EANs, and fixed the LCD screen.
v1.11 - added 16:9 aspect ratio.
v1.20 - added interlacing and deinterlacing, and luma smear (implemented from https://github.com/ntsc-rs/ntsc-rs).
v1.30 - added CAP alerts, custom LAA messages, EAN test message, fixed marine locations, and fixed the text outline on white + grey text screen.
v1.31 - added Spanish alerts, fixed a marine location, fixed sample rate on EAS tones, added automatic RWTs and FIPS filter.
v1.32 - fixed issue with 4:3 videos suddenly changing back to their original aspect ratio, automatically disabled listening for importing URLs, fixed custom LAA crawl positions, fixed audio decoding while sending alerts, feature to disable decoded RWTs audio and ATT tone, feature to disable selected events, and added camera/screen sharing functionality.
v2.00 - the final major build of EASyWEB, including updated EAS tones, an option to have the 1050 Hz tone be the attention tone, Discord webhook improvements, no duplicate alerts unless acknowledged by the user, when pressing arrow keys, you can see the full EAS log on the LCD, LCD displays now display 8.09 or selected firmware version, EAN test message removed from 8.0, added Spanish tune-to screen, fixed EAN stuff, including the way it works, and not applying the EASyPLUS effects to it, and a bunch of minor fixes. There will be updates in the future, but just know this is the final major release unless more documentation comes out. Thanks to everyone who has supported EASyWEB! (We will still maintain it, don't worry!)

## Text-to-speech messages

In the encoder, open **Text-to-speech audio message**, enter text, choose a voice and select **Generate speech**. Preview the result, then enter a SAME header and press **OK!**; the generated audio is used in the same way as an imported or recorded message, including the selected EASyPLUS effects. Generating speech does not send an alert by itself. EMNet requires a complete ZCZC header as its input.

The voice list and synthesis use the remote EAS Tools toolkit service at Wags' Puzzle Space, not browser-local WASM voices. Text and the selected voice are sent to that third party. The service may be unavailable, limits users to 50 successful requests per day (reset at midnight Central), and may take up to 90 seconds. See the [TTS documentation](https://eas.tools/tts-docs.html) and [voice demos](https://eas.tools/demos.html). Imported or recorded audio remains available as an alternative.

Device voices are also listed for speaker preview, where supported. Browser speech synthesis does not expose the generated audio to the app, so device-voice previews cannot be included in encoded alerts. The EAS Tools local WASM voices are not currently included.

## Guided alerts and custom text

Open **Guided SAME alert builder** to choose an originator and event, enter one or more known six-digit SAME locations, duration, UTC issue time (or leave it blank for now), and sender ID. **Build header** fills the existing header box for review; **OK!** encodes it. Custom originator and event codes must be three characters; optional names apply for the current session. The header box also accepts unknown three-character codes. Other receivers may not recognize invented codes. EAN events and EAN/PEP originators remain blocked.

Under **Custom language and display text**, enter your own page, alert log, and crawl text and enable the checkbox to apply it to newly created non-EAN alerts. Blank fields retain the generated text. This is manual text, not automatic translation, and does not change the SAME header or spoken message. Some scripts may not render in the simulated display font. English and Spanish modes remain available. Clear the checkbox to return to the normal display.

New TTS controls provide a fallback message on browsers missing the APIs they require; the rest of the application still requires a modern browser and compatibility with particular older versions is not guaranteed. The EAS Tools local WASM voices are not included yet.

To start a spoken announcement from the SAME header, enter or build a valid header and select **Create text from SAME header** in the TTS panel. Review and edit the text before generating speech; this uses the current alert language and formatting settings and does not send an alert. For EMNet, use the raw ZCZC header as the speech text instead.

For a fictional location, choose **Custom location name** in the guided builder. The name is used only in this browser session and is not transmitted. SAME headers always contain a six-digit location: leave the code blank to encode `000000` (all of the United States to receivers), or enter a six-digit custom code. Other receivers may treat it differently or reject it. Do not transmit test alerts over public airwaves.

When custom page fields are enabled, generated alert and crawl text uses those fields too. Explicit custom log or crawl text takes precedence for its respective display. Long page fields are shortened on the simulated screen when necessary to avoid overlapping; the full log text is retained.

### Manual RWT attention tone

**Include attention tone in manual RWTs** adds an eight-second attention tone to RWTs sent with the manual RWT buttons or the SAME header encoder. It is on by default and is saved with the other settings. Turn it off for the original headers-and-EOM-only RWT. The manual RWT buttons do not include a loaded audio message; use the SAME header encoder to include one. Automatic RWTs are unchanged and remain tone-free. This simulator is for hobby use only; do not transmit its alert tones over public airwaves.

Custom display text must be associated with an event code in **Apply only to event code**. Type a code or use **Use event from SAME header**, then enable custom text. It will be ignored for other event codes, so text from a previous tsunami alert cannot silently replace an RWT. Check the status and review the text whenever you change the target event: the app cannot determine whether free-form text actually describes that event.

The checkboxes beside **Guided SAME alert builder** and **Custom language and display text** are mutually exclusive. Enabling either one turns the other off and disables its controls; both can also be off. The manual SAME header field remains available in either mode. To use custom text, choose its event code as described above.

## Recording on older devices

Before recording, choose **Recording quality → Light** to reduce processing and file size. This mode renders at approximately 30 fps while recording and saves video at up to 640 pixels wide (640×480 for 4:3, 640×360 for 16:9) at a lower video bitrate. Audio continues to be recorded. The preview keeps its selected resolution, but video, crawl and interlace/deinterlace motion may appear less smooth during recording. **Standard** retains the original 60 fps capture and current resolution. The choice is saved, applies to automatic recordings too, and cannot be changed during a recording.

Light mode can reduce load but cannot guarantee smooth playback on every device. Lower the display resolution or turn off motion blur, luma smear and interlacing if it still lags. Keep the tab visible: browsers can throttle rendering in the background.
