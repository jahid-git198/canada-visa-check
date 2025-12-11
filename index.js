 document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('visaCheckForm');
    const resultArea = document.getElementById('resultArea');
    
    // Hide the result area initially
    resultArea.style.display = 'none';
    
    // --- Mock Data and Local Storage Initialization ---
    const FIXED_STATUS_KEY = 'fixedVisaStatusCheck';
    const APPOINTMENT_PDF_LINK = 'Appointment MD RIAMOL ISLAM.pdf'; 
    
    // Appointment Details as provided by you (for display)
    const APPOINTMENT_DETAILS = {
        name: "MD RIAMOL ISLAM",
        ref_num: "DUBA31062564901671/",
        date_time: "2025-12-15 11.30",
        type: "PASSPORT SUBMISSION",
        location: "Canada Visa Application Center- Dubai, Wafi Mall, Level 3, Falcon Phase 2, Umm Hurair 2"
    };

    // Check if the mock status is already in local storage
    if (localStorage.getItem(FIXED_STATUS_KEY) === null) {
        localStorage.setItem(FIXED_STATUS_KEY, 'Application Received. Status: Pending Review.');
    }

    // --- Back Button Functionality ---
    const goBackToForm = () => {
        form.style.display = 'block'; // Show the form
        resultArea.style.display = 'none'; // Hide the result
    };

    // --- Function to generate the PDF-mimic HTML ---
    const getPDFMimicHTML = (details, pdfLink, currentStatus) => {
        // Inline styles used to closely mimic the look and table structure of the PDF snippet.
        return `
            <div style="border: 2px solid #002868; padding: 15px; margin-top: 15px; background-color: #ffffff; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
                <p style="font-size: 10pt; line-height: 1.5; text-align: right;">
                    <strong>Date:</strong> 2025-12-15
                </p>
                <p style="font-size: 14pt; font-weight: bold; margin-top: 5px; color: #002868; text-align: center;">
                    Canada Visa Application Center- Dubai
                </p>
                <p style="font-size: 16pt; font-weight: bold; color: #bf0a30; text-align: center; border-bottom: 2px solid #bf0a30; padding-bottom: 5px;">
                    Appointment Letter
                </p>

                <h4 style="margin-top: 20px; background-color: #f0f0f0; padding: 5px; border-top: 1px solid #000; border-bottom: 1px solid #000; font-size: 11pt; color: #333;">
                    Appointment Details:
                </h4>

                <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px; font-size: 10pt;">
                    <thead>
                        <tr style="background-color: #e9e9e9;">
                            <th style="border: 1px solid #000; padding: 5px; text-align: left; font-size: 9pt;">Applicant Name</th>
                            <th style="border: 1px solid #000; padding: 5px; text-align: left; font-size: 9pt;">Reference Number</th>
                            <th style="border: 1px solid #000; padding: 5px; text-align: left; font-size: 9pt;">Appointment Date & Time</th>
                            <th style="border: 1px solid #000; padding: 5px; text-align: left; font-size: 9pt;">Appointment Type</th>
                            <th style="border: 1px solid #000; padding: 5px; text-align: left; font-size: 9pt;">IRCC No.</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="border: 1px solid #000; padding: 5px;">${details.name}</td>
                            <td style="border: 1px solid #000; padding: 5px;">${details.ref_num}</td>
                            <td style="border: 1px solid #000; padding: 5px;">${details.date_time}</td>
                            <td style="border: 1px solid #000; padding: 5px;">${details.type}</td>
                            <td style="border: 1px solid #000; padding: 5px;">&nbsp;</td> 
                        </tr>
                    </tbody>
                </table>

                <p style="font-size: 10pt;"><strong>Canada Visa Application Center- Dubai</strong></p>
                <p style="font-size: 10pt; margin-top: 3px;">Wafi Mall, Level 3, Falcon Phase 2, Umm Hurair 2</p>
                <p style="font-size: 10pt; margin-top: 3px;">Dubai, United Arab Emirates, 114100.</p>
                
                <h4 style="margin-top: 20px; color: #002868; font-size: 11pt;">Important Note: (সংক্ষিপ্তসার)</h4>
                <ul style="font-size: 9pt; margin-left: 15px;">
                    <li>Applicants who have booked appointment to submit Passport/Document must come with Original Passport and Passport Request Letter.</li>
                    <li>For full details and instructions, please download the original document.</li>
                </ul>

                <p style="margin-top: 25px; text-align: center; font-size: 10pt; border-top: 1px dashed #ccc; padding-top: 10px;">
                    *** মূল PDF ফাইলটি ডাউনলোড করতে <a href="${pdfLink}" target="_blank" style="color: #bf0a30; font-weight: bold;">এখানে ক্লিক করুন</a> ***
                </p>
            </div>
            <p style="margin-top: 20px;">
                <button id="backButton" type="button" class="nav-button" style="background-color: #002868; color: white; padding: 10px 15px;">
                    ← Back to Check Form
                </button>
            </p>
        `;
    };

    // --- Form Submission Logic ---
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const caseNumberInput = document.getElementById('immigrantVisaCaseNumber').value.trim() || 'N/A';
        
        const status = localStorage.getItem(FIXED_STATUS_KEY) || 'Status Not Found.';
        
        let newStatus;
        let resultHTML;
        
        form.style.display = 'none'; // Hide the form after submission
        resultArea.style.display = 'block'; // Show the result area

        if (status.includes('Pending Review')) {
            // First check: Update status to ISSUED
            newStatus = 'Status: ISSUED. Your visa has been processed.';
            
            // Local storage-এ স্ট্যাটাস আপডেট করা হলো
            localStorage.setItem(FIXED_STATUS_KEY, newStatus); 

        } else if (status.includes('ISSUED')) {
            // Subsequent checks: Status is already ISSUED
            newStatus = status;
        } else {
             newStatus = 'Status: Error retrieving data.';
        }
        
        // **ফলাফল দেখানো:**
        const statusDisplay = newStatus.includes('ISSUED') ? `<p style="color: green; font-weight: bold; font-size: 1.2em; border-bottom: 2px solid #ccc; padding-bottom: 10px;">Status: ${newStatus}</p>` : `<p style="color: red; font-weight: bold; font-size: 1.2em; border-bottom: 2px solid #ccc; padding-bottom: 10px;">Status: ${newStatus}</p>`;

        const pdfMimicBlock = getPDFMimicHTML(APPOINTMENT_DETAILS, APPOINTMENT_PDF_LINK, newStatus);
        
        // U.S. Visa Check স্টাইল Header + PDF Mimic Block
        resultArea.innerHTML = `
            <h2 style="color: #002868;">Case Number: ${caseNumberInput}</h2>
            ${statusDisplay}
            ${pdfMimicBlock}
        `;

        // **Back Button Listener:** document.getElementById('backButton').addEventListener('click', goBackToForm);

        // Form inputs are reset
        form.reset();
    });

    // Handle the fixed BACK button in the top navbar (optional)
    document.querySelector('.nav-button').addEventListener('click', (e) => {
        e.preventDefault();
        goBackToForm();
    });
});