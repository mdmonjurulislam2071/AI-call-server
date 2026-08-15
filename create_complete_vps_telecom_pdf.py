import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

# Register Kalpurush Bengali Font
pdfmetrics.registerFont(TTFont('Kalpurush', 'C:\\Windows\\Fonts\\kalpurush.ttf'))

# Filenames
pdf_bengali_path = 'AI_Call_Center_Full_Setup_and_Cost_Master_Guide_Bangla.pdf'
pdf_root_path = 'AI_Call_Center_Full_Setup_and_Cost_Master_Guide.pdf'

def build_pdf(filename):
    doc = SimpleDocTemplate(filename, pagesize=letter, rightMargin=25, leftMargin=25, topMargin=25, bottomMargin=25)
    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        'BanglaTitle',
        parent=styles['Heading1'],
        fontName='Kalpurush',
        fontSize=18,
        leading=22,
        textColor=colors.HexColor('#1E3A8A'),
        alignment=1,
        spaceAfter=4
    )

    subtitle_style = ParagraphStyle(
        'BanglaSubTitle',
        parent=styles['Normal'],
        fontName='Kalpurush',
        fontSize=10,
        leading=13,
        textColor=colors.HexColor('#475569'),
        alignment=1,
        spaceAfter=8
    )

    section_style = ParagraphStyle(
        'BanglaSec',
        parent=styles['Heading2'],
        fontName='Kalpurush',
        fontSize=11.5,
        leading=15,
        textColor=colors.HexColor('#0F172A'),
        spaceBefore=8,
        spaceAfter=4
    )

    body_style = ParagraphStyle(
        'BanglaBody',
        parent=styles['Normal'],
        fontName='Kalpurush',
        fontSize=8.5,
        leading=12.5,
        textColor=colors.HexColor('#334155'),
        spaceAfter=3
    )

    bullet_style = ParagraphStyle(
        'BanglaBullet',
        parent=body_style,
        leftIndent=8,
        spaceAfter=2
    )

    story = []

    # Title Banner
    story.append(Paragraph('এআই কল সেন্টার সিস্টেম — মাস্টার সেটআপ, VPS ও টেলিফনি গাইড', title_style))
    story.append(Paragraph('VPS ক্লাউড তুলনা, বাংলাদেশ IPTSP অপরেটর খরচ ও পূর্ণাঙ্গ আর্থিক হিসাব (BDT)', subtitle_style))
    story.append(HRFlowable(width='100%', thickness=1.5, color=colors.HexColor('#2563EB'), spaceAfter=6))

    # Section 1: Architecture Overview
    story.append(Paragraph('১. সিস্টেম ওভারভিউ ও কাজের কৌশল', section_style))
    story.append(Paragraph('এই সফটওয়্যারটি একটি সম্পূর্ণ অটোমেটেড ভয়েস কলিং ও সেলস কনফার্মেশন প্ল্যাটফর্ম হিসেবে কাজ করে:', body_style))
    story.append(Paragraph('• <b>Next.js ১৬ ওয়েব ড্যাশবোর্ড ও স্টোরফ্রন্ট:</b> কাস্টমারদের জন্য খাবার অর্ডার ওয়েবসাইট এবং অ্যাডমিন অ্যানালিটিক্স ড্যাশবোর্ড।', bullet_style))
    story.append(Paragraph('• <b>পাইথন এআই ভয়েস ইঞ্জিন:</b> Google Gemini 3.5 Audio STT, Groq Llama 3.3 70B LLM এবং Edge-TTS ভয়েস ইঞ্জিন দ্বারা পরিচালিত বুদ্ধিমান ব্রেইন।', bullet_style))
    story.append(Paragraph('• <b>অ্যাস্টারিস্ক ২০ টেলিফোনি কোর:</b> কাস্টমারদের আসল মোবাইল নম্বরে আউটবাউন্ড ফোন কল পাঠানোর জন্য VoIP ফোন সার্ভার।', bullet_style))

    story.append(Spacer(1, 4))

    # Section 2: Non-Technical Setup Steps
    story.append(Paragraph('২. সহজ ভাষায় ধাপে ধাপে সেটআপ গাইড (কিসের পর কী করবেন)', section_style))
    steps = [
        ('ধাপ ১: ডোমেইন ও IPTSP 096XX নম্বর কেনা', 'আপনার ব্যবসার নামে একটি .com ডোমেইন (যেমন: call.yourbrand.com) এবং AmberIT/InfoLink থেকে 096XX নম্বর নিবেন।'),
        ('ধাপ ২: লিনাক্স ক্লাউড VPS সার্ভার নেওয়া', 'Hetzner, Contabo বা DigitalOcean থেকে 4GB RAM VPS সার্ভার নিবেন এবং ডোমেইন পয়েন্ট করবেন।'),
        ('ধাপ ৩: প্রজেক্ট ফাইল ও সিক্রেট সেটআপ', 'সফটওয়্যারের ফাইল সার্ভারে রেখে .env ফাইলে আপনার এআই সিক্রেট কি ও 096XX ফোন নম্বর বসাবেন।'),
        ('ধাপ ৪: সিস্টেম স্বয়ংক্রিয়ভাবে চালু করা', 'ডকার অন করলেই ব্যাকগ্রাউন্ডে এআই ভয়েস এজেন্ট এবং ফোন ইঞ্জিন ২৪/৭ চালু হয়ে যাবে।'),
        ('ধাপ ৫: লাইভ ব্যবহার ও রিয়েল কল টেস্ট', 'ওয়েবসাইট থেকে অর্ডার করা মাত্রই এআই সরাসরি কাস্টমারের সিমে ফোন করে নাম ধরে অর্ডার কনফার্ম করবে!')
    ]
    for st_title, st_desc in steps:
        story.append(Paragraph(f'• <b>{st_title}:</b> {st_desc}', bullet_style))

    story.append(Spacer(1, 4))

    # Section 3: VPS Provider Comparison Table
    story.append(Paragraph('৩. বিভিন্ন VPS প্রোভাইডারের দাম ও সুবিধার তুলনা (VPS Comparison Table)', section_style))
    vps_data = [
        [Paragraph('<b>VPS প্রোভাইডার</b>', body_style), Paragraph('<b>স্পেসিফিকেশন (Spec)</b>', body_style), Paragraph('<b>মাসিক খরচ (USD / BDT)</b>', body_style), Paragraph('<b>মূল সুবিধা ও পারফরম্যান্স (Advantages)</b>', body_style)],
        [Paragraph('<b>Hetzner Cloud</b><br/>(জার্মানি / ইউএসএ)', body_style), Paragraph('2 vCPU, 4GB RAM,<br/>40GB NVMe SSD', body_style), Paragraph('$5.50 / মাস<br/>(~৳৬৫০ - ৳৭৫০)', body_style), Paragraph('সর্বনিম্ন খরচে সুপারফাস্ট NVMe ডিস্ক ও হাই নেটোয়ার্ক স্পিড। ১-১০টি কলের জন্য সেরা।', body_style)],
        [Paragraph('<b>Contabo VPS</b><br/>(জার্মানি / ইউএসএ)', body_style), Paragraph('4 vCPU, 8GB RAM,<br/>50GB NVMe SSD', body_style), Paragraph('$7.50 / মাস<br/>(~৳৮৫০ - ৳১,০০০)', body_style), Paragraph('কম টাকায় সবচেয়ে বেশি RAM ও CPU। একসাথে ৫০-১০০টি কলের বড় স্কেলের জন্য সেরা।', body_style)],
        [Paragraph('<b>DigitalOcean</b><br/>(সিঙ্গাপুর / ইউএসএ)', body_style), Paragraph('2 vCPU, 4GB RAM,<br/>80GB SSD', body_style), Paragraph('$12.00 / মাস<br/>(~৳১,৪৫০ - ৳১,৬৫০)', body_style), Paragraph('সবচেয়ে সহজ ইন্টারফেস, 1-Click Docker সেটআপ ও ৯৯.৯৯% আপটাইম নিশ্চয়তা।', body_style)],
        [Paragraph('<b>AWS EC2</b><br/>(Amazon Web Services)', body_style), Paragraph('t3.medium<br/>(2 vCPU, 4GB RAM)', body_style), Paragraph('$30.00 / মাস<br/>(~৳৩,৬০০ - ৳৪,২০০)', body_style), Paragraph('ওয়ার্ল্ড-ক্লাস সিকিউরিটি, গ্লোবাল এন্টারপ্রাইজ SLA ও অটো-স্কেলিং ইনফ্রাস্ট্রাকচার।', body_style)]
    ]
    t_vps = Table(vps_data, colWidths=[110, 110, 110, 230])
    t_vps.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#E2E8F0')),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('PADDING', (0,0), (-1,-1), 3),
        ('BACKGROUND', (0,1), (-1,1), colors.HexColor('#F0FDF4')),
        ('BACKGROUND', (0,2), (-1,2), colors.HexColor('#EFF6FF')),
    ]))
    story.append(t_vps)

    story.append(Spacer(1, 6))

    # Section 4: Bangladesh IPTSP Telecom Operators Comparison Table
    story.append(Paragraph('৪. বাংলাদেশের বিভিন্ন IPTSP অপারেটরের কল চার্জ ও রেজিস্ট্রেশন ফি (Telecom Operators Table)', section_style))
    telecom_data = [
        [Paragraph('<b>অপারেটর নাম</b>', body_style), Paragraph('<b>নম্বর সিরিজ</b>', body_style), Paragraph('<b>রেজিস্ট্রেশন ফি</b>', body_style), Paragraph('<b>মাসিক রেন্টাল</b>', body_style), Paragraph('<b>কল চার্জ (প্রতি মি:)</b>', body_style), Paragraph('<b>বিশেষ বৈশিষ্ট্য</b>', body_style)],
        [Paragraph('<b>AmberIT</b>', body_style), Paragraph('09611-XXXXXX', body_style), Paragraph('৳১,৫০০', body_style), Paragraph('৳২০০ / মাস', body_style), Paragraph('৳০.৩৫ - ৳০.৪০', body_style), Paragraph('সবচেয়ে স্ট্যাবল SIP ট্রাঙ্ক ও দ্রুত সাপোর্ট।', body_style)],
        [Paragraph('<b>InfoLink</b>', body_style), Paragraph('09638-XXXXXX', body_style), Paragraph('৳১,০০০', body_style), Paragraph('৳১৫০ / মাস', body_style), Paragraph('৳০.৩৫', body_style), Paragraph('কম খরচে চমৎকার কাস্টমার সার্ভিস।', body_style)],
        [Paragraph('<b>BTCL (Govt)</b>', body_style), Paragraph('09606-XXXXXX', body_style), Paragraph('৳২,০০০', body_style), Paragraph('৳১০০ / মাস', body_style), Paragraph('৳০.৩০ - ৳০.৩৫', body_style), Paragraph('সরকারি নির্ভরযোগ্য টেলিফোন নেটওয়ার্ক।', body_style)],
        [Paragraph('<b>BDCOM / Metronet</b>', body_style), Paragraph('09666-XXXXXX', body_style), Paragraph('৳২,০০০', body_style), Paragraph('৳২৫০ / মাস', body_style), Paragraph('৳০.৪০', body_style), Paragraph('হাই-এন্ড কর্পোরেট বিজনেসের জন্য উপযোগী।', body_style)]
    ]
    t_tel = Table(telecom_data, colWidths=[80, 85, 75, 75, 95, 150])
    t_tel.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#E2E8F0')),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('PADDING', (0,0), (-1,-1), 3),
        ('BACKGROUND', (0,1), (-1,1), colors.HexColor('#FEF3C7')),
    ]))
    story.append(t_tel)

    story.append(Spacer(1, 6))

    # Section 5: Overall Financial Calculations & Scenarios
    story.append(Paragraph('৫. ব্যবসার আয়তন অনুযায়ী সর্বমোট বাজেট ও হিসাব (Total Financial Summary)', section_style))
    scenario_data = [
        [Paragraph('<b>ব্যবসায়িক ক্যাটাগরি</b>', body_style), Paragraph('<b>কলের পরিমাণ</b>', body_style), Paragraph('<b>টেলিফোন মিনিট বিল</b>', body_style), Paragraph('<b>AI API খরচ</b>', body_style), Paragraph('<b>সর্বমোট মাসিক বাজেট</b>', body_style)],
        [Paragraph('ছোট ব্যবসা (Hetzner VPS)', body_style), Paragraph('৩০টি কল/দিন (৯০০ কল/মাস)', body_style), Paragraph('৳৩৬০ (৯০০মি @ ০.৪০ট)', body_style), Paragraph('৳০ (ফ্রি টায়ার)', body_style), Paragraph('<b>~৳১,৩৫০ টাকা / মাস</b>', body_style)],
        [Paragraph('মাঝারি ব্যবসা (Contabo VPS)', body_style), Paragraph('১০০টি কল/দিন (৩,০০০ কল/মাস)', body_style), Paragraph('৳১,২০০ (৩,০০০মি @ ০.৪০ট)', body_style), Paragraph('৳০ (ফ্রি টায়ার)', body_style), Paragraph('<b>~৳২,৪৫০ টাকা / মাস</b>', body_style)],
        [Paragraph('এন্টারপ্রাইজ (AWS EC2)', body_style), Paragraph('৫০০টি কল/দিন (১৫,০০০ কল/মাস)', body_style), Paragraph('৳৫,২৫০ (১৫,০০০মি @ ০.৩৫ট)', body_style), Paragraph('৳১,০০০ (পেইড টায়ার)', body_style), Paragraph('<b>~৳৯,৮৫০ টাকা / মাস</b>', body_style)]
    ]
    t_sc = Table(scenario_data, colWidths=[130, 115, 125, 95, 95])
    t_sc.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#E2E8F0')),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('PADDING', (0,0), (-1,-1), 3),
        ('BACKGROUND', (0,1), (-1,1), colors.HexColor('#F0FDF4')),
        ('BACKGROUND', (0,2), (-1,2), colors.HexColor('#EFF6FF')),
    ]))
    story.append(t_sc)

    story.append(HRFlowable(width='100%', thickness=1, color=colors.HexColor('#CBD5E1'), spaceBefore=8, spaceAfter=4))
    story.append(Paragraph('১৫ আগস্ট ২০২৬ তারিখে তৈরিকৃত | এআই কল সেন্টার মাস্টার বাংলা গাইড (VPS & Telecom Special)', ParagraphStyle('Footer', parent=body_style, fontSize=7.5, textColor=colors.HexColor('#94A3B8'), alignment=1)))

    doc.build(story)
    print(f'PDF {filename} Created Successfully!')

# Build both files
build_pdf(pdf_bengali_path)
build_pdf(pdf_root_path)
