const pool = require('../db/db')
const PDFDocument = require('pdfkit')
const fs = require('fs')
const path = require('path')

// ======================================
// GENERATE REPORT PDF
// ======================================
const generateReport = async (req, res) => {
    try {

        const userId = req.user.id
        const { symptoms, triage, extra } = req.body

        if (!symptoms || !triage) {
            return res.status(400).json({
                success: false,
                message: 'Symptoms and triage are required'
            })
        }

        // =========================
        // GET PATIENT
        // =========================
        const patientResult = await pool.query(
            `SELECT id FROM patients WHERE user_id = $1`,
            [userId]
        )

        if (patientResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Patient profile not found'
            })
        }

        const patientId = patientResult.rows[0].id

        // =========================
        // FILE SETUP
        // =========================
        const uploadDir = path.join(__dirname, '../../uploads')

        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true })
        }

        const fileName = `report_${Date.now()}.pdf`
        const filePath = path.join(uploadDir, fileName)

        // =========================
        // FIXED QUERY
        // =========================
        const doctorsResult = await pool.query(
            `
SELECT 
    d.id,
    d.specialization,
    d.experience_years,
    d.consultation_fee,
    u.full_name
FROM doctors d
JOIN users u 
ON d.user_id = u.id
WHERE LOWER(d.specialization)
LIKE LOWER($1)
`,
            [`%${triage?.suggested_department || 'General Medicine'}%`]
        )

        const suggestedDoctors = doctorsResult.rows

        // =========================
        // PDF SETUP
        // =========================
        const doc = new PDFDocument({ margin: 0, size: 'A4' })
        const stream = fs.createWriteStream(filePath)
        doc.pipe(stream)

        // ─── CONSTANTS ───────────────────────────────────────────
        const PW = doc.page.width          // 595.28
        const PH = doc.page.height         // 841.89
        const ML = 40                      // margin left
        const MR = 40                      // margin right
        const CW = PW - ML - MR            // content width = 515.28

        // ─── PALETTE ─────────────────────────────────────────────
        const C = {
            teal: '#0d9488',
            tealDark: '#0f766e',
            tealLight: '#f0fdfa',
            tealMid: '#99f6e4',
            navy: '#0f172a',
            slate: '#475569',
            slateLight: '#f8fafc',
            slateMid: '#e2e8f0',
            white: '#ffffff',
            red: '#dc2626',
            redLight: '#fef2f2',
            amber: '#d97706',
            amberLight: '#fffbeb',
            green: '#16a34a',
            greenLight: '#f0fdf4',
            blue: '#1d4ed8',
            blueLight: '#eff6ff',
            purple: '#7c3aed',
            purpleLight: '#f5f3ff',
            orange: '#ea580c',
        }

        // ─── HELPERS ─────────────────────────────────────────────
        const rect = (x, y, w, h, fill, stroke, sw = 0.5) => {
            doc.save()
            if (fill) doc.rect(x, y, w, h).fill(fill)
            if (stroke) doc.rect(x, y, w, h).strokeColor(stroke).lineWidth(sw).stroke()
            doc.restore()
        }

        const line = (x1, y1, x2, y2, color = C.slateMid, w = 0.5) => {
            doc.save().strokeColor(color).lineWidth(w).moveTo(x1, y1).lineTo(x2, y2).stroke().restore()
        }

        const txt = (text, x, y, opts = {}) => {
            doc.save()
            doc.font(opts.font || 'Helvetica')
                .fontSize(opts.size || 9)
                .fillColor(opts.color || C.navy)
            if (opts.align || opts.width) {
                doc.text(String(text), x, y, { width: opts.width || CW, align: opts.align || 'left', lineGap: opts.lineGap || 0 })
            } else {
                doc.text(String(text), x, y)
            }
            doc.restore()
        }

        const sectionBar = (label, y) => {
            rect(ML, y, CW, 20, C.teal)
            rect(ML, y, 4, 20, C.tealDark)
            txt(label, ML + 10, y + 6, { font: 'Helvetica-Bold', size: 8, color: C.white })
            return y + 20
        }

        const pill = (label, x, y, bg, fg) => {
            const pw = doc.widthOfString(label, { fontSize: 7 }) + 14
            rect(x, y, pw, 13, bg, null)
            txt(label, x + 7, y + 3, { font: 'Helvetica-Bold', size: 7, color: fg })
            return pw
        }

        // ─── DATA ────────────────────────────────────────────────
        const reportId = `MB-${Date.now()}`
        const now = new Date()
        const dateStr = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })
        const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
        const reportDate = `${dateStr}  ${timeStr}`

        const patientName = extra?.name || 'N/A'
        const patientAge = extra?.age || '—'
        const patientGender = extra?.gender || '—'
        const patientPhone = extra?.phone || '—'
        const patientBlood = extra?.blood || '—'
        const patientDOB = extra?.dob || '—'
        const patientAddr = extra?.address || '—'
        const patientEmail = extra?.email || '—'

        const riskLevel = triage?.risk_level || 'Low'
        const dept = triage?.suggested_department || 'General Medicine'
        const summary = triage?.summary || 'Please consult a qualified physician.'
        const vitals = triage?.vitals || {}
        const meds = triage?.medications || []
        const diagnosis = triage?.diagnosis || dept
        const doctorName = triage?.doctor_name || null
        const doctorReg = triage?.doctor_reg || null
        const doctorNotes = triage?.doctor_notes || null
        const prescription = triage?.prescription || null
        const verifiedAt = triage?.verified_at || null

        const riskColor = riskLevel.toLowerCase() === 'high' || riskLevel.toLowerCase() === 'critical'
            ? C.red
            : riskLevel.toLowerCase() === 'moderate'
                ? C.amber
                : C.green

        const riskBg = riskLevel.toLowerCase() === 'high' || riskLevel.toLowerCase() === 'critical'
            ? C.redLight
            : riskLevel.toLowerCase() === 'moderate'
                ? C.amberLight
                : C.greenLight

        // ═══════════════════════════════════════════════════
        //   PAGE 1
        // ═══════════════════════════════════════════════════

        // ── 1. TOP HEADER BAND ───────────────────────────────────
        rect(0, 0, PW, 90, C.teal)

        // Left accent stripe
        rect(0, 0, 6, 90, C.tealDark)

        // Logo circle
        doc.save().circle(ML + 28, 45, 26).fill(C.white).restore()
        doc.save().circle(ML + 28, 45, 22).fill(C.teal).restore()
        txt('MB', ML + 19, 38, { font: 'Helvetica-Bold', size: 14, color: C.white })

        // Hospital name + tagline
        txt('MediBridge AI', ML + 68, 18, { font: 'Helvetica-Bold', size: 20, color: C.white })
        txt('Advanced Healthcare & AI Diagnostic Centre', ML + 68, 42, { size: 8.5, color: C.tealMid })
        txt('ABDM Aligned  ·  HIPAA Compliant  ·  ISO 27001 Certified  ·  DISHA Compliant', ML + 68, 56, { size: 7.5, color: '#5eead4' })

        // Report badge (top right)
        rect(PW - MR - 130, 15, 130, 60, 'rgba(0,0,0,0.15)')
        line(PW - MR - 130, 15, PW - MR, 15, C.tealMid, 1)
        txt('AI HEALTH REPORT', PW - MR - 126, 22, { font: 'Helvetica-Bold', size: 9.5, color: C.white, width: 122, align: 'center' })
        txt(reportId, PW - MR - 126, 38, { size: 7.5, color: C.tealMid, width: 122, align: 'center' })
        txt(dateStr, PW - MR - 126, 52, { size: 7, color: '#5eead4', width: 122, align: 'center' })

        // ── 2. STATUS STRIP ──────────────────────────────────────
        rect(0, 90, PW, 22, C.tealLight)
        line(0, 90, PW, 90, C.teal, 1)
        line(0, 112, PW, 112, C.slateMid, 0.5)

        const statusItems = [
            `Report ID: ${reportId}`,
            `Date: ${dateStr}`,
            `Time: ${timeStr}`,
            `Type: AI Diagnostic`,
            `Status: ${doctorName ? 'Doctor Verified' : 'AI Generated'}`
        ]
        statusItems.forEach((item, i) => {
            txt(item, ML + i * 100, 98, { size: 7.5, color: C.teal, font: 'Helvetica-Bold' })
        })

        let y = 122

        // ── 3. PATIENT INFO ──────────────────────────────────────
        y = sectionBar('  ▌  PATIENT INFORMATION', y) + 4

        // Patient info grid — 3 columns
        const infoGrid = [
            ['Patient Name', patientName],
            ['Patient ID', `PAT-${userId}`],
            ['Date of Birth', patientDOB],
            ['Age / Gender', `${patientAge} Yrs  /  ${patientGender}`],
            ['Blood Group', patientBlood],
            ['Contact No.', patientPhone],
            ['Email', patientEmail],
            ['Address', patientAddr],
        ]

        const colW2 = (CW - 6) / 2
        infoGrid.forEach(([label, value], idx) => {
            const col = idx % 2
            const row = Math.floor(idx / 2)
            const x = ML + col * (colW2 + 6)
            const ry = y + row * 19

            rect(x, ry, colW2, 18, idx % 4 < 2 ? C.slateLight : C.white, C.slateMid, 0.3)
            txt(label + ':', x + 6, ry + 5, { size: 7.5, color: C.slate })
            txt(String(value), x + 105, ry + 5, { font: 'Helvetica-Bold', size: 7.5, color: C.navy })
        })

        y += Math.ceil(infoGrid.length / 2) * 19 + 10

        // ── 4. CHIEF COMPLAINTS ──────────────────────────────────
        y = sectionBar('  ▌  CHIEF COMPLAINTS & REPORTED SYMPTOMS', y) + 4

        const sympH = Math.max(38, Math.ceil(symptoms.length / 95) * 12 + 18)
        rect(ML, y, CW, sympH, '#fffbeb', '#fde68a', 0.8)
        // small indicator dot
        doc.save().circle(ML + 12, y + 11, 4).fill('#f59e0b').restore()
        txt('Patient Reported:', ML + 20, y + 6, { font: 'Helvetica-Bold', size: 8, color: '#92400e' })
        txt(symptoms, ML + 20, y + 18, { size: 8.5, color: C.navy, width: CW - 28, lineGap: 2 })
        y += sympH + 4

        // Duration / Severity / Date row
        rect(ML, y, CW, 16, C.slateLight, C.slateMid, 0.3)
        const metaItems = [
            `Duration: ${extra?.duration || triage?.duration || 'Not specified'}`,
            `Severity: ${extra?.severity || triage?.severity || 'Not specified'}`,
            `Reported On: ${dateStr}`
        ]
        metaItems.forEach((m, i) => txt(m, ML + 8 + i * 170, y + 4, { size: 7.5, color: C.slate }))
        y += 22

        // ── 5. AI ANALYSIS ────────────────────────────────────────
        y = sectionBar('  ▌  AI ANALYSIS & DIAGNOSTIC ASSESSMENT', y) + 4

        // Risk + Department boxes side by side
        const riskBoxW = 155
        const deptBoxW = CW - riskBoxW - 6

        // Risk box
        rect(ML, y, riskBoxW, 54, riskBg, riskColor, 1)
        rect(ML, y, riskBoxW, 18, riskColor)
        txt('RISK ASSESSMENT', ML + 8, y + 5, { font: 'Helvetica-Bold', size: 7, color: C.white })
        txt(riskLevel.toUpperCase(), ML + 8, y + 24, { font: 'Helvetica-Bold', size: 18, color: riskColor })

        // mini risk bar
        const barTotalW = riskBoxW - 16
        const riskPct = riskLevel.toLowerCase() === 'critical' ? 1
            : riskLevel.toLowerCase() === 'high' ? 0.8
                : riskLevel.toLowerCase() === 'moderate' ? 0.5
                    : 0.25
        rect(ML + 8, y + 44, barTotalW, 5, C.slateMid)
        rect(ML + 8, y + 44, barTotalW * riskPct, 5, riskColor)

        // Dept box
        const dX = ML + riskBoxW + 6
        rect(dX, y, deptBoxW, 54, C.blueLight, '#93c5fd', 0.8)
        rect(dX, y, deptBoxW, 18, C.blue)
        txt('RECOMMENDED DEPARTMENT', dX + 8, y + 5, { font: 'Helvetica-Bold', size: 7, color: C.white })
        txt(dept, dX + 8, y + 24, { font: 'Helvetica-Bold', size: 13, color: C.blue })
        txt('Based on AI symptom analysis', dX + 8, y + 42, { size: 7, color: C.slate })

        y += 60

        // Provisional Diagnosis row
        rect(ML, y, CW, 18, C.greenLight, '#86efac', 0.5)
        txt('Provisional Diagnosis:', ML + 8, y + 5, { size: 8, color: C.slate })
        txt(diagnosis, ML + 145, y + 5, { font: 'Helvetica-Bold', size: 8, color: C.green })
        y += 22

        // ── 6. CLINICAL SUMMARY ──────────────────────────────────
        y = sectionBar('  ▌  CLINICAL SUMMARY  (AI Generated)', y) + 4

        const sumLines = Math.ceil(summary.length / 100)
        const sumH = Math.max(44, sumLines * 13 + 16)
        rect(ML, y, CW, sumH, C.slateLight, C.slateMid, 0.4)
        rect(ML, y, 3, sumH, C.teal)
        txt(summary, ML + 12, y + 8, { size: 8.5, color: C.navy, width: CW - 20, lineGap: 3 })
        y += sumH + 8

        // ── 7. VITAL SIGNS ────────────────────────────────────────
        if (vitals && Object.keys(vitals).length > 0) {
            y = sectionBar('  ▌  VITAL SIGNS', y) + 4

            const vitalList = [
                { label: 'Temperature', value: vitals.temperature || '—', unit: '°F', icon: '🌡' },
                { label: 'Blood Pressure', value: vitals.bp || '—', unit: 'mmHg', icon: '💉' },
                { label: 'Pulse Rate', value: vitals.pulse || '—', unit: 'bpm', icon: '💓' },
                { label: 'SpO₂', value: vitals.spo2 || '—', unit: '%', icon: '🫁' },
                { label: 'Respiratory Rate', value: vitals.rr || '—', unit: '/min', icon: '🫀' },
                { label: 'Weight', value: vitals.weight || '—', unit: 'kg', icon: '⚖' },
                { label: 'Height', value: vitals.height || '—', unit: 'cm', icon: '📏' },
                { label: 'BMI', value: vitals.bmi || '—', unit: '', icon: '📊' },
            ]

            const vColW = (CW - 15) / 4
            vitalList.forEach((v, i) => {
                const col = i % 4
                const row = Math.floor(i / 4)
                const vx = ML + col * (vColW + 5)
                const vy = y + row * 34

                rect(vx, vy, vColW, 30, i % 2 === 0 ? C.tealLight : C.slateLight, C.slateMid, 0.3)
                txt(v.icon + '  ' + v.label, vx + 5, vy + 4, { size: 7, color: C.slate })
                txt(String(v.value) + ' ' + v.unit, vx + 5, vy + 15, { font: 'Helvetica-Bold', size: 11, color: C.navy })
            })

            y += Math.ceil(vitalList.length / 4) * 36 + 6
        }

        // ── 8. MEDICATIONS / TREATMENT ────────────────────────────
        if (meds && meds.length > 0) {
            y = sectionBar('  ▌  PRESCRIBED MEDICATIONS & TREATMENT PLAN', y) + 4

            // Table header
            rect(ML, y, CW, 18, C.teal)
            const mCols = [
                ['#', ML, 20],
                ['Medicine Name', ML + 20, 150],
                ['Dosage', ML + 170, 70],
                ['Frequency', ML + 240, 80],
                ['Duration', ML + 320, 70],
                ['Route', ML + 390, 60],
                ['Notes', ML + 450, CW - 450 - 4],
            ]
            mCols.forEach(([h, x]) => {
                txt(h, x + 4, y + 5, { font: 'Helvetica-Bold', size: 7, color: C.white })
            })
            y += 18

            meds.forEach((med, idx) => {
                const rowH = 20
                rect(ML, y, CW, rowH, idx % 2 === 0 ? C.slateLight : C.white, C.slateMid, 0.3)
                const cells = [
                    [idx + 1, ML, 20],
                    [med.name || med, ML + 20, 146],
                    [med.dosage || '—', ML + 170, 66],
                    [med.frequency || '—', ML + 240, 76],
                    [med.duration || '—', ML + 320, 66],
                    [med.route || 'Oral', ML + 390, 56],
                    [med.notes || '—', ML + 450, CW - 454],
                ]
                cells.forEach(([v, x, w]) => {
                    txt(String(v), x + 4, y + 6, { size: 7.5, color: C.navy, width: w })
                })
                y += rowH
            })
            y += 8
        } else {
            y = sectionBar('  ▌  TREATMENT RECOMMENDATIONS', y) + 4
            rect(ML, y, CW, 20, C.slateLight, C.slateMid, 0.3)
            txt('⚕  Please consult the recommended department doctor for a personalised prescription and treatment plan.', ML + 8, y + 6, { size: 8.5, color: C.slate, width: CW - 16 })
            y += 26
        }

        // ── 9. SUGGESTED DOCTORS ─────────────────────────────────
        y = sectionBar('  ▌  SUGGESTED DOCTORS', y) + 4

        if (suggestedDoctors.length === 0) {
            rect(ML, y, CW, 20, C.slateLight, C.slateMid, 0.3)
            txt('No doctors found in this department currently.', ML + 8, y + 6, { size: 8.5, color: C.slate })
            y += 26
        } else {
            suggestedDoctors.slice(0, 4).forEach((dr, i) => {
                const dh = 44
                rect(ML, y, CW, dh, i % 2 === 0 ? C.tealLight : C.slateLight, C.slateMid, 0.3)
                rect(ML, y, 3, dh, C.teal)

                // avatar circle
                doc.save().circle(ML + 20, y + dh / 2, 14).fill(C.teal).restore()
                txt(`Dr${i + 1}`, ML + 13, y + dh / 2 - 6, { font: 'Helvetica-Bold', size: 8, color: C.white })

                txt(`Dr. ${dr.full_name}`, ML + 42, y + 8, { font: 'Helvetica-Bold', size: 10, color: C.navy })
                txt(`Specialization: ${dr.specialization}`, ML + 42, y + 22, { size: 8, color: C.slate })
                txt(`Experience: ${dr.experience_years || 0} yrs`, ML + 250, y + 22, { size: 8, color: C.slate })
                txt(`Fee: ₹${dr.consultation_fee || 0}`, ML + 370, y + 22, { font: 'Helvetica-Bold', size: 8.5, color: C.teal })

                pill('AI Recommended', ML + 42, y + 32, C.teal, C.white)
                y += dh + 4
            })
        }
        y += 4

        // ── 10. FOLLOW-UP INSTRUCTIONS ───────────────────────────
        y = sectionBar('  ▌  FOLLOW-UP INSTRUCTIONS & PATIENT ADVICE', y) + 4

        const instructions = [
            { n: '01', t: 'Consultation', d: 'Visit the recommended department with this report for a detailed physical examination.' },
            { n: '02', t: 'Documentation', d: 'Carry all previous medical records, prescriptions, and lab reports during consultation.' },
            { n: '03', t: 'Emergency', d: 'If symptoms worsen suddenly, visit the nearest Emergency / Casualty Department immediately.' },
            { n: '04', t: 'Medication', d: 'Do NOT self-medicate based solely on this AI report. Follow only doctor-prescribed medications.' },
            { n: '05', t: 'Lifestyle', d: 'Maintain adequate hydration, proper rest, balanced diet, and avoid strenuous activities.' },
            { n: '06', t: 'Follow-up', d: `Schedule a follow-up visit within ${riskLevel === 'High' || riskLevel === 'Critical' ? '24–48 hours' : riskLevel === 'Moderate' ? '3–5 days' : '1–2 weeks'}.` },
        ]

        instructions.forEach((ins, idx) => {
            const rh = 22
            rect(ML, y, CW, rh, idx % 2 === 0 ? C.slateLight : C.white, C.slateMid, 0.2)
            rect(ML, y, 28, rh, C.teal)
            txt(ins.n, ML + 8, y + 7, { font: 'Helvetica-Bold', size: 8, color: C.white })
            txt(ins.t + ':', ML + 35, y + 7, { font: 'Helvetica-Bold', size: 8, color: C.navy })
            txt(ins.d, ML + 110, y + 7, { size: 8, color: C.slate, width: CW - 115 })
            y += rh
        })
        y += 10

        // ── 11. DISCLAIMER ───────────────────────────────────────
        rect(ML, y, CW, 52, '#fff7ed', '#fed7aa', 1)
        rect(ML, y, 4, 52, C.orange)
        txt('⚠  IMPORTANT DISCLAIMER', ML + 12, y + 7, { font: 'Helvetica-Bold', size: 8, color: '#9a3412' })
        txt(
            'This report is generated by MediBridge AI and is intended solely for informational purposes. It does NOT constitute ' +
            'a formal medical diagnosis, clinical prescription, or professional medical advice. Always consult a qualified, ' +
            'registered medical practitioner before making any health-related decisions. MediBridge AI, its operators, and ' +
            'affiliates shall not be held liable for any medical decisions made based solely on this AI-generated report.',
            ML + 12, y + 20, { size: 7.5, color: '#7c2d12', width: CW - 20, lineGap: 2 }
        )
        y += 60

        // ═══════════════════════════════════════════════════
        //   DOCTOR SECTION — rendered if doctor data exists
        //   (prescription / verification update)
        // ═══════════════════════════════════════════════════
        if (doctorName || doctorNotes || prescription) {

            // New page for doctor section
            doc.addPage()

            // Re-draw compact header
            rect(0, 0, PW, 55, C.teal)
            rect(0, 0, 6, 55, C.tealDark)
            txt('MediBridge AI', ML + 10, 12, { font: 'Helvetica-Bold', size: 16, color: C.white })
            txt('Doctor Prescription & Verification Report', ML + 10, 32, { size: 8.5, color: C.tealMid })
            txt(`Report ID: ${reportId}  ·  Continuation Sheet`, PW - MR - 250, 35, { size: 7.5, color: C.tealMid })

            rect(0, 55, PW, 18, C.tealLight)
            line(0, 55, PW, 55, C.teal, 1)
            txt(`Patient: ${patientName}  ·  Age: ${patientAge}  ·  Gender: ${patientGender}  ·  Date: ${dateStr}`, ML, 62, { size: 7.5, color: C.teal, font: 'Helvetica-Bold' })

            let dy = 82

            // Doctor Info
            dy = sectionBar('  ▌  ATTENDING DOCTOR DETAILS', dy) + 4

            const drInfoGrid = [
                ['Doctor Name', `Dr. ${doctorName}`],
                ['Registration No.', doctorReg || '—'],
                ['Verified On', verifiedAt ? new Date(verifiedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }) : dateStr],
                ['Department', dept],
            ]

            drInfoGrid.forEach(([label, value], idx) => {
                const col = idx % 2
                const row = Math.floor(idx / 2)
                const x = ML + col * (colW2 + 6)
                const ry = dy + row * 20

                rect(x, ry, colW2, 18, idx % 4 < 2 ? C.tealLight : C.slateLight, C.slateMid, 0.3)
                txt(label + ':', x + 6, ry + 5, { size: 7.5, color: C.slate })
                txt(String(value), x + 115, ry + 5, { font: 'Helvetica-Bold', size: 8, color: C.navy })
            })
            dy += Math.ceil(drInfoGrid.length / 2) * 20 + 8

            // Doctor Notes / Clinical Remarks
            if (doctorNotes) {
                dy = sectionBar('  ▌  DOCTOR\'S CLINICAL REMARKS & NOTES', dy) + 4

                const notesH = Math.max(50, Math.ceil(doctorNotes.length / 95) * 13 + 16)
                rect(ML, dy, CW, notesH, C.slateLight, C.slateMid, 0.4)
                rect(ML, dy, 3, notesH, C.blue)
                txt(doctorNotes, ML + 12, dy + 8, { size: 9, color: C.navy, width: CW - 20, lineGap: 3 })
                dy += notesH + 8
            }

            // Prescription Table
            if (prescription && prescription.length > 0) {
                dy = sectionBar('  ▌  DOCTOR\'S PRESCRIPTION', dy) + 4

                // Rx symbol
                doc.save().circle(ML + 14, dy + 14, 10).fill(C.teal).restore()
                txt('Rx', ML + 10, dy + 9, { font: 'Helvetica-Bold', size: 9, color: C.white })
                dy += 4

                // Table header
                rect(ML + 28, dy, CW - 28, 18, C.teal)
                const rxCols = [
                    ['#', ML + 28, 18],
                    ['Medicine', ML + 46, 140],
                    ['Dosage', ML + 186, 70],
                    ['Frequency', ML + 256, 80],
                    ['Duration', ML + 336, 70],
                    ['Instructions', ML + 406, CW - 406 - 28],
                ]
                rxCols.forEach(([h, x]) => {
                    txt(h, x + 4, dy + 5, { font: 'Helvetica-Bold', size: 7, color: C.white })
                })
                dy += 18

                prescription.forEach((rx, idx) => {
                    const rh = 20
                    rect(ML + 28, dy, CW - 28, rh, idx % 2 === 0 ? C.tealLight : C.white, C.slateMid, 0.3)
                    const cells2 = [
                        [idx + 1, ML + 28, 14],
                        [rx.name || rx, ML + 46, 136],
                        [rx.dosage || '—', ML + 186, 66],
                        [rx.frequency || '—', ML + 256, 76],
                        [rx.duration || '—', ML + 336, 66],
                        [rx.instructions || '—', ML + 406, CW - 410 - 28],
                    ]
                    cells2.forEach(([v, x, w]) => {
                        txt(String(v), x + 4, dy + 6, { size: 7.5, color: C.navy, width: w })
                    })
                    dy += rh
                })
                dy += 8
            } else if (meds && meds.length > 0) {
                // If no new prescription but meds from AI, show them verified
                dy = sectionBar('  ▌  AI-SUGGESTED MEDICATIONS (DOCTOR REVIEWED)', dy) + 4

                rect(ML, dy, CW, 18, C.greenLight, '#86efac', 0.5)
                txt('✓  The following AI-suggested medications have been reviewed and approved by the attending doctor.', ML + 8, dy + 5, { size: 8, color: C.green, width: CW - 16 })
                dy += 22

                rect(ML, dy, CW, 18, C.teal)
                const mCols2 = [['Medicine', ML, 150], ['Dosage', ML + 150, 80], ['Frequency', ML + 230, 90], ['Duration', ML + 320, 70], ['Notes', ML + 390, CW - 394]]
                mCols2.forEach(([h, x]) => txt(h, x + 4, dy + 5, { font: 'Helvetica-Bold', size: 7, color: C.white }))
                dy += 18

                meds.forEach((med, idx) => {
                    rect(ML, dy, CW, 18, idx % 2 === 0 ? C.slateLight : C.white, C.slateMid, 0.3)
                    const cs = [[med.name || med, ML, 146], [med.dosage || '—', ML + 150, 76], [med.frequency || '—', ML + 230, 86], [med.duration || '—', ML + 320, 66], [med.notes || '—', ML + 390, CW - 394]]
                    cs.forEach(([v, x, w]) => txt(String(v), x + 4, dy + 5, { size: 7.5, color: C.navy, width: w }))
                    dy += 18
                })
                dy += 8
            }

            // ── Signature Section ─────────────────────────────────
            dy += 10
            line(ML, dy, PW - MR, dy, C.teal, 1)
            dy += 14

            const sigColW = CW / 3

            // Col 1 — AI Engine
            rect(ML, dy, sigColW - 6, 70, C.tealLight, C.slateMid, 0.3)
            txt('Generated By', ML + 8, dy + 6, { size: 7.5, color: C.slate })
            txt('MediBridge AI Engine', ML + 8, dy + 20, { font: 'Helvetica-Bold', size: 9, color: C.navy })
            txt('AI Diagnostic System v3.0', ML + 8, dy + 34, { size: 7.5, color: C.slate })
            txt('Digitally Signed', ML + 8, dy + 46, { font: 'Helvetica-Bold', size: 7.5, color: C.teal })
            line(ML + 8, dy + 60, ML + sigColW - 14, dy + 60, C.slateMid, 0.5)
            txt('AI Signature', ML + 8, dy + 62, { size: 7, color: C.slate })

            // Col 2 — Doctor
            const dc = ML + sigColW + 3
            rect(dc, dy, sigColW - 6, 70, C.blueLight, C.slateMid, 0.3)
            txt('Verified & Signed By', dc + 8, dy + 6, { size: 7.5, color: C.slate })
            txt(doctorName ? `Dr. ${doctorName}` : '_______________________', dc + 8, dy + 20, { font: 'Helvetica-Bold', size: 9, color: C.navy })
            txt(doctorReg ? `Reg. No: ${doctorReg}` : 'Doctor Name & Reg. No.', dc + 8, dy + 34, { size: 7.5, color: C.slate })
            line(dc + 8, dy + 58, dc + sigColW - 14, dy + 58, C.blue, 0.5)
            txt("Doctor's Signature", dc + 8, dy + 62, { size: 7, color: C.slate })

            // Col 3 — Stamp
            const sc = ML + sigColW * 2 + 6
            doc.save().circle(sc + sigColW / 2 - 3, dy + 38, 28).strokeColor(C.teal).lineWidth(2).stroke().restore()
            doc.save().circle(sc + sigColW / 2 - 3, dy + 38, 22).strokeColor(C.teal).lineWidth(0.5).stroke().restore()
            txt('OFFICIAL', sc + sigColW / 2 - 3 - 14, dy + 30, { font: 'Helvetica-Bold', size: 7.5, color: C.teal })
            txt('  STAMP', sc + sigColW / 2 - 3 - 14, dy + 40, { font: 'Helvetica-Bold', size: 7.5, color: C.teal })
            txt('Clinic / Hospital Seal', sc + 4, dy + 64, { size: 7, color: C.slate })

            dy += 84

            // Bottom strip
            rect(0, dy, PW, 18, C.tealLight)
            line(0, dy, PW, dy, C.teal, 0.8)
            txt(`MediBridge AI  ·  report@medibridge.ai  ·  www.medibridge.ai  ·  Report ID: ${reportId}  ·  ${dateStr}  ·  CONFIDENTIAL`, ML, dy + 5, { size: 7, color: C.teal, width: CW, align: 'center' })

        } else {

            // ── No doctor update: show signature area on page 1 ──
            line(ML, y, PW - MR, y, C.teal, 1)
            y += 12

            const sigColW2 = CW / 3

            rect(ML, y, sigColW2 - 6, 68, C.tealLight, C.slateMid, 0.3)
            txt('Generated By', ML + 8, y + 6, { size: 7.5, color: C.slate })
            txt('MediBridge AI Engine', ML + 8, y + 20, { font: 'Helvetica-Bold', size: 9, color: C.navy })
            txt('AI Diagnostic System v3.0', ML + 8, y + 34, { size: 7.5, color: C.slate })
            line(ML + 8, y + 56, ML + sigColW2 - 14, y + 56, C.slateMid, 0.5)
            txt('AI Signature', ML + 8, y + 60, { size: 7, color: C.slate })

            const dc2 = ML + sigColW2 + 3
            rect(dc2, y, sigColW2 - 6, 68, C.slateLight, C.slateMid, 0.3)
            txt('Reviewed / Verified By', dc2 + 8, y + 6, { size: 7.5, color: C.slate })
            txt('_______________________', dc2 + 8, y + 20, { font: 'Helvetica-Bold', size: 9, color: C.navy })
            txt('Doctor Name & Reg. No.', dc2 + 8, y + 34, { size: 7.5, color: C.slate })
            line(dc2 + 8, y + 56, dc2 + sigColW2 - 14, y + 56, C.slateMid, 0.5)
            txt("Doctor's Signature", dc2 + 8, y + 60, { size: 7, color: C.slate })

            const sc2 = ML + sigColW2 * 2 + 6
            doc.save().circle(sc2 + sigColW2 / 2 - 3, y + 34, 26).strokeColor(C.teal).lineWidth(2).stroke().restore()
            doc.save().circle(sc2 + sigColW2 / 2 - 3, y + 34, 20).strokeColor(C.teal).lineWidth(0.5).stroke().restore()
            txt('OFFICIAL', sc2 + sigColW2 / 2 - 3 - 13, y + 26, { font: 'Helvetica-Bold', size: 7.5, color: C.teal })
            txt('  STAMP', sc2 + sigColW2 / 2 - 3 - 13, y + 36, { font: 'Helvetica-Bold', size: 7.5, color: C.teal })
            y += 78

            // Footer strip
            line(ML, y, PW - MR, y, C.slateMid, 0.5)
            y += 6
            rect(0, y, PW, 18, C.tealLight)
            line(0, y, PW, y, C.teal, 0.8)
            txt(`MediBridge AI  ·  report@medibridge.ai  ·  www.medibridge.ai  ·  Report ID: ${reportId}  ·  ${dateStr}  ·  CONFIDENTIAL`, ML, y + 5, { size: 7, color: C.teal, width: CW, align: 'center' })
        }

        // ═══════════════════════════════════════════════════
        //   END PDF
        // ═══════════════════════════════════════════════════
        doc.end()

        // =========================
        // WAIT PDF FINISH
        // =========================
        await new Promise((resolve, reject) => {
            stream.on('finish', resolve)
            stream.on('error', reject)
        })

        // =========================
        // SAVE REPORT
        // =========================
        const savedReport = await pool.query(
            `
            INSERT INTO reports
            (
                patient_id,
                report_name,
                report_url,
                report_data,
                status,
                created_at
            )
            VALUES ($1,$2,$3,$4,$5,NOW())
            RETURNING *
            `,
            [
                patientId,
                'AI Report',
                `/uploads/${fileName}`,
                JSON.stringify({
                    symptoms,
                    triage,
                    extra,
                    suggestedDoctors
                }),
                'generated'
            ]
        )

        // =========================
        // RESPONSE
        // =========================
        return res.status(200).json({
            success: true,
            message: 'Report generated successfully',
            report: savedReport.rows[0],
            file_url: `/uploads/${fileName}`,
            doctors: suggestedDoctors
        })

    } catch (err) {

        console.error(err)

        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

// ======================================
// SAVE REPORT
// ======================================
const saveReport = async (req, res) => {

    try {

        const userId = req.user.id

        const {
            symptoms,
            triage,
            extra,
            file_name
        } = req.body

        const patient = await pool.query(
            `SELECT id FROM patients WHERE user_id = $1`,
            [userId]
        )

        if (patient.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Patient not found'
            })
        }

        const result = await pool.query(
            `
            INSERT INTO reports
            (
                patient_id,
                report_name,
                report_data,
                status,
                created_at
            )
            VALUES ($1,$2,$3,$4,NOW())
            RETURNING *
            `,
            [
                patient.rows[0].id,
                file_name || 'AI Report',
                JSON.stringify({
                    symptoms,
                    triage,
                    extra
                }),
                'saved'
            ]
        )

        return res.status(200).json({
            success: true,
            report: result.rows[0]
        })

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

// ======================================
// SEND REPORT TO DOCTOR
// ======================================
const sendToDoctor = async (req, res) => {

    try {

        const { reportId, doctorId } = req.body

        await pool.query(
            `
            UPDATE reports
            SET doctor_id = $1,
                status = 'sent'
            WHERE id = $2
            `,
            [doctorId, reportId]
        )

        return res.status(200).json({
            success: true,
            message: 'Report sent successfully'
        })

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

// ======================================
// GET MY REPORTS
// ======================================
const getMyReports = async (req, res) => {

    try {

        const userId = req.user.id

        const patient = await pool.query(
            `SELECT id FROM patients WHERE user_id = $1`,
            [userId]
        )

        if (patient.rows.length === 0) {
            return res.json({
                reports: []
            })
        }

        const reports = await pool.query(
            `
            SELECT *
            FROM reports
            WHERE patient_id = $1
            ORDER BY created_at DESC
            `,
            [patient.rows[0].id]
        )

        return res.status(200).json({
            success: true,
            reports: reports.rows
        })

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

// ======================================
// GET DOCTOR REPORTS
// ======================================
const getDoctorReports = async (req, res) => {

    try {

        const doctor = await pool.query(
            `SELECT id FROM doctors WHERE user_id = $1`,
            [req.user.id]
        )

        if (doctor.rows.length === 0) {
            return res.json({
                reports: []
            })
        }

        const reports = await pool.query(
            `
            SELECT *
            FROM reports
            WHERE doctor_id = $1
            ORDER BY created_at DESC
            `,
            [doctor.rows[0].id]
        )

        return res.status(200).json({
            success: true,
            reports: reports.rows
        })

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

// ======================================
// VERIFY REPORT
// ======================================
const verifyReport = async (req, res) => {

    try {

        const { reportId } = req.body

        await pool.query(
            `
            UPDATE reports
            SET verified = true,
                status = 'verified',
                verified_at = NOW()
            WHERE id = $1
            `,
            [reportId]
        )

        return res.status(200).json({
            success: true,
            message: 'Report verified'
        })

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

// ======================================
// UPDATE REPORT STATUS
// ======================================
const updateReportStatus = async (req, res) => {

    try {

        const { reportId, status } = req.body

        await pool.query(
            `
            UPDATE reports
            SET status = $1
            WHERE id = $2
            `,
            [status, reportId]
        )

        return res.status(200).json({
            success: true
        })

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

// ======================================
// ADD DOCTOR NOTES
// ======================================
const addDoctorNotes = async (req, res) => {

    try {

        const { reportId, notes } = req.body

        await pool.query(
            `
            UPDATE reports
            SET doctor_notes = $1,
                status = 'completed'
            WHERE id = $2
            `,
            [notes, reportId]
        )

        return res.status(200).json({
            success: true,
            message: 'Doctor notes added'
        })

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

module.exports = {
    generateReport,
    saveReport,
    sendToDoctor,
    getMyReports,
    getDoctorReports,
    verifyReport,
    addDoctorNotes,
    updateReportStatus
}