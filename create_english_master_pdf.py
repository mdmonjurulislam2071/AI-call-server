import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

pdf_english_path = 'AI_Call_Center_Full_Setup_and_Cost_Master_Guide_English.pdf'
pdf_root_path = 'AI_Call_Center_Full_Setup_and_Cost_Master_Guide.pdf'

def build_pdf(filename):
    doc = SimpleDocTemplate(filename, pagesize=letter, rightMargin=25, leftMargin=25, topMargin=25, bottomMargin=25)
    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        'EngTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=colors.HexColor('#1E3A8A'),
        alignment=1,
        spaceAfter=4
    )

    subtitle_style = ParagraphStyle(
        'EngSubTitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=13,
        textColor=colors.HexColor('#475569'),
        alignment=1,
        spaceAfter=8
    )

    section_style = ParagraphStyle(
        'EngSec',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=11.5,
        leading=15,
        textColor=colors.HexColor('#0F172A'),
        spaceBefore=8,
        spaceAfter=4
    )

    body_style = ParagraphStyle(
        'EngBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12.5,
        textColor=colors.HexColor('#334155'),
        spaceAfter=3
    )

    bullet_style = ParagraphStyle(
        'EngBullet',
        parent=body_style,
        leftIndent=8,
        spaceAfter=2
    )

    story = []

    # Title Banner
    story.append(Paragraph('AI CALL CENTER SYSTEM — MASTER PRODUCTION GUIDE', title_style))
    story.append(Paragraph('VPS Provider Comparison, Telecom Operator Costs & Financial Calculations (BDT & USD)', subtitle_style))
    story.append(HRFlowable(width='100%', thickness=1.5, color=colors.HexColor('#2563EB'), spaceAfter=6))

    # Section 1: Architecture Overview
    story.append(Paragraph('1. System Architecture Overview', section_style))
    story.append(Paragraph('The software operates as an end-to-end automated voice ordering and sales confirmation platform:', body_style))
    story.append(Paragraph('• <b>Next.js 16 Web Dashboard & Storefront:</b> Frontend website for customer food ordering, checkout, and admin analytics.', bullet_style))
    story.append(Paragraph('• <b>Python AI Voice Engine:</b> Intelligent voice brain powered by Google Gemini 3.5 Audio STT, Groq Llama 3.3 70B LLM, and Edge-TTS.', bullet_style))
    story.append(Paragraph('• <b>Asterisk PBX 20 Engine:</b> VoIP telephony server for routing automated outbound calls to mobile phones.', bullet_style))

    story.append(Spacer(1, 4))

    # Section 2: Step-by-Step Roadmap
    story.append(Paragraph('2. Simple Step-by-Step Production Setup Roadmap', section_style))
    steps = [
        ('Step 1: Domain & Phone Number Procurement', 'Purchase a .com domain (e.g. call.yourbrand.com) and register a 096XX DID phone number from AmberIT or InfoLink in Bangladesh.'),
        ('Step 2: Linux Cloud Server VPS Procurement', 'Rent a Linux Cloud Server VPS (4GB RAM, 2 vCPU) from Hetzner, Contabo, or DigitalOcean. Point your domain A-Record to the VPS IP.'),
        ('Step 3: Software Upload & Environment Setup', 'Upload project files to your server. Update the .env file with your API keys (Groq/Gemini), business name, and 096XX phone credentials.'),
        ('Step 4: Launch Background Docker Engine', 'Start the Docker engine. The Asterisk phone server, AI Voice Agent, and Next.js Admin Dashboard will automatically go live 24/7.'),
        ('Step 5: Live Testing & Customer Calls', 'Test placing an order on your storefront website. The system will immediately dial the customer\'s mobile number and confirm the order via AI call!')
    ]
    for st_title, st_desc in steps:
        story.append(Paragraph(f'• <b>{st_title}:</b> {st_desc}', bullet_style))

    story.append(Spacer(1, 4))

    # Section 3: VPS Provider Comparison Table
    story.append(Paragraph('3. VPS Cloud Provider Comparison Table (Hetzner vs Contabo vs DigitalOcean vs AWS)', section_style))
    vps_data = [
        [Paragraph('<b>VPS Provider</b>', body_style), Paragraph('<b>Hardware Specs</b>', body_style), Paragraph('<b>Monthly Cost (USD / BDT)</b>', body_style), Paragraph('<b>Key Advantages & Recommended Usage</b>', body_style)],
        [Paragraph('<b>Hetzner Cloud</b><br/>(Germany / USA)', body_style), Paragraph('2 vCPU, 4GB RAM,<br/>40GB NVMe SSD', body_style), Paragraph('$5.50 / month<br/>(~Tk 650 - 750)', body_style), Paragraph('<b>Cheapest & Fastest NVMe Disks!</b> Highest network speed for low cost. Ideal for 1-10 concurrent calls.', body_style)],
        [Paragraph('<b>Contabo VPS</b><br/>(Germany / USA)', body_style), Paragraph('4 vCPU, 8GB RAM,<br/>50GB NVMe SSD', body_style), Paragraph('$7.50 / month<br/>(~Tk 850 - 1,000)', body_style), Paragraph('<b>Best Performance Value!</b> Highest RAM & CPU core count per dollar. Excellent for 50-100 concurrent calls.', body_style)],
        [Paragraph('<b>DigitalOcean</b><br/>(Singapore / USA)', body_style), Paragraph('2 vCPU, 4GB RAM,<br/>80GB SSD', body_style), Paragraph('$12.00 / month<br/>(~Tk 1,450 - 1,650)', body_style), Paragraph('<b>Easiest UI & Management!</b> 1-Click Docker deployment, instant snapshots, and 99.99% uptime SLA.', body_style)],
        [Paragraph('<b>AWS EC2</b><br/>(Amazon Web Services)', body_style), Paragraph('t3.medium<br/>(2 vCPU, 4GB RAM)', body_style), Paragraph('$30.00 / month<br/>(~Tk 3,600 - 4,200)', body_style), Paragraph('<b>Enterprise Security & Scaling!</b> Industry-standard reliability, global infrastructure, and automatic auto-scaling.', body_style)]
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
    story.append(Paragraph('4. Bangladesh IPTSP Telecom Operators Comparison Table', section_style))
    telecom_data = [
        [Paragraph('<b>Operator Name</b>', body_style), Paragraph('<b>Number Series</b>', body_style), Paragraph('<b>Connection Fee</b>', body_style), Paragraph('<b>Line Rental</b>', body_style), Paragraph('<b>Call Charge (per min)</b>', body_style), Paragraph('<b>Key Features</b>', body_style)],
        [Paragraph('<b>AmberIT</b>', body_style), Paragraph('09611-XXXXXX', body_style), Paragraph('Tk 1,500', body_style), Paragraph('Tk 200 / mo', body_style), Paragraph('Tk 0.35 - Tk 0.40', body_style), Paragraph('Most stable SIP trunk, fast API integration & 24/7 support.', body_style)],
        [Paragraph('<b>InfoLink</b>', body_style), Paragraph('09638-XXXXXX', body_style), Paragraph('Tk 1,000', body_style), Paragraph('Tk 150 / mo', body_style), Paragraph('Tk 0.35', body_style), Paragraph('Lowest initial setup cost & developer-friendly support.', body_style)],
        [Paragraph('<b>BTCL (Govt)</b>', body_style), Paragraph('09606-XXXXXX', body_style), Paragraph('Tk 2,000', body_style), Paragraph('Tk 100 / mo', body_style), Paragraph('Tk 0.30 - Tk 0.35', body_style), Paragraph('Government telecom operator with low line rental.', body_style)],
        [Paragraph('<b>BDCOM / Metronet</b>', body_style), Paragraph('09666-XXXXXX', body_style), Paragraph('Tk 2,000', body_style), Paragraph('Tk 250 / mo', body_style), Paragraph('Tk 0.40', body_style), Paragraph('High-end corporate trunk suitable for large businesses.', body_style)]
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
    story.append(Paragraph('5. Itemized Financial Calculations & Monthly Volume Scenarios', section_style))
    scenario_data = [
        [Paragraph('<b>Business Scale Scenario</b>', body_style), Paragraph('<b>Call Volume</b>', body_style), Paragraph('<b>Telecom Call Charges</b>', body_style), Paragraph('<b>AI API Cost</b>', body_style), Paragraph('<b>Total Monthly Budget</b>', body_style)],
        [Paragraph('Small Business (Hetzner VPS)', body_style), Paragraph('30 calls/day (900 calls/mo)', body_style), Paragraph('Tk 360 (900m @ 0.40t)', body_style), Paragraph('Tk 0 (Free Tier)', body_style), Paragraph('<b>~Tk 1,350 / month</b>', body_style)],
        [Paragraph('Medium Business (Contabo VPS)', body_style), Paragraph('100 calls/day (3,000 calls/mo)', body_style), Paragraph('Tk 1,200 (3,000m @ 0.40t)', body_style), Paragraph('Tk 0 (Free Tier)', body_style), Paragraph('<b>~Tk 2,450 / month</b>', body_style)],
        [Paragraph('Enterprise (AWS EC2)', body_style), Paragraph('500 calls/day (15,000 calls/mo)', body_style), Paragraph('Tk 5,250 (15,000m @ 0.35t)', body_style), Paragraph('Tk 1,000 (Paid Tier)', body_style), Paragraph('<b>~Tk 9,850 / month</b>', body_style)]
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
    story.append(Paragraph('Generated on 15 August 2026 | AI Call Center Complete Master Guide (English)', ParagraphStyle('Footer', parent=body_style, fontSize=7.5, textColor=colors.HexColor('#94A3B8'), alignment=1)))

    doc.build(story)
    print(f'English PDF {filename} Created Successfully!')

# Build both English PDF files
build_pdf(pdf_english_path)
build_pdf(pdf_root_path)
