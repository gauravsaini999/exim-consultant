import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const ALLOWED_MIME_TYPES = new Set([
    'application/pdf',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
]);

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export async function POST(request) {
    try {
        const formData = await request.formData();

        const companyName = formData.get('companyName')?.toString().trim() || '';
        const phone = formData.get('phone')?.toString().trim() || '';
        const email = formData.get('email')?.toString().trim() || '';
        const message = formData.get('message')?.toString().trim() || '';
        const file = formData.get('attachment');

        // Server-side validation
        if (companyName.length < 2) {
            return NextResponse.json({ error: 'Company name is required.' }, { status: 400 });
        }
        if (!/^[+\d\s()-]{7,20}$/.test(phone)) {
            return NextResponse.json({ error: 'Valid phone number is required.' }, { status: 400 });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json({ error: 'Valid company email is required.' }, { status: 400 });
        }
        if (message.length < 10) {
            return NextResponse.json({ error: 'Message must be at least 10 characters.' }, { status: 400 });
        }

        const attachments = [];
        if (file && typeof file === 'object' && file.size > 0) {
            if (!ALLOWED_MIME_TYPES.has(file.type)) {
                return NextResponse.json(
                    { error: 'Only PDF, Excel (.xls, .xlsx), or image files are allowed.' },
                    { status: 400 }
                );
            }
            if (file.size > MAX_FILE_SIZE) {
                return NextResponse.json(
                    { error: 'Attachment must be 5 MB or smaller.' },
                    { status: 400 }
                );
            }

            const arrayBuffer = await file.arrayBuffer();
            attachments.push({
                filename: file.name,
                content: Buffer.from(arrayBuffer),
                contentType: file.type,
            });
        }

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        await transporter.sendMail({
            from: `"EXIM Consultancy Inquiry" <${process.env.SMTP_USER}>`,
            to: 'gauravapr82@gmail.com',
            replyTo: email,
            subject: `New DGFT Inquiry from ${companyName}`,
            text: [
                `Company Name: ${companyName}`,
                `Phone Number: ${phone}`,
                `Company Email: ${email}`,
                ``,
                `Message:`,
                message,
            ].join('\n'),
            attachments,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'Failed to send inquiry. Please try again later.' },
            { status: 500 }
        );
    }
}