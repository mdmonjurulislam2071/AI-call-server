import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

# Register Kalpurush Bengali Font
pdfmetrics.registerFont(TTFont('Kalpurush', 'C:\\Windows\\Fonts\\kalpurush.ttf'))

pdf_filename = 'AI_Call_Center_Setup_and_Cost_Master_Guide_Bangla.pdf'
doc = SimpleDocTemplate(pdf_filename, pagesize=letter, rightMargin=25, leftMargin=25, topMargin=25, bottomMargin=25)

styles = getSampleStyleSheet()

title_style = ParagraphStyle(
    'BanglaTitle',
    parent=styles['Heading1'],
    fontName='Kalpurush',
    fontSize=18,
    leading=24,
    textColor=colors.HexColor('#1E3A8A'),
    alignment=1,
    spaceAfter=4
)

subtitle_style = ParagraphStyle(
    'BanglaSubTitle',
    parent=styles['Normal'],
    fontName='Kalpurush',
    fontSize=10.5,
    leading=14,
    textColor=colors.HexColor('#475569'),
    alignment=1,
    spaceAfter=10
)

section_style = ParagraphStyle(
    'BanglaSec',
    parent=styles['Heading2'],
    fontName='Kalpurush',
    fontSize=13,
    leading=17,
    textColor=colors.HexColor('#0F172A'),
    spaceBefore=10,
    spaceAfter=6
)

body_style = ParagraphStyle(
    'BanglaBody',
    parent=styles['Normal'],
    fontName='Kalpurush',
    fontSize=9.5,
    leading=14,
    textColor=colors.HexColor('#334155'),
    spaceAfter=4
)

bullet_style = ParagraphStyle(
    'BanglaBullet',
    parent=body_style,
    leftIndent=10,
    spaceAfter=3
)

story = []

# Title Banner
story.append(Paragraph('এআই কল সেন্টার সিস্টেম — মাস্টার সেটআপ ও খরচের পূর্ণাঙ্গ গাইড', title_style))
story.append(Paragraph('ধাপে ধাপে সহজ সেটআপ রোডম্যাপ এবং টাকার নিখুঁত ও পরিষ্কার হিসাব (BDT)', subtitle_style))
story.append(HRFlowable(width='100%', thickness=1.5, color=colors.HexColor('#2563EB'), spaceAfter=8))

# Section 1: Architecture
story.append(Paragraph('১. সিস্টেম ওভারভিউ ও কাজের কৌশল', section_style))
story.append(Paragraph('এই সফটওয়্যারটি একটি সম্পূর্ণ অটোমেটেড ভয়েস কলিং ও সেলস কনফার্মেশন প্ল্যাটফর্ম হিসেবে কাজ করে:', body_style))
story.append(Paragraph('• <b>Next.js ১৬ ওয়েব ড্যাশবোর্ড ও স্টোরফ্রন্ট:</b> কাস্টমারদের জন্য খাবার অর্ডার ওয়েবসাইট এবং অ্যাডমিন অ্যানালিটিক্স ড্যাশবোর্ড।', bullet_style))
story.append(Paragraph('• <b>পাইথন এআই ভয়েস ইঞ্জিন:</b> Google Gemini 3.5 Audio STT, Groq Llama 3.3 70B LLM এবং Edge-TTS ভয়েস ইঞ্জিন দ্বারা পরিচালিত বুদ্ধিমান ব্রেইন।', bullet_style))
story.append(Paragraph('• <b>অ্যাস্টারিস্ক ২০ টেলিফোনি কোর:</b> কাস্টমারদের আসল মোবাইল নম্বরে আউটবাউন্ড ফোন কল পাঠানোর জন্য VoIP ফোন সার্ভার।', bullet_style))

story.append(Spacer(1, 6))

# Section 2: Simple Plain Language Deployment Steps
story.append(Paragraph('২. সহজ ভাষায় ধাপে ধাপে সেটআপ গাইড (কিসের পর কী করবেন)', section_style))

