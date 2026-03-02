import sys
import os
import json
import time

# Add the package path to sys.path
sys.path.append(r"C:\Users\User\AppData\Roaming\uv\tools\notebooklm-mcp-server\Lib\site-packages")

from notebooklm_mcp.api_client import NotebookLMClient

# Credentials (UPDATED)
COOKIES = {
  "__Host-3PLSID": "o.mail.google.com|o.notebooklm.google.com|s.KR|s.youtube:g.a0006gjCwGdq3DoApZi9XX8ZOfyia1I26TEc2O0EOXv1zW9fxgbfJxeoAmXb35hk1zUw7mqlIAACgYKAd0SARUSFQHGX2MitQrFt2iNKuHvM-s648sW5hoVAUF8yKrIhm7cPzvlv2QdNA9u-RU50076",
    "__Secure-3PSIDCC": "AKEyXzVTutv9ja-dicwfpQqVGg9jU8QyT8_x9DEWkHZiMLDYrVES0t0vBkntaqIhsXhjIq28",
    "__Secure-1PSIDCC": "AKEyXzXvDQH0Iwd5BPRAIVBOvunGwUmnN_i4v7cr-3PKIcj2GeibjjTNT_1fGmqGURCHA1gkRA",
    "__Secure-OSID": "g.a0006gjCwLqliWitvjZHruccbHAOtRA4RgOxcaYghsIiJ79fQE5-b29AnFn0inO6OUAmTva-DgACgYKAb4SARUSFQHGX2MieUFreGZ_do8TGTNIXb_lkhoVAUF8yKr-GUCjXXbZcB3ASTEyzwRF0076",
    "SIDCC": "AKEyXzWqSHk9NpgF7dzOia_tTQXsLqMIBt8PU9ODpVo0LpWT45Skw0YvD_5udAnUR0ydNMWA",
    "NID": "528=EZbiFNkeZF29Qz32U2vXgD63qbKYtILLNuetXGNJ_yX9TtAdJwizWwCDDzyWzt9ODSj7lcmMHxjZ6A3e8MOmOBKrCJEJf6mRcmPoBXOl24jISHUosDI_6H4wALiahOnIzAQRxSMeGrg_7v3Ka1r6R5-nQkGI0WTjt--Uypv1E9dwdS67--Sct3lgkRuy_jH0Q71dOi5spz8Ep9w1woF_yuHcVjLlIS2ILLKwwxlG3MYlOy61H3EJM2Y-hLlAJquodQbOV_L2Xks9zgkXZlQZY9Hasvi8XMo4vygEms7IA-64ejcT3UrVEjSm3melss1OWCT3Fbf9ytRcmn4hkkuYkKxzFV2Gl7Rf0mbaCVyLpvKPFcfrahT_fae1ZKXKaTl4XK8-Jb81VeotvlIiWmbxN5gMURVLbC3Cq1ogGDNBBD5BUSIfHLnIOh6BfBCLpdtymJ2LbPvblJ4bXeSpY3UQHPn-KFTyn_mzgRBv74O85YqQ00NLNxQkDTDkUikHpzlDZisayDov2I-4m2-3Vt9I85LD1HefGxTgqxNrur7sfJBOzJxVsb6hwZjK18uhWpTAH6IExeTc8qUYi6S4fC5fLnkkMliWvpHauDoPWaJt1ytf4ND3PMG9ST2D6REcA22bVyObK5aeFKimRwG7YzKmWoKdP-KycFYDMHTbtHNlAwxhC_Y_8RqN4Nt7waBJnatoWeyeelZF9Pg0Wnm6DfP1MhzuNg",
    "SSID": "Ao7GRheiMnupg3_IJ",
    "__Secure-1PSIDTS": "sidts-CjEB7I_69PDqA-P9_NGoXV89bNbBnbsG3TATqlXqrkDNP4KqwEXtfdiwxq0AtYpXfNh9EAA",
    "_ga": "GA1.1.1239254770.1770675065",
    "LSID": "o.mail.google.com|o.notebooklm.google.com|s.KR|s.youtube:g.a0006gjCwGdq3DoApZi9XX8ZOfyia1I26TEc2O0EOXv1zW9fxgbfJFqLJA4Je04Bk8Ys2rfKpwACgYKAb8SARUSFQHGX2MixUYplBj4iKGPNXeix0SGDxoVAUF8yKraftUDuYd3E2elky5HSW0H0076",
    "_gcl_au": "1.1.680997416.1770675064",
    "__Secure-STRP": "AD6Dogudc97CuA5-vWsXVHuUleqIXqQySh90PTvdSYHNmYhV71KhAMr9NHTdw-gLsenMIERYxldn4vk7JxbUTdETCUzf1MMkXA",
    "ACCOUNT_CHOOSER": "AFx_qI7ykJ6C24RdTwK3xYOqBC8Ee1YUe0TIUK1kdA60TJAkHjwpRMLHEYCTTGW5fhA_zj-7bPO78dVRVdait-PU_aUe1InqfJZl9ClW-ErbWV0DeiauZbDs8WrwbdhJex_eF8QinFbr",
    "__Secure-3PSIDTS": "sidts-CjEB7I_69PDqA-P9_NGoXV89bNbBnbsG3TATqlXqrkDNP4KqwEXtfdiwxq0AtYpXfNh9EAA",
    "APISID": "xaiwWtElPdm8T_Zv/AMn7fsJbe861gK4w0",
    "SEARCH_SAMESITE": "CgQIjaAB",
    "OSID": "g.a0006gjCwLqliWitvjZHruccbHAOtRA4RgOxcaYghsIiJ79fQE5-Mbqftn6LJtcLn9UEADLmbQACgYKAX0SARUSFQHGX2MiUthfRdEx8MpyyiUAWeJ5kBoVAUF8yKpL0pYKa5_3QnyR9ZuISvOD0076",
    "AEC": "AaJma5usyAw5tJo157-MZ1-p0DCjE3YASzF3qOOupIkwYgeGljYKN7VtOvg",
    "__Host-1PLSID": "o.mail.google.com|o.notebooklm.google.com|s.KR|s.youtube:g.a0006gjCwGdq3DoApZi9XX8ZOfyia1I26TEc2O0EOXv1zW9fxgbfFo_ZEhJ3hx2HRLdheE3lZwACgYKAccSARUSFQHGX2MiVTFN47rL1Q-IbbmL4-i_KxoVAUF8yKrS4SuAOwySdcTr8aZpin--0076",
    "SAPISID": "w0iWHnFei35IzuLh/AyzcUe9IOuTm8Cc5m",
    "HSID": "Acyi1XACeXu6xo7ZK",
    "_ga_W0LDH41ZCB": "GS2.1.s1770677561$o2$g1$t1770678479$j25$l0$h0",
    "__Secure-3PSID": "g.a0006gjCwAdW1rqhl7xfalDfjn7_54-9fNxy0J0p2o4S3AfgsExBSm1pZH6uESK50ktzAAd2aAACgYKAZwSARUSFQHGX2MiHb7us-Www1hXxJjkybRcAhoVAUF8yKpXp1NtBCnPP6TikGwWVAum0076",
    "__Host-GAPS": "1:1DrnO7FBzPKWZ2Cnr_JBcpnjiAUh1ar0iB670YCixgsEfX337bS9IHFYzXet70Bryje9OwmN76nbQ6Tg0nE7xrfLo1XD-w:P6pX4sw47IanvTb2",
    "__Secure-BUCKET": "CJIG",
    "OTZ": "8472849_20_20__20_",
    "__Secure-1PSID": "g.a0006gjCwAdW1rqhl7xfalDfjn7_54-9fNxy0J0p2o4S3AfgsExB-jiGcq-MdTS262_-4BAOSAACgYKAbMSARUSFQHGX2MiOnfslGeRYmaBzTYWNDEd9hoVAUF8yKrcSKh8enfdXk5T1a3n5_JF0076",
    "__Secure-3PAPISID": "w0iWHnFei35IzuLh/AyzcUe9IOuTm8Cc5m",
    "__Secure-1PAPISID": "w0iWHnFei35IzuLh/AyzcUe9IOuTm8Cc5m",
    "SID": "g.a0006gjCwAdW1rqhl7xfalDfjn7_54-9fNxy0J0p2o4S3AfgsExBxm19GL3l9sc95OTVBYHn-gACgYKASkSARUSFQHGX2MisMgDlTbGlq1bG6SIS9H56RoVAUF8yKqpX2TR_0XXKVvQMwWRcNXK0076"
}
CSRF_TOKEN = "AE_H9gZZZF37NhI1AJbNS2FBbD4c:1770678477341"
SESSION_ID = "boq_labs-tailwind-frontend_20260208.03_p0"

