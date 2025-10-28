export const HTMLForPDF = `<html lang="en">
    <head>
     <style>
       body {
                font-family: 'Roboto', sans-serif;
                margin: 0;
                padding: 0;
                background-color: #f5f5f5;
            }
            .container {
                width: 800px;
                margin: 0 auto;
                background-color: #ffffff;
                padding: 20px;
            }
            .header {
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .header .logo {
                display: flex;
                align-items: center;
            }
            .header .logo img {
                width: 50px;
                margin-right: 10px;
            }
            .header .date {
                text-align: right;
                color: #6c757d;
            }
            .main-title {
                background-color: #f15a29;
                color: #ffffff;
                padding: 20px;
                margin: 20px 0;
                position: relative;
            }
            .main-title h1 {
                margin: 0;
                font-size: 24px;
            }
            .main-title p {
                margin: 5px 0 0;
                font-size: 14px;
            }
            .main-title .image {
                position: absolute;
                top: 50%;
                right: 20px;
                transform: translateY(-50%);
                width: 150px;
                height: 100px;
                overflow: hidden;
                border-radius: 10px;
            }
            .main-title .image img {
                width: 100%;
                height: auto;
            }
            .assessment-details, .letter, .footer {
                margin: 20px 0;
            }
            .assessment-details h2, .letter h2 {
                font-size: 18px;
                margin-bottom: 10px;
            }
            .assessment-details p, .letter p {
                margin: 5px 0;
            }
            .assessment-details a {
                color: #007bff;
                text-decoration: none;
            }
            .assessment-details a:hover {
                text-decoration: underline;
            }
            .letter p {
                margin: 10px 0;
            }
            .letter .signature {
                margin-top: 20px;
            }
            .letter .signature img {
                width: 100px;
                margin-top: 10px;
            }
            .info-box {
                background-color: #f8f9fa;
                padding: 15px;
                border-radius: 5px;
                margin: 10px 0;
            }
            .info-box p {
                margin: 0;
                font-size: 14px;
            }
            .footer {
                text-align: center;
                font-size: 12px;
                color: #6c757d;
            }
            .footer .page-number {
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .footer .page-number .icon {
                color: #f15a29;
            }
      </style><title>Demo HTML Document</title>
    </head>
     <body>
      <div class="container">
       <div class="header">
        <div class="logo">
         <img alt="Fire Risk Assessment Logo" height="50" src="https://storage.googleapis.com/a1aa/image/qWrzeSIzXozrISzU8SvNEcPec5e9JxEtfU7Elcganf69meZ7E.jpg" width="50"/>
         <div>
          <h1>
           Fire Risk Assessment
          </h1>
         </div>
        </div>
        <div class="date">
         <p>
          Date of assessment:
         </p>
         <p>
          <strong>
           30 September 2024
          </strong>
         </p>
        </div>
       </div>
       <div class="main-title">
        <h1>
         Wheatsheaf Inn
        </h1>
        <p>
         PAS 79-1 Commercial Fire Risk Assessment – England &amp; Wales
        </p>
        <div class="image">
         <img alt="Image of Wheatsheaf Inn" height="100" src="https://storage.googleapis.com/a1aa/image/G4G4cQF0e5Re3El1VO1X1SOawyhneb9M7Wq7YpKUrAs0pPbnA.jpg" width="150"/>
        </div>
       </div>
       <div class="assessment-details">
        <h2>
         Assessment details:
        </h2>
        <p>
         <strong>
          Address of premises:
         </strong>
        </p>
        <p>
         <a href="#">
          6 Stoney St, London SE1 9AA, United Kingdom
         </a>
        </p>
        <p>
         <strong>
          Responsible person (e.g. employer) or person having control of premises:
         </strong>
        </p>
        <p>
         Frank Dickinson
        </p>
        <p>
         <strong>
          Person(s) consulted:
         </strong>
        </p>
        <p>
         Roberto Zemlak
        </p>
        <p>
         John Smith
        </p>
        <p>
         <strong>
          Assessor:
         </strong>
        </p>
        <p>
         Richard Greggain
        </p>
        <p>
         <strong>
          Report validated by:
         </strong>
        </p>
        <p>
         Richard Greggain
        </p>
        <p>
         <strong>
          Date of previous Fire Risk Assessment:
         </strong>
        </p>
        <p>
         N/A
        </p>
        <p>
         <strong>
          Suggested date for review:
         </strong>
        </p>
        <p>
         16 October 2024
        </p>
       </div>
       <div class="letter">
        <h2>
         Dear Owner,
        </h2>
        <p>
         Thank you for inviting us to do a Fire Risk Assessment on your premises. We've kept your concerns in mind during our inspection and testing. Let’s discuss the recommendations found in this report and see what works best for you.
        </p>
        <p>
         Thanks,
        </p>
        <div class="signature">
         <p>
          <strong>
           Richard Greggain
          </strong>
         </p>
         <p>
          Assessor
         </p>
         <img alt="Signature of Richard Greggain" height="50" src="https://storage.googleapis.com/a1aa/image/MBeBN2J2HUTqMymDXK6BerR01sA2ckYfoyGpIFCGXAemTfsdC.jpg" width="100"/>
         <p>
          British Fire &amp; Security
         </p>
        </div>
       </div>
       <div class="info-box">
        <p>
         <strong>
          Fire Risk Assessment review
         </strong>
        </p>
        <p>
         This Fire Risk Assessment should be reviewed by a competent person by the date indicated above or at such earlier time as there is reason to suspect that it is no longer valid or there has been significant change in the matters to which it relates or if a fire occurs.
        </p>
       </div>
       <div class="info-box">
        <p>
         <strong>
          Report Compliance
         </strong>
        </p>
        <p>
         This report is intended to assist you in compliance with Article 9 of the Regulatory Reform (Fire Safety) Order 2005 which requires that a fire risk assessment be carried out.
        </p>
       </div>
       <div class="footer">
        <p>
         Fire Risk Assessment completed by: British Fire And Security – 07857 126159
        </p>
        <div class="page-number">
         <p>
          01
         </p>
         <i class="fas fa-fire icon">
         </i>
        </div>
       </div>
      </div>
    </body>
</html>`;