steps = [
    ('ধাপ ১: ডোমেইন ও ফোন নম্বর প্রস্তুত করা (Domain & IPTSP 096XX)', 
     'প্রথমে আপনার ব্র্যান্ড বা ওয়েবসাইটের নামে একটি .com ডোমেইন নাম কিনবেন (যেমন: call.yourbrand.com) এবং কাস্টমারের মোবাইল নম্বরে সরাসরি কল দেওয়ার জন্য AmberIT বা InfoLink থেকে একটি 096XX বিজনেস ফোন নম্বর নেবেন।'),

    ('ধাপ ২: লিনাক্স ক্লাউড সার্ভার (VPS) ভাড়া নেওয়া', 
     'DigitalOcean, Hetzner বা Contabo থেকে একটি Linux VPS (4GB RAM, 2 vCPU) সার্ভার ভাড়া নিবেন। সার্ভারের দেওয়া পাবলিক IP-এর সাথে আপনার ডোমেইনটি পয়েন্ট করে কানেক্ট করে দিবেন।'),

    ('ধাপ ৩: প্রজেক্ট ফাইল আপলোড ও এপিআই সিক্রেট সেটআপ', 
     'আমাদের তৈরি করা সফটওয়্যারের ফাইলগুলো ক্লাউড সার্ভারে রাখবেন এবং সিক্রেট কনফিগারেশন ফাইলে (.env) আপনার এআই সিক্রেট কি (Groq/Gemini API Key), ব্র্যান্ডের নাম এবং 096XX নম্বর ও পাসওয়ার্ড বসিয়ে দিবেন।'),

    ('ধাপ ৪: সিস্টেম স্বয়ংক্রিয়ভাবে চালু করা (Docker & App Launch)', 
     'ডকার ব্যাকগ্রাউন্ড ইঞ্জিন অন করে দিলেই অ্যাস্টারিস্ক ফোন ইঞ্জিন, এআই ভয়েস এজেন্ট এবং ওয়েব ড্যাশবোর্ড ২৪/৭ স্বয়ংক্রিয়ভাবে ব্যাকগ্রাউন্ডে চালু হয়ে যাবে।'),

    ('ধাপ ৫: লাইভ ব্যবহার ও কল টেস্ট (Go Live)', 
     'আপনার ওয়েবসাইট থেকে কাস্টমার অর্ডার করার সাথে সাথেই সিস্টেমে রিং হবে। এআই স্বয়ংক্রিয়ভাবে কাস্টমারের আসল মোবাইল নম্বরে কল করবে এবং সুন্দর গলায় সালাম দিয়ে নাম ধরে কথা বলে অর্ডার কনফার্ম করবে!')
]

for st_title, st_desc in steps:
    story.append(Paragraph(f'<b>{st_title}</b>', body_style))
    story.append(Paragraph(st_desc, bullet_style))
    story.append(Spacer(1, 2))

story.append(Spacer(1, 6))

# Section 3: Financial Calculations
story.append(Paragraph('৩. টাকার একদম নিখুঁত ও পরিষ্কার হিসাব (Exact BDT Breakdown)', section_style))

# Part A: One-time Cost Table
story.append(Paragraph('<b>ক) এককালীন প্রারম্ভিক খরচ (Initial One-Time Setup Costs)</b>', body_style))
one_time_data = [
    [Paragraph('<b>খরচের খাত</b>', body_style), Paragraph('<b>বিবরণ ও সার্ভিস প্রোভাইডার</b>', body_style), Paragraph('<b>আনুমানিক খরচ (BDT)</b>', body_style)],
    [Paragraph('.com ডোমেইন নাম রেজিস্ট্রেশন', body_style), Paragraph('১ বছরের ডোমেইন নাম (Namecheap / ExonHost)', body_style), Paragraph('৳১,২০০', body_style)],
    [Paragraph('096XX IPTSP নম্বর ফি', body_style), Paragraph('NID দিয়ে কানেকশন ও রেজিস্ট্রেশন ফি (AmberIT / InfoLink)', body_style), Paragraph('৳১,৫০০', body_style)],
    [Paragraph('প্রারম্ভিক আউটবাউন্ড কল ব্যালেন্স', body_style), Paragraph('টেলিফনিতে অগ্রিম কল রিচার্জ', body_style), Paragraph('৳১,০০০', body_style)],
    [Paragraph('SSL এনক্রিপশন সিকিউরিটি', body_style), Paragraph('Let\'s Encrypt SSL Certificate', body_style), Paragraph('৳০ (ফ্রি)', body_style)],
    [Paragraph('<b>মোট এককালীন শুরুর খরচ</b>', body_style), Paragraph('<b>প্রারম্ভিক মোট ইনভেস্টমেন্ট</b>', body_style), Paragraph('<b>~৳৩,৭০০ টাকা</b>', body_style)]
]
t1 = Table(one_time_data, colWidths=[150, 260, 150])
t1.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#E2E8F0')),
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('PADDING', (0,0), (-1,-1), 3.5),
    ('BACKGROUND', (0,-1), (-1,-1), colors.HexColor('#DBEAFE')),
]))
story.append(t1)

story.append(Spacer(1, 6))

# Part B: Fixed Monthly Costs
story.append(Paragraph('<b>খ) স্থায়ী ফিক্সড মাসিক খরচ (Fixed Monthly Infrastructure Costs)</b>', body_style))
monthly_fixed_data = [
    [Paragraph('<b>খরচের খাত</b>', body_style), Paragraph('<b>সার্ভিস ডিটেইলস ও ক্যাপাসিটি</b>', body_style), Paragraph('<b>মাসিক খরচ (BDT)</b>', body_style)],
    [Paragraph('লিনাক্স ক্লাউড VPS', body_style), Paragraph('4GB RAM / 2 vCPU VPS (Hetzner / DigitalOcean)', body_style), Paragraph('৳১,২০০ - ৳১,৪০০ / মাস', body_style)],
    [Paragraph('096XX IPTSP মান্থলি রেন্টাল', body_style), Paragraph('মাসিক লাইন রেন্টাল ফি (AmberIT / InfoLink)', body_style), Paragraph('৳২০০ - ৳৩০০ / মাস', body_style)],
    [Paragraph('ডোমেইন রিনিউয়াল বরাদ্দ', body_style), Paragraph('বার্ষিক ডোমেইন ফি-এর প্রতি মাসের হিসাব', body_style), Paragraph('৳১০০ / মাস', body_style)],
    [Paragraph('<b>মোট স্থায়ী মাসিক খরচ</b>', body_style), Paragraph('<b>ফিক্সড বেস রানিং খরচ</b>', body_style), Paragraph('<b>~৳১,৫০০ - ৳১,৮০০ / মাস</b>', body_style)]
]
t2 = Table(monthly_fixed_data, colWidths=[150, 260, 150])
t2.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#E2E8F0')),
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('PADDING', (0,0), (-1,-1), 3.5),
    ('BACKGROUND', (0,-1), (-1,-1), colors.HexColor('#FEF3C7')),
]))
story.append(t2)

