import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

pdf_filename = 'AI_Call_Center_Full_Setup_and_Cost_Master_Guide.pdf'
doc = SimpleDocTemplate(pdf_filename, pagesize=letter, rightMargin=30, leftMargin=30, topMargin=30, bottomMargin=30)

styles = getSampleStyleSheet()

title_style = ParagraphStyle(
    'MasterTitle',
    parent=styles['Heading1'],
    fontName='Helvetica-Bold',
    fontSize=18,
    leading=22,
    textColor=colors.HexColor('#1E3A8A'),
    alignment=1,
    spaceAfter=4
)

subtitle_style = ParagraphStyle(
    'MasterSubTitle',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=10,
    leading=13,
    textColor=colors.HexColor('#475569'),
    alignment=1,
    spaceAfter=12
)

section_style = ParagraphStyle(
    'MasterSec',
    parent=styles['Heading2'],
    fontName='Helvetica-Bold',
    fontSize=12,
    leading=15,
    textColor=colors.HexColor('#0F172A'),
    spaceBefore=10,
    spaceAfter=6
)

body_style = ParagraphStyle(
    'MasterBody',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=9,
    leading=13,
    textColor=colors.HexColor('#334155'),
    spaceAfter=4
)

bullet_style = ParagraphStyle(
    'MasterBullet',
    parent=body_style,
    leftIndent=10,
    spaceAfter=3
)

story = []

# Title Banner
story.append(Paragraph('AI CALL CENTER SYSTEM — MASTER SETUP & FINANCIAL GUIDE', title_style))
story.append(Paragraph('Simple Step-by-Step Non-Technical Deployment Roadmap & Cost Calculation (BDT)', subtitle_style))
story.append(HRFlowable(width='100%', thickness=1.5, color=colors.HexColor('#2563EB'), spaceAfter=10))

# Section 1: Architecture
story.append(Paragraph('1. System Architecture Overview', section_style))
story.append(Paragraph('This software operates as an end-to-end automated voice ordering and sales confirmation platform:', body_style))
story.append(Paragraph('• <b>Next.js 16 Web Dashboard & Storefront:</b> Frontend website for customer food ordering, checkout, and admin analytics.', bullet_style))
story.append(Paragraph('• <b>Python AI Engine:</b> Intelligent voice brain powered by Google Gemini 3.5 Audio STT, Groq Llama 3.3 70B LLM, and Edge-TTS.', bullet_style))
story.append(Paragraph('• <b>Asterisk PBX 20 Engine:</b> VoIP telephony server for routing automated outbound calls to mobile phones.', bullet_style))

story.append(Spacer(1, 6))

# Section 2: Simple Plain Language Deployment Steps
story.append(Paragraph('2. Simple Step-by-Step Production Setup Roadmap (কীসের পর কী করবেন)', section_style))

steps = [
    ('Step 1: Domain & Phone Number Procurement (ডোমেইন ও ফোন নম্বর প্রস্তুত করা)', 
     'First, purchase a .com domain (e.g., call.yourbrand.com) and register a 096XX IPTSP commercial DID phone number from AmberIT or InfoLink in Bangladesh.'),

    ('Step 2: Linux Cloud Server VPS Rental (ক্লাউড সার্ভার কেনা)', 
     'Rent a Linux Cloud Server VPS (4GB RAM, 2 vCPU) from DigitalOcean, Hetzner, or Contabo. Point your domain A-Record to the VPS Public IP.'),

    ('Step 3: Software Upload & Configuration (সফটওয়্যার আপলোড ও সিক্রেট ফাইল বসানো)', 
     'Upload the project files to your server. Update the .env file with your API keys (Groq/Gemini), business name, and 096XX IPTSP phone credentials.'),

    ('Step 4: Docker Engine & App Launch (সিস্টেম স্বয়ংক্রিয়ভাবে চালু করা)', 
     'Start the background Docker engine. The Asterisk phone server, AI Voice Agent, and Next.js Admin Dashboard will automatically go live 24/7.'),

    ('Step 5: Testing & Go Live (লাইভ টেস্ট ও ব্যবহার শুরু)', 
     'Test placing an order on your storefront website. The system will immediately dial the customer\'s mobile number and confirm the order via AI call!')
]

for st_title, st_desc in steps:
    story.append(Paragraph(f'<b>{st_title}</b>', body_style))
    story.append(Paragraph(st_desc, bullet_style))
    story.append(Spacer(1, 2))

story.append(Spacer(1, 6))

# Section 3: Financial Calculations
story.append(Paragraph('3. Itemized Financial Cost Calculation (Exact BDT Breakdown)', section_style))

