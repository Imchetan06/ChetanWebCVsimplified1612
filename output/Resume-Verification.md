# Résumé verification for Chetan Sharma

16 December 2026

**36 of 36 text checks passed in every reader.** A separate test of automatic form filling recovered 8 of 9 employment fields from the new PDF. The previous PDF returned 3 of 9. These counts describe local tests. No employer system or target job description was used, so they do not predict a hiring decision or a job-match score.

## Which file to send

Use the PDF for sharing and the editable Word version when a portal requests DOCX or you want to tailor the résumé. Keep this note for your own use. Both files include the phone number and email from the previous résumé. The links point to email, LinkedIn and the portfolio. The new files omit the previous Drive links.

## Automatic form filling

I ran the same [OpenResume parser](https://github.com/xitanggg/open-resume/tree/4f8255a2c763479837f69f1dccf2a3338730cd79/src/app/lib/parse-resume-from-pdf) locally on both PDFs. Each of the three jobs had three checks. The employer, official title and employment range had to appear in their own fields in the right job. Date ranges were checked against what each file actually printed, allowing for spaces around the hyphen.

| Field | Previous PDF | New PDF |
| --- | ---: | ---: |
| Employer alone | 0/3 | 3/3 |
| Job title alone | 0/3 | 2/3 |
| Date range | 3/3 | 3/3 |
| **Total** | **3/9** | **8/9** |

The previous layout combined company and title in the employer field. The new layout separates them. OpenResume also returned both qualifications, Shoolini University and the diploma year. Its rules do not recognise "Inspector" as a job-title keyword or "Polytechnic" as a school keyword. The résumé retains the official wording.

**After uploading, check the application form.** This parser left the Suzuki job title and diploma institution blank. Confirm that the form shows Junior Inspector, Government Polytechnic Hamirpur and the BBA as in progress. Check India and the +91 phone prefix because the parser kept the city, state and ten-digit number only. It kept LinkedIn in its single profile URL field. The portfolio address and both certifications remain in the document text.

## Text and layout checks

| Format | Local readers | Checks per reader |
| --- | --- | ---: |
| PDF | pypdf, pdfplumber, PDFium, PDF.js | 36/36 |
| DOCX | python-docx, Mammoth | 36/36 |

The 36 checks covered seven identity and contact items, the experience total, three complete employment records, seven details about professional work and recognition, fourteen skill and project details, two qualifications with institutions and status or year, and two certificates with issuers and dates. The entire text also matched the Word source in reading order after normalising Unicode, spaces, bullet markers and spacing around hyphens.

Microsoft Word rendered one A4 page. I visually checked the exported page and verified embedded PDF fonts, selectable text, PDF structure tags and all three link destinations in both formats. No résumé was uploaded to a scoring service.

## Employment dates

| Employer | Confirmed period |
| --- | --- |
| Metso India Pvt. Ltd. | Jan 2025 - Present |
| Strategic Learning Solutions | Oct 2023 - Jan 2025 |
| Suzuki Motorcycle India Pvt. Ltd. | Dec 2020 - Oct 2023 |

The new résumé uses the months you confirmed. The portfolio and its original download still give 2024 as the end of Strategic Learning Solutions. Align that entry with January 2025 when you update the portfolio. The original download remains unchanged.

