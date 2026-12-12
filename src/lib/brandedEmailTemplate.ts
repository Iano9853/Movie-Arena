/**
 * Movie Arena - Official Branded Email Template Engine
 * Generates ultra-responsive, dark-mode cinematic HTML emails with brand colors:
 * Neon Cyan (#06b6d4), Electric Blue (#3b82f6), Amber Gold (#0ea5e9), Obsidian Cinema (#07070c).
 */

export interface BrandedEmailOptions {
  recipientName: string;
  recipientEmail: string;
  verificationUrl: string;
  appUrl?: string;
  supportPhone?: string;
  supportEmail?: string;
}

export function generateBrandedVerificationEmailHtml(options: BrandedEmailOptions): string {
  const {
    recipientName = "VIP Streamer",
    recipientEmail,
    verificationUrl,
    appUrl: _appUrl = "https://ais-pre-oayyshxzuwvxaor2ctsljf-161211213145.europe-west2.run.app",
    supportPhone = "+254713020146",
    supportEmail = "mutinditechnologies@gmail.com"
  } = options;

  const currentYear = new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Verify Your Email • Welcome to Movie Arena</title>
  <style type="text/css">
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    table { border-collapse: collapse !important; }
    body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; background-color: #07070c; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #e2e8f0; }
    a { color: #06b6d4; text-decoration: none; }
    @media screen and (max-width: 600px) {
      .email-container { width: 100% !important; margin: auto !important; }
      .fluid-padding { padding-left: 16px !important; padding-right: 16px !important; }
      .feature-col { display: block !important; width: 100% !important; margin-bottom: 12px !important; }
      .cta-button { width: 100% !important; text-align: center !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #07070c; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #e2e8f0;">

  <!-- Preview Text Spacing Trick -->
  <div style="display: none; font-size: 1px; color: #07070c; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden;">
    🎬 Welcome to Movie Arena! Please verify your email to unlock 11 fast streaming servers, Asian Dramas, DJ Afro releases & offline downloads!
  </div>

  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #07070c;">
    <tr>
      <td align="center" style="padding: 24px 12px;">

        <!-- Main Wrapper Container -->
        <table border="0" cellpadding="0" cellspacing="0" width="600" class="email-container" style="max-width: 600px; background-color: #0c0d16; border: 1px solid #1e2238; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.8);">

          <!-- Top Brand Header Banner -->
          <tr>
            <td align="center" style="background: linear-gradient(135deg, #090a12 0%, #101426 50%, #061c28 100%); padding: 32px 24px; border-bottom: 2px solid #06b6d4; position: relative;">
              
              <!-- Popcorn / Cinema Badge -->
              <table border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="background-color: #06b6d4; color: #07070c; font-weight: 900; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; padding: 6px 14px; border-radius: 9999px; font-family: monospace;">
                    🍿 VIP CINEMA CLUB • PREMIERE PASS
                  </td>
                </tr>
              </table>

              <!-- Main App Title -->
              <h1 style="margin: 16px 0 6px 0; font-size: 28px; font-weight: 900; letter-spacing: -0.5px; color: #ffffff; text-transform: uppercase;">
                MOVIE <span style="color: #38bdf8;">ARENA</span>
              </h1>

              <p style="margin: 0; font-size: 13px; color: #94a3b8; letter-spacing: 1px; text-transform: uppercase; font-family: monospace;">
                Ultra HD Cinema • Asian Drama Vault • DJ Afro Archive • TV Casting
              </p>
            </td>
          </tr>

          <!-- Welcome & Personalized Verification Card -->
          <tr>
            <td class="fluid-padding" style="padding: 32px 28px 24px 28px;">
              
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>
                    <h2 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 800; color: #ffffff;">
                      Welcome to the Family, <span style="color: #38bdf8;">${recipientName}</span>! 🎉
                    </h2>
                    <p style="margin: 0 0 18px 0; font-size: 15px; line-height: 1.6; color: #cbd5e1;">
                      Thank you for joining <strong>Movie Arena</strong>! We are thrilled to welcome you to the world’s premier high-speed entertainment hub.
                    </p>
                    <p style="margin: 0 0 24px 0; font-size: 14px; line-height: 1.6; color: #94a3b8;">
                      To activate your account, protect your profile, and unlock unlimited zero-buffering 4K streaming, please confirm your email address by clicking the verification button below:
                    </p>
                  </td>
                </tr>

                <!-- High-Impact Glowing Verification Button -->
                <tr>
                  <td align="center" style="padding: 12px 0 28px 0;">
                    <table border="0" cellpadding="0" cellspacing="0" class="cta-button" style="margin: auto;">
                      <tr>
                        <td align="center" style="border-radius: 14px; background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%); box-shadow: 0 8px 25px rgba(6, 182, 212, 0.45);">
                          <a href="${verificationUrl}" target="_blank" style="display: inline-block; padding: 16px 36px; font-size: 15px; font-weight: 800; color: #ffffff; text-decoration: none; text-transform: uppercase; letter-spacing: 1px; border-radius: 14px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
                            ✨ Verify My Email & Start Watching ✨
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Direct fallback link -->
                <tr>
                  <td style="background-color: #07080f; border: 1px dashed #1e293b; border-radius: 12px; padding: 14px 16px; margin-bottom: 24px;">
                    <p style="margin: 0 0 6px 0; font-size: 11px; color: #64748b; font-family: monospace; text-transform: uppercase; font-weight: 700;">
                      Button not working? Copy & paste this direct verification URL into your browser:
                    </p>
                    <p style="margin: 0; font-size: 12px; color: #06b6d4; word-break: break-all; font-family: monospace;">
                      <a href="${verificationUrl}" target="_blank" style="color: #06b6d4; text-decoration: underline;">${verificationUrl}</a>
                    </p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>

          <!-- VIP Perks Highlight Box -->
          <tr>
            <td class="fluid-padding" style="padding: 0 28px 24px 28px;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background: linear-gradient(135deg, rgba(56, 189, 248, 0.12) 0%, rgba(6, 182, 212, 0.1) 100%); border: 1px solid rgba(56, 189, 248, 0.35); border-radius: 14px; padding: 18px 20px;">
                <tr>
                  <td>
                    <table border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td width="36" valign="top" style="font-size: 24px; line-height: 1;">👑</td>
                        <td style="padding-left: 12px;">
                          <h4 style="margin: 0 0 4px 0; font-size: 14px; font-weight: 800; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.5px;">
                            VIP Welcome Gift Included
                          </h4>
                          <p style="margin: 0; font-size: 12.5px; color: #e2e8f0; line-height: 1.5;">
                            Your verification automatically rewards you with <strong>+2,500 VIP Points</strong>, multi-device cloud synchronization, and VIP ad-shielding status!
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Section Divider -->
          <tr>
            <td style="padding: 0 28px;">
              <hr style="border: 0; border-top: 1px solid #1e2238; margin: 0;">
            </td>
          </tr>

          <!-- Features of Movie Arena -->
          <tr>
            <td class="fluid-padding" style="padding: 28px 28px 16px 28px;">
              <h3 style="margin: 0 0 18px 0; font-size: 16px; font-weight: 800; color: #ffffff; text-transform: uppercase; letter-spacing: 1px; font-family: monospace;">
                🌟 What You Can Do on Movie Arena:
              </h3>

              <!-- Feature Grid -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                
                <!-- Feature 1 -->
                <tr>
                  <td style="padding-bottom: 14px;">
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #0e101c; border: 1px solid #1c2136; border-radius: 12px; padding: 14px 16px;">
                      <tr>
                        <td width="34" valign="top" style="font-size: 20px;">⚡</td>
                        <td style="padding-left: 10px;">
                          <strong style="color: #38bdf8; font-size: 14px; display: block; margin-bottom: 2px;">9 Failover Edge Streaming Servers</strong>
                          <span style="color: #94a3b8; font-size: 12.5px; line-height: 1.4;">Zero buffering streaming across VidLink PRO, VidSrc Fast, AutoEmbed, VidFast 4K, 2Embed VIP, MoviesAPI, and more. Instant 1-click server switching during playback.</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Feature 2 -->
                <tr>
                  <td style="padding-bottom: 14px;">
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #0e101c; border: 1px solid #1c2136; border-radius: 12px; padding: 14px 16px;">
                      <tr>
                        <td width="34" valign="top" style="font-size: 20px;">🇨🇳</td>
                        <td style="padding-left: 10px;">
                          <strong style="color: #a855f7; font-size: 14px; display: block; margin-bottom: 2px;">Asian Drama & Anime Vault</strong>
                          <span style="color: #94a3b8; font-size: 12.5px; line-height: 1.4;">Full collections of Chinese Wuxia/Xianxia historical sagas, Korean drama blockbusters, and top-tier Japanese Anime with synchronized subtitles.</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Feature 3 -->
                <tr>
                  <td style="padding-bottom: 14px;">
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #0e101c; border: 1px solid #1c2136; border-radius: 12px; padding: 14px 16px;">
                      <tr>
                        <td width="34" valign="top" style="font-size: 20px;">🎧</td>
                        <td style="padding-left: 10px;">
                          <strong style="color: #10b981; font-size: 14px; display: block; margin-bottom: 2px;">DJ Afro & African Cinema Masters</strong>
                          <span style="color: #94a3b8; font-size: 12.5px; line-height: 1.4;">High-energy Kenyan action commentaries from DJ Afro Amigos, DJ Smith, DJ Sky, and DJ Migo in synchronized audio.</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Feature 4 -->
                <tr>
                  <td style="padding-bottom: 14px;">
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #0e101c; border: 1px solid #1c2136; border-radius: 12px; padding: 14px 16px;">
                      <tr>
                        <td width="34" valign="top" style="font-size: 20px;">📥</td>
                        <td style="padding-left: 10px;">
                          <strong style="color: #38bdf8; font-size: 14px; display: block; margin-bottom: 2px;">Universal Video Downloader Engine</strong>
                          <span style="color: #94a3b8; font-size: 12.5px; line-height: 1.4;">Extract high-speed direct MP4 & MKV video links (Wootly, Luluvdo, AV1) to save movies directly to your phone or computer for offline travel.</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Feature 5 -->
                <tr>
                  <td style="padding-bottom: 14px;">
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #0e101c; border: 1px solid #1c2136; border-radius: 12px; padding: 14px 16px;">
                      <tr>
                        <td width="34" valign="top" style="font-size: 20px;">📡</td>
                        <td style="padding-left: 10px;">
                          <strong style="color: #06b6d4; font-size: 14px; display: block; margin-bottom: 2px;">Smart TV Sync & Watch Party Rooms</strong>
                          <span style="color: #94a3b8; font-size: 12.5px; line-height: 1.4;">Cast seamlessly to any Smart TV using quick 6-digit numeric pairing codes or watch simultaneously in synchronized video chat rooms with friends.</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

              </table>
            </td>
          </tr>

          <!-- App Navigation Guide Section -->
          <tr>
            <td class="fluid-padding" style="padding: 12px 28px 28px 28px;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #080a14; border: 1px solid #1e293b; border-radius: 14px; padding: 20px;">
                <tr>
                  <td>
                    <h3 style="margin: 0 0 14px 0; font-size: 15px; font-weight: 800; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.5px; font-family: monospace;">
                      🧭 Quick Guide: How to Navigate the App
                    </h3>

                    <table border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td width="24" valign="top" style="color: #06b6d4; font-weight: 900; font-size: 13px; font-family: monospace;">1.</td>
                        <td style="padding-bottom: 10px; font-size: 13px; color: #cbd5e1; line-height: 1.4;">
                          <strong>Search & Filter:</strong> Use the top search bar or quick genre chips (Hollywood, K-Drama, C-Drama, DJ Afro, Zombie, Anime) to find any title instantly.
                        </td>
                      </tr>
                      <tr>
                        <td width="24" valign="top" style="color: #06b6d4; font-weight: 900; font-size: 13px; font-family: monospace;">2.</td>
                        <td style="padding-bottom: 10px; font-size: 13px; color: #cbd5e1; line-height: 1.4;">
                          <strong>Watch with 1-Click:</strong> Click "Watch Now" on any poster. If a stream buffers, click the <em>"Switch Server"</em> pill to toggle through 11 edge nodes.
                        </td>
                      </tr>
                      <tr>
                        <td width="24" valign="top" style="color: #06b6d4; font-weight: 900; font-size: 13px; font-family: monospace;">3.</td>
                        <td style="padding-bottom: 10px; font-size: 13px; color: #cbd5e1; line-height: 1.4;">
                          <strong>Download for Offline:</strong> Hit <em>"Download Engine"</em> under any movie to generate direct MP4 links compatible with IDM and mobile download managers.
                        </td>
                      </tr>
                      <tr>
                        <td width="24" valign="top" style="color: #06b6d4; font-weight: 900; font-size: 13px; font-family: monospace;">4.</td>
                        <td style="padding-bottom: 10px; font-size: 13px; color: #cbd5e1; line-height: 1.4;">
                          <strong>Cast to TV:</strong> Open the <em>"TV Room / Sync Room"</em> tab to pair with your Smart TV via WiFi or 6-digit sync code with zero setup.
                        </td>
                      </tr>
                      <tr>
                        <td width="24" valign="top" style="color: #06b6d4; font-weight: 900; font-size: 13px; font-family: monospace;">5.</td>
                        <td style="font-size: 13px; color: #cbd5e1; line-height: 1.4;">
                          <strong>Get Instant AI Help:</strong> Tap the <em>Popcorn AI</em> chat assistant in the lower right for instant movie recommendations or subtitle translation!
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Direct Support & CEO Contact Footer -->
          <tr>
            <td class="fluid-padding" style="padding: 0 28px 28px 28px;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #0e1122; border-radius: 12px; padding: 16px; border: 1px solid #1f2742;">
                <tr>
                  <td align="center">
                    <p style="margin: 0 0 6px 0; font-size: 13px; color: #e2e8f0; font-weight: 700;">
                      💬 Need Help, Movie Requests or Support?
                    </p>
                    <p style="margin: 0; font-size: 12px; color: #94a3b8; line-height: 1.5;">
                      Reach out directly to our CEO & Lead Engineer, <strong>Ian Mwangangi</strong>:<br>
                      WhatsApp: <a href="https://wa.me/254713020146" style="color: #22c55e; font-weight: bold;">${supportPhone}</a> &nbsp;|&nbsp; 
                      Email: <a href="mailto:${supportEmail}" style="color: #38bdf8;">${supportEmail}</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Legal & Copyright Footer -->
          <tr>
            <td align="center" style="background-color: #07080e; padding: 24px; border-top: 1px solid #141727;">
              <p style="margin: 0 0 8px 0; font-size: 12px; color: #64748b; font-family: monospace;">
                © ${currentYear} MOVIE ARENA • Movie Arena Technologies. All Rights Reserved.
              </p>
              <p style="margin: 0; font-size: 11px; color: #475569;">
                This email was sent to <span style="color: #94a3b8;">${recipientEmail}</span> regarding your Movie Arena membership.
              </p>
            </td>
          </tr>

        </table>
        <!-- End Main Wrapper -->

      </td>
    </tr>
  </table>

</body>
</html>`;
}