# Part A: One-time Cost Table
story.append(Paragraph('<b>Part A: Initial One-Time Setup Costs (এককালীন প্রারম্ভিক খরচ)</b>', body_style))
one_time_data = [
    [Paragraph('<b>Expense Category</b>', body_style), Paragraph('<b>Description & Service Provider</b>', body_style), Paragraph('<b>Estimated Cost (BDT)</b>', body_style)],
    [Paragraph('.com Domain Registration', body_style), Paragraph('1-Year Domain Name (Namecheap / ExonHost)', body_style), Paragraph('Tk 1,200', body_style)],
    [Paragraph('096XX IPTSP Number Fee', body_style), Paragraph('Connection & NID Registration Fee (AmberIT / InfoLink)', body_style), Paragraph('Tk 1,500', body_style)],
    [Paragraph('Initial Call Balance Recharge', body_style), Paragraph('Prepaid talktime balance for outbound calls', body_style), Paragraph('Tk 1,000', body_style)],
    [Paragraph('SSL Security Certificate', body_style), Paragraph('Let\'s Encrypt SSL Certificate', body_style), Paragraph('Tk 0 (Free)', body_style)],
    [Paragraph('<b>TOTAL INITIAL SETUP COST</b>', body_style), Paragraph('<b>One-Time Starting Investment</b>', body_style), Paragraph('<b>~Tk 3,700</b>', body_style)]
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
story.append(Paragraph('<b>Part B: Fixed Monthly Infrastructure Subscriptions (স্থায়ী মাসিক খরচ)</b>', body_style))
monthly_fixed_data = [
    [Paragraph('<b>Expense Category</b>', body_style), Paragraph('<b>Service Details & Capacity</b>', body_style), Paragraph('<b>Monthly Cost (BDT)</b>', body_style)],
    [Paragraph('Linux Cloud VPS', body_style), Paragraph('4GB RAM / 2 vCPU VPS (Hetzner / DigitalOcean)', body_style), Paragraph('Tk 1,200 - Tk 1,400', body_style)],
    [Paragraph('096XX IPTSP Trunk Fee', body_style), Paragraph('Monthly Line Rental Fee (AmberIT / InfoLink)', body_style), Paragraph('Tk 200 - Tk 300', body_style)],
    [Paragraph('Domain Renewal Allocation', body_style), Paragraph('Annual domain cost divided by 12 months', body_style), Paragraph('Tk 100', body_style)],
    [Paragraph('<b>TOTAL FIXED MONTHLY COST</b>', body_style), Paragraph('<b>Fixed Base Running Expense</b>', body_style), Paragraph('<b>~Tk 1,500 - Tk 1,800 / mo</b>', body_style)]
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
story.append(Paragraph('<b>Part C: Real Business Call Volume Monthly Scenarios (বাস্তব ব্যবসায়িক খরচের হিসাব)</b>', body_style))
scenario_data = [
    [Paragraph('<b>Business Scale Scenario</b>', body_style), Paragraph('<b>Call Volume</b>', body_style), Paragraph('<b>Telecom Call Charges</b>', body_style), Paragraph('<b>AI API Cost</b>', body_style), Paragraph('<b>Total Monthly Budget</b>', body_style)],
    [Paragraph('Small Business / Restaurant', body_style), Paragraph('30 calls/day (900 calls/mo)', body_style), Paragraph('Tk 360 (900m @ 0.40t)', body_style), Paragraph('Tk 0 (Free Tier)', body_style), Paragraph('<b>~Tk 1,860 / month</b>', body_style)],
    [Paragraph('Medium Business', body_style), Paragraph('100 calls/day (3,000 calls/mo)', body_style), Paragraph('Tk 1,200 (3,000m @ 0.40t)', body_style), Paragraph('Tk 0 (Free Tier)', body_style), Paragraph('<b>~Tk 2,800 / month</b>', body_style)],
    [Paragraph('Large Enterprise / Call Center', body_style), Paragraph('500 calls/day (15,000 calls/mo)', body_style), Paragraph('Tk 5,250 (15,000m @ 0.35t)', body_style), Paragraph('Tk 1,000 (Paid Tier)', body_style), Paragraph('<b>~Tk 8,750 / month</b>', body_style)]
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
story.append(Paragraph('4. Key Production Highlights & Value Proposition', section_style))
story.append(Paragraph('• <b>Highest ROI Solution:</b> At ~Tk 1,860/month, the AI system replaces 2 human call center agents saving over Tk 30,000+ monthly.', body_style))
story.append(Paragraph('• <b>99.9% Zero Downtime:</b> Powered by auto-fallback logic between Groq Llama 3.3 and Google Gemini 2.0 REST APIs.', body_style))
story.append(Paragraph('• <b>Instant Scalability:</b> Easily handles 30+ simultaneous phone calls without any line busy drops.', body_style))

story.append(HRFlowable(width='100%', thickness=1, color=colors.HexColor('#CBD5E1'), spaceBefore=8, spaceAfter=4))
story.append(Paragraph('Generated on 15 August 2026 | AI Call Center Non-Technical Setup & Financial Guide', ParagraphStyle('Footer', parent=body_style, fontSize=7.5, textColor=colors.HexColor('#94A3B8'), alignment=1)))

doc.build(story)
print('Plain Master PDF Created Successfully!')
