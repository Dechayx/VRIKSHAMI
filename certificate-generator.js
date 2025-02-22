const path = require('path');
const pdfMake = require('pdfmake');
const vfsFonts = require('pdfmake/build/vfs_fonts');
const fs = require('fs');

const fontDescriptors = {
    Roboto: {
        normal: path.join(__dirname, 'public', 'fonts', 'Roboto-Regular.ttf'),
        bold: path.join(__dirname, 'public', 'fonts', 'Roboto-Medium.ttf'),
        italics: path.join(__dirname, 'public', 'fonts', 'Roboto-Italic.ttf'),
        bolditalics: path.join(__dirname, 'public', 'fonts', 'Roboto-BoldItalic.ttf')
    }
};

// Ensure 'public/fonts' directory exists
const fontsDir = path.join(__dirname, 'public', 'fonts');
if (!fs.existsSync(fontsDir)) {
    fs.mkdirSync(fontsDir, { recursive: true });
}
const certificatesDir = path.join(__dirname, 'public', 'certificates');
if (!fs.existsSync(certificatesDir)) {
    fs.mkdirSync(certificatesDir, { recursive: true });
}

// Function to generate PDF certificate dynamically using pdfmake
async function generatePdfCertificate(userName, ngoName) {
    const docDefinition = {
        pageSize: 'LETTER',
        pageMargins: [50, 60, 50, 60],
        background: function (pageSize) {
            return {
                image: 'certificate-background',
                width: pageSize.width,
                height: pageSize.height,
                opacity: 0.2
            };
        },
        content: [
            { text: 'Certificate of Appreciation', style: 'certificateTitle' },
            { text: '\n' },
            { text: 'is awarded to', style: 'awardToLabel' },
            { text: userName, style: 'userNameStyle' },
            { text: 'for their contribution to', style: 'contributionLabel' },
            { text: ngoName, style: 'ngoNameStyle' },
            { text: '\n' },
            { text: 'in support of reforestation and environmental sustainability, helping us plant a seed for a greener future.', style: 'normalText' },
            { text: '\n\n' },
            {
                columns: [
                    { text: 'Date of Appreciation:', style: 'signatureLabel', alignment: 'left' },
                    { text: 'For Vrikshami Organization', style: 'signatureLabel', alignment: 'right' }
                ]
            },
            {
                columns: [
                    { text: new Date().toLocaleDateString(), style: 'signatureValue', alignment: 'left' },
                    { text: '_', style: 'signatureLine', alignment: 'right' }
                ],
                margin: [0, 0, 0, 20]
            },
            { text: '\n\n\n' },
            { text: 'Vrikshami - Plant a Seed, Grow a Future', style: 'footer', alignment: 'center' },
            { text: 'www.vrikshami.netlify.app', style: 'footerSmall', alignment: 'center' }
        ],
        styles: {
            certificateTitle: { fontSize: 32, bold: true, alignment: 'center', color: '#00796B', font: 'Roboto' },
            awardToLabel: { fontSize: 16, alignment: 'center', color: '#555', margin: [0, 10, 0, 5], italics: true, font: 'Roboto' },
            userNameStyle: { fontSize: 48, bold: true, alignment: 'center', color: '#347928', margin: [0, 0, 0, 10], font: 'Roboto' },
            contributionLabel: { fontSize: 14, alignment: 'center', italics: true, color: '#777', margin: [0, 5, 0, 10], font: 'Roboto' },
            ngoNameStyle: { fontSize: 18, bold: true, alignment: 'center', color: '#28a745', margin: [0, 0, 0, 20], font: 'Roboto' },
            normalText: { fontSize: 12, alignment: 'center', lineHeight: 1.5, color: '#333', font: 'Roboto' },
            signatureLabel: { fontSize: 11, italics: true, color: '#555', margin: [0, 10, 0, 0], font: 'Roboto' },
            signatureValue: { fontSize: 11, margin: [0, 5, 0, 0], font: 'Roboto' },
            signatureLine: { fontSize: 10, margin: [0, 0, 0, 0], font: 'Roboto' },
            footer: { fontSize: 14, bold: true, color: '#347928', margin: [0, 30, 0, 0], font: 'Roboto' },
            footerSmall: { fontSize: 10, color: '#777', font: 'Roboto' }
        },
        defaultStyle: {
            font: 'Roboto'
        },
        images: {
            'certificate-background': path.join(__dirname, 'public', 'certificates', 'preview.jpg')
        }
    };

    const printer = new pdfMake(fontDescriptors);
    const pdfDoc = printer.createPdfKitDocument(docDefinition);

    const pdfChunks = [];
    pdfDoc.on('data', (chunk) => {
        pdfChunks.push(chunk);
    });

    return new Promise((resolve, reject) => {
        pdfDoc.on('end', () => {
            const pdfBuffer = Buffer.concat(pdfChunks);
            const certificateFileName = `certificate-${Date.now()}.pdf`;
            const certificatePath = path.join(__dirname, 'public', 'certificates', certificateFileName);

            if (!fs.existsSync(certificatesDir)) {
                fs.mkdirSync(certificatesDir);
            }

            fs.writeFileSync(certificatePath, pdfBuffer);

            const certificateUrl = `/certificates/${certificateFileName}`;
            resolve(certificateUrl);
        });

        pdfDoc.on('error', (err) => {
            reject(err);
        });

        pdfDoc.end();
    });
}

module.exports = { generatePdfCertificate };