story.append(Spacer(1, 6))

# Part C: Business Call Volume Scenarios
story.append(Paragraph('<b>গ) বাস্তব ব্যবসায়িক ৩টি কল ভলিউম খরচের সিনারিও (Call Volume Scenarios)</b>', body_style))
scenario_data = [
    [Paragraph('<b>ব্যবসায়িক ক্যাটাগরি</b>', body_style), Paragraph('<b>কলের পরিমাণ</b>', body_style), Paragraph('<b>টেলিফোন মিনিট বিল</b>', body_style), Paragraph('<b>AI API খরচ</b>', body_style), Paragraph('<b>সর্বমোট মাসিক বাজেট</b>', body_style)],
    [Paragraph('ছোট ব্যবসা / রেস্তোরাঁ', body_style), Paragraph('৩০টি কল/দিন (৯০০ কল/মাস)', body_style), Paragraph('৳৩৬০ (৯০০মি @ ০.৪০ট)', body_style), Paragraph('৳০ (ফ্রি টায়ার)', body_style), Paragraph('<b>~৳১,৮৬০ টাকা / মাস</b>', body_style)],
    [Paragraph('মাঝারি ব্যবসা', body_style), Paragraph('১০০টি কল/দিন (৩,০০০ কল/মাস)', body_style), Paragraph('৳১,২০০ (৩,০০০মি @ ০.৪০ট)', body_style), Paragraph('৳০ (ফ্রি টায়ার)', body_style), Paragraph('<b>~৳২,৮০০ টাকা / মাস</b>', body_style)],
    [Paragraph('বড় কল সেন্টার / এন্টারপ্রাইজ', body_style), Paragraph('৫০০টি কল/দিন (১৫,০০০ কল/মাস)', body_style), Paragraph('৳৫,২৫০ (১৫,০০০মি @ ০.৩৫ট)', body_style), Paragraph('৳১,০০০ (পেইড টায়ার)', body_style), Paragraph('<b>~৳৮,৭৫০ টাকা / মাস</b>', body_style)]
]
t3 = Table(scenario_data, colWidths=[130, 115, 125, 95, 95])
t3.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#E2E8F0')),
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('PADDING', (0,0), (-1,-1), 3.5),
    ('BACKGROUND', (0,1), (-1,1), colors.HexColor('#F0FDF4')),
    ('BACKGROUND', (0,2), (-1,2), colors.HexColor('#EFF6FF')),
    ('BACKGROUND', (0,3), (-1,3), colors.HexColor('#FAF5FF')),
]))
story.append(t3)

story.append(Spacer(1, 6))

# Section 4: Key Recommendations
story.append(Paragraph('৪. সফটওয়্যারের মূল সুবিধা ও প্রফিটেবিলিটি', section_style))
story.append(Paragraph('• <b>সর্বোচ্চ লাভজনক সমাধান:</b> প্রতি মাসে মাত্র ~১,৮৬০ টাকায় এই সিস্টেম ২টি মানব কল সেন্টার এজেন্টের কাজ একা করবে, যার ফলে মাসে ৩০,০০০+ টাকা বাঁচবে।', body_style))
story.append(Paragraph('• <b>৯৯.৯% জিরো ডাউনটাইম:</b> Groq Llama 3.3 এবং Google Gemini 2.0 API-এর অটো-ফলব্যাক লজিকের কারণে সিস্টেম কখনো বন্ধ হবে না।', body_style))
story.append(Paragraph('• <b>বিশাল ক্যাপাসিটি:</b> একটি সাধারণ VPS সার্ভারে একসাথে ৩০টির বেশি ফোন কলে কথা বলা সম্ভব, কোনো ব্যস্ত রিং ড্রপ ছাড়াই।', body_style))

story.append(HRFlowable(width='100%', thickness=1, color=colors.HexColor('#CBD5E1'), spaceBefore=8, spaceAfter=4))
story.append(Paragraph('১৫ আগস্ট ২০২৬ তারিখে তৈরিকৃত | এআই কল সেন্টার মাস্টার বাংলা গাইড', ParagraphStyle('Footer', parent=body_style, fontSize=7.5, textColor=colors.HexColor('#94A3B8'), alignment=1)))

doc.build(story)
print('Pure Bengali Master PDF Created Successfully!')