def run_task():
    client = NotebookLMClient(COOKIES, csrf_token=CSRF_TOKEN, session_id=SESSION_ID)
    
    print("Finding '건강검진' notebook...")
    try:
        notebooks = client.list_notebooks()
    except Exception as e:
        print(f"Failed to list notebooks: {e}")
        return

    target_nb = next((nb for nb in notebooks if "건강검진" in nb.title), None)
    
    if not target_nb:
        print("Notebook '건강검진' not found.")
        print(f"Available notebooks: {[nb.title for nb in notebooks]}")
        return

    print(f"Found notebook: {target_nb.title} ({target_nb.id})")
    
    # 1. Analyze sources via query
    prompt = """'건강검진' 노트북에 있는 17개 소스를 분석하여, 한국 건강검진 결과를 기반으로 분석·가이드를 제공하는 웹/앱 서비스 기획서를 작성하려 합니다.
아래 3가지 방향으로 서비스 기획 방향을 설정하고, 각 방향에 대해 상세 내용을 도출해 주세요.

방향 1: 개인 맞춤형 사후 관리 및 영양 보충 솔루션 (초기 수익화 중심)
방향 2: 전문 의료진 연계 및 정밀 상담 매칭 플랫폼 (B2B/B2C 확장형)
방향 3: 데이터 기반 질병 예측 및 예방 중심 코칭 서비스 (장기 건강 관리형)

각 방향별로 다음 항목을 포함해 주세요:
- 서비스 핵심 가치 및 차별점
- 주요 기능 설계
- 데이터 활용 방안 (건강검진 데이터 분석 포인트)
- 초기 시장 진입 전략 및 BM
- 법적/보안 검토 사항 (한국 의료법, 개인정보보호법 등)
"""

    print("Querying NotebookLM for analysis...")
    print("(This might take a minute...)")
    try:
        analysis = client.query(target_nb.id, prompt)
        print("Analysis complete.")
    except Exception as e:
        print(f"Query failed: {e}")
        return

    # Simple split of the analysis into 3 directions
    # (In a real scenario, we might need better parsing)
    directions_text = analysis.split("방향")
    if len(directions_text) < 4:
        # If splitting failed, use the whole analysis
        contents = [analysis] * 3
        titles = ["서비스 기획 방향 1", "서비스 기획 방향 2", "서비스 기획 방향 3"]
    else:
        contents = ["방향" + d for d in directions_text[1:4]]
        titles = [
            "개인 맞춤형 사후 관리 솔루션 (BM 1)",
            "전문 의료진 연계 매칭 플랫폼 (BM 2)",
            "데이터 기반 질병 예측 코칭 (BM 3)"
        ]

    # 2. Create 3 new notebooks and add content
    for i in range(3):
        title = titles[i]
        content = contents[i]
        
        print(f"Creating notebook: {title}")
        try:
            new_nb = client.create_notebook(title=title)
            if new_nb:
                print(f"Adding content to {new_nb.id}...")
                client.add_text_source(new_nb.id, content, title="서비스 기획 상세안")
                print(f"Notebook {title} ready.")
            else:
                print(f"Failed to create notebook {title}")
        except Exception as e:
            print(f"Failed to create/add to notebook {title}: {e}")

    client.close()

if __name__ == "__main__":
    run_task()
