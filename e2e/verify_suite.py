import os, sys, time, subprocess, json
from playwright.sync_api import sync_playwright

WEB_DIR = r"D:\Projects\Ethereaa-EA\web"
SHOT_DIR = r"D:\Projects\Ethereaa-EA\replica\clone-screens"
os.makedirs(SHOT_DIR, exist_ok=True)

# Start Vite preview server against built dist/
proc = subprocess.Popen(
    ["cmd", "/c", "npx", "vite", "preview", "--port", "4173", "--host", "127.0.0.1", "--strictPort"],
    cwd=WEB_DIR,
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
)

URL = "http://127.0.0.1:4173/"
results = []

def record(cid, ok, detail=""):
    results.append({"id": cid, "passed": bool(ok), "detail": detail})
    status = "PASS" if ok else "FAIL"
    print(f"[{status}] {cid}: {detail}")

try:
    time.sleep(2.2)
    with sync_playwright() as p:
        try:
            browser = p.chromium.launch(channel="chrome", headless=True)
        except Exception:
            browser = p.chromium.launch(channel="msedge", headless=True)

        # ---- DESKTOP 1440x900 ----
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        console_errors = []
        page_errors = []
        bad_local = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: page_errors.append(str(e)))
        page.on("response", lambda r: bad_local.append(f"{r.status} {r.url}") if ("127.0.0.1" in r.url and r.status >= 400) else None)

        page.goto(URL, wait_until="networkidle", timeout=20000)
        page.wait_for_timeout(600)

        # Screenshot S01 Hero Desktop
        page.screenshot(path=os.path.join(SHOT_DIR, "S01_hero_desktop.png"))

        # Check horizontal overflow desktop
        ov_desk = page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth")
        record("DESK-OV", ov_desk, f"Desktop scrollWidth <= clientWidth: {ov_desk}")

        # F01-H1: Engine Explorer Tabs (COMBO2 -> EHSS -> EFM -> EGB)
        page.locator("#engines").scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        page.get_by_role("tab", name="EHSS v6.21").click()
        ehss_txt = page.locator("#engine-panel-host").inner_text()
        page.get_by_role("tab", name="EFM v1.10").click()
        efm_txt = page.locator("#engine-panel-host").inner_text()
        page.get_by_role("tab", name="EGB H1+H4").click()
        egb_txt = page.locator("#engine-panel-host").inner_text()
        # Keyboard ArrowRight back to COMBO 2
        page.get_by_role("tab", name="EGB H1+H4").press("ArrowRight")
        combo_selected = page.get_by_role("tab", name="COMBO 2").get_attribute("aria-selected")
        ok_f01 = ("+$674.70" in ehss_txt) and ("+$126.86" in efm_txt) and ("+$1,248.60" in egb_txt) and (combo_selected == "true")
        record("F01-H1", ok_f01, f"EHSS/EFM/EGB metrics verified & ArrowRight wrapped to COMBO2={combo_selected}")
        page.screenshot(path=os.path.join(SHOT_DIR, "S03_engines.png"))

        # F01-H2: Specs Modal open & Escape close
        page.locator("#btn-open-specs").click()
        dlg_open = page.evaluate("document.getElementById('specs-dialog').open")
        page.keyboard.press("Escape")
        dlg_closed = not page.evaluate("document.getElementById('specs-dialog').open")
        record("F01-H2", dlg_open and dlg_closed, f"Specs dialog open={dlg_open}, esc_closed={dlg_closed}")

        # F01-E1 & F01-E2: Audit Lab EGB $200 guardrail & Blind OOS switch
        page.locator("#bukti").scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        page.screenshot(path=os.path.join(SHOT_DIR, "S05_audit_lab.png"))
        page.locator(".js-audit-engine[data-engine='EGB']").click()
        guard_cls = page.locator("#audit-guardrail").get_attribute("class") or ""
        guard_txt = page.locator("#audit-guardrail").inner_text()
        record("F01-E1", ("danger" in guard_cls) and ("-$73.98" in guard_txt), f"EGB $200 danger guardrail shown")
        page.locator(".js-audit-regime[data-regime='blind2yr']").click()
        readout_blind = page.locator("#audit-readout").inner_text()
        record("F01-E2", "-$123.98" in readout_blind, f"EGB Blind 2022-2024 readout: {readout_blind}")
        # Reset back to COMBO2 super2yr for clean state
        page.locator(".js-audit-engine[data-engine='COMBO2']").click()
        page.locator(".js-audit-regime[data-regime='super2yr']").click()

        # F02-H1 & F02-E1: Pricing click -> IDR Calculator sync -> Manual override
        page.locator("#harga").scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(SHOT_DIR, "S04_pricing.png"))
        page.locator(".js-select-tier[data-tier-id='annual']").click()
        page.wait_for_timeout(250)
        idr_val = page.locator("#calc-idr-amount").input_value()
        page.locator("#calc-idr-rate").fill("16000")
        page.locator("#calc-myr-rate").fill("4.5")
        idr_out = page.locator("#calc-total-idr").inner_text()
        usdt_out = page.locator("#calc-total-usdt").inner_text()
        myr_out = page.locator("#calc-total-myr").inner_text()
        record("F02-H1", idr_val == "1999000", f"Selecting 1-Year tier synced IDR={idr_val}")
        record("F02-E1", ("1.999.000" in idr_out) and ("124.94 USDT" in usdt_out) and ("562.22" in myr_out), f"Manual FX calc: {idr_out} / {usdt_out} / {myr_out}")
        page.locator("#kalkulator").scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(SHOT_DIR, "S06_calculator.png"))

        # F03-Q1: Real QRIS image loaded + merchant + NMID
        page.locator("#pembayaran").scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        qris_w = page.evaluate("document.querySelector('.qris-img')?.naturalWidth || 0")
        qris_txt = page.locator("#panel-qris").inner_text()
        record("F03-Q1", qris_w > 200 and ("Ethereaa Digital Service" in qris_txt) and ("ID1026639950157" in qris_txt), f"QRIS image naturalWidth={qris_w}, NMID verified")
        page.screenshot(path=os.path.join(SHOT_DIR, "S07_payment_qris.png"))

        # F03-H1: Payment USDT tab, real BEP20 wallet, MT5 ID input, auto-command, copy feedback
        page.get_by_role("tab", name="USDT (BEP20)").click()
        wallet_txt = page.locator("#usdt-wallet-addr").inner_text()
        page.locator("#panel-usdt .js-mt5-input").fill("128998648")
        cmd_txt = page.locator("#panel-usdt .js-confirm-cmd").inner_text()
        tg_href = page.locator("#panel-usdt .js-tg-order-link").get_attribute("href") or ""
        page.locator("#btn-copy-wallet").click()
        wallet_btn_txt = page.locator("#btn-copy-wallet").inner_text()
        ok_f03 = (
            ("0x3c4e7acd305ade7d12aa998fee2707c952812399" in wallet_txt)
            and ("ANNUAL_1Y" in cmd_txt)
            and ("124.94 USDT BEP20" in cmd_txt)
            and ("128998648" in cmd_txt)
            and ("t.me/EthereaaVision" in tg_href)
            and ("✓" in wallet_btn_txt)
        )
        record("F03-H1", ok_f03, f"Wallet & TG verified, cmd='{cmd_txt}', copy='{wallet_btn_txt}'")
        page.screenshot(path=os.path.join(SHOT_DIR, "S08_payment_usdt.png"))

        # F05-H1: FAQ accordion + Legal <dialog>
        page.locator("#faq").scroll_into_view_if_needed()
        page.locator("#faq-btn-0").click()
        faq0_exp = page.locator("#faq-btn-0").get_attribute("aria-expanded")
        page.locator("#faq-btn-2").click()
        faq2_vis = page.locator("#faq-body-2").is_visible()
        page.screenshot(path=os.path.join(SHOT_DIR, "S09_faq_contact.png"))
        page.locator("#open-risk-modal").click()
        legal_open = page.evaluate("document.getElementById('legal-dialog').open")
        page.keyboard.press("Escape")
        legal_closed = not page.evaluate("document.getElementById('legal-dialog').open")
        record("F05-H1", faq0_exp == "true" and faq2_vis and legal_open and legal_closed, f"FAQ & legal dialog pass")

        # F04-H1: Bilingual Desktop ID -> EN
        page.evaluate("window.scrollTo(0, 0)")
        page.locator(".lang-btn[data-lang='en']").click()
        page.wait_for_timeout(200)
        html_lang = page.evaluate("document.documentElement.lang")
        h1_en = page.locator("h1").first.inner_text()
        fx_en = page.locator("#fx-status-text").inner_text()
        ok_en = (html_lang == "en") and ("Three Audited Gold" in h1_en) and ("MANUAL" in fx_en or "LIVE" in fx_en or "OFFLINE" in fx_en)
        record("F04-H1", ok_en, f"EN switch lang={html_lang}, h1='{h1_en}', fx='{fx_en}'")

        # ---- MOBILE 390x844 ----
        mctx = browser.new_context(viewport={"width": 390, "height": 844})
        mpage = mctx.new_page()
        mpage.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        mpage.on("pageerror", lambda e: page_errors.append(str(e)))
        mpage.goto(URL, wait_until="networkidle", timeout=20000)
        mpage.wait_for_timeout(500)

        ov_mob = mpage.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth")
        lang_en_vis = mpage.locator(".lang-btn[data-lang='en']").is_visible()
        mpage.locator(".lang-btn[data-lang='en']").click()
        mpage.wait_for_timeout(200)
        mob_lang = mpage.evaluate("document.documentElement.lang")
        mpage.locator("#mobile-menu-toggle").click()
        drawer_vis = mpage.locator("#mobile-drawer").is_visible()
        mpage.locator("#mobile-menu-toggle").click()
        mpage.screenshot(path=os.path.join(SHOT_DIR, "S10_mobile_390.png"))
        record("F04-E1", ov_mob and lang_en_vis and mob_lang == "en" and drawer_vis, f"Mobile 390px no_overflow={ov_mob}, lang_vis={lang_en_vis}, switched={mob_lang}, drawer={drawer_vis}")

        # SYS-01: Zero runtime errors
        record("SYS-01", len(console_errors) == 0 and len(page_errors) == 0 and len(bad_local) == 0,
               f"console_err={len(console_errors)}, page_err={len(page_errors)}, local_4xx_5xx={len(bad_local)}")
        if console_errors or page_errors or bad_local:
            print("ERRORS:", console_errors, page_errors, bad_local)

        browser.close()
finally:
    proc.terminate()
    try:
        proc.wait(timeout=3)
    except Exception:
        proc.kill()

passed = sum(1 for r in results if r["passed"])
print(f"\nSUMMARY: {passed}/{len(results)} E2E checks passed")
with open(r"C:\Users\Ethereaa\.gemini\antigravity\brain\88e00414-755e-497e-ac04-1d07be778ae7\scratch\e2e_results.json", "w", encoding="utf-8") as f:
    json.dump(results, f, indent=2)
sys.exit(0 if passed == len(results) else 1)
