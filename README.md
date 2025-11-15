# AI Lead Generation Agent

An intelligent, automated system for lead generation, qualification, and personalized outreach.

## 🚀 Live Demo

**Access the application at:** https://agentic-dcc110b8.vercel.app

## ✨ Features

### 1. **Automated Lead Generation**
- Scrapes multiple sources (LinkedIn, Industry Directories, Conferences, etc.)
- Generates leads with complete contact information
- Industry-specific targeting
- Continuous automated lead discovery

### 2. **AI-Powered Lead Qualification**
- Intelligent scoring algorithm (0-100)
- Multi-factor analysis:
  - Company size and revenue potential
  - Industry relevance
  - Lead source quality
  - Business needs assessment
- Automatic categorization (Qualified/New/Unqualified)
- Pain point identification

### 3. **Personalized Message Generation**
- Custom messages for each qualified lead
- Addresses specific pain points
- Industry-specific language
- Professional and engaging tone
- Optional OpenAI integration for enhanced messaging

### 4. **Automated Outreach**
- Bulk message sending capability
- Email automation ready
- Campaign tracking
- Status monitoring (New → Qualified → Contacted)

### 5. **Comprehensive Dashboard**
- Real-time analytics and metrics
- Lead status distribution (Pie Chart)
- Source performance tracking (Bar Chart)
- Key statistics overview
- Interactive lead management

## 🛠️ Technology Stack

- **Frontend:** Next.js 14, React, TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **AI:** OpenAI API (optional)
- **Icons:** Lucide React
- **Deployment:** Vercel

## 🎯 Lead Scoring Algorithm

Leads are scored based on:
- **Company Size** (5-25 points)
- **Lead Source** (5-15 points)
- **Industry** (10-15 points)
- **Revenue Potential** (0-10 points)

**Total Score Range:** 0-100
- **70-100:** Qualified (ready for outreach)
- **50-69:** Needs review
- **0-49:** Unqualified

## 📖 Usage Guide

### Generating Leads
1. Navigate to the "Leads" tab
2. Enter an industry filter (optional)
3. Click "Generate Leads" button

### Qualifying Leads
1. Wait for leads to be generated
2. Click "Qualify Leads" button
3. AI analyzes each lead and assigns scores, needs, and custom messages

### Sending Messages
1. Select qualified leads using checkboxes
2. Click "Send Messages" button
3. Status updates to "Contacted"

### Automation Mode
1. Toggle "Automation" switch in top navigation
2. System automatically generates new leads every 60 seconds
3. Toggle off to pause automation

## 🚀 Deployment

Live at: **https://agentic-dcc110b8.vercel.app**

---

**Built with ❤️ using Next.js and AI**
