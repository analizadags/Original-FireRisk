import { GeneratePDFConfiguration } from "./../../../node_modules/react-native-pspdfkit/types/index.d";
import { useNavigation } from "@react-navigation/native";
import { questionsCommercial } from "@src/consts/questionsCommercial";
import { useHiddenBottomTab } from "@src/hooks/useHiddenBottomTab";
import { QuestionStackProp } from "@src/navigation/QuestionStack.type";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import { IAssessment } from "@src/store/slice/assessment.types";
import {
  selectCurrentAssessment,
  selectPremises,
} from "@src/store/slice/assessmentSlice";
import { useCallback, useState } from "react";
import {
  Alert,
  PermissionsAndroid,
  NativeModules,
  Platform,
  Rationale,
} from "react-native";
import { HTMLForPDF } from "@src/consts/HTMLForPDF";
import { setPdfFilePath } from "@src/store/slice/pdfSlice";
import { formatDate } from "@src/utils/formatDate";
const Processor = NativeModules.RNProcessor;

export const useData = () => {
  const navigation = useNavigation<QuestionStackProp["navigation"]>();

  const dispatch = useAppDispatch();
  const currentPremises = useAppSelector(selectPremises);
  const currentAssessment = useAppSelector(
    selectCurrentAssessment
  ) as IAssessment;

  const [visibleModalSubmit, setVisibleModalSubmit] = useState<boolean>(false);

  const questionTypeList = questionsCommercial.map((question) => question.type);

  const isPermitted = async () => {
    if (Platform.OS === "android") {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: "External Storage Write Permission",
            message: "App needs access to Storage data",
          } as Rationale
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err: any) {
        Alert.alert("Write permission err", err);
        return false;
      }
    } else {
      return true;
    }
  };
  const createPDF = () => {
    async () => {
      // Define your configuration.
      const configuration = {
        name: "pdf1",
        documentPath: `PDF/pdf1`,
        override: true, // true|false - If `true`, this will override the existing file with the same name.
      };
      let htmlString = `
<html lang="en">
<body>
    <div class="container">
        <div class="header">
            <div class="logo">
                <svg width="101" height="128" viewBox="0 0 101 128" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M16.1378 41.4457C11.0927 46.065 7.05519 51.6757 4.27775 57.9268C1.43076 64.3218 0.000106442 71.1031 0.000106442 78.0847C-0.0137975 84.7721 1.33458 91.3923 3.96301 97.5415C6.49526 103.479 10.1291 108.829 14.7644 113.407C17.3218 115.952 20.1415 118.205 23.1712 120.132L26.3128 84.0783C26.4345 82.6872 26.9813 81.3674 27.879 80.2978C28.7768 79.2283 29.9819 78.461 31.3308 78.1L44.0942 74.68L48.9019 66.3532L71.4543 79.3734L66.6457 87.697L70.0656 100.46C70.4274 101.809 70.3654 103.236 69.888 104.548C69.4105 105.86 68.5409 106.994 67.397 107.795L40.0209 126.952C43.3952 127.649 46.8484 128 50.359 128C57.1545 128 63.7355 126.684 69.9445 124.08C75.939 121.576 81.3182 117.971 85.9535 113.393C90.5451 108.852 94.2131 103.464 96.7549 97.5272C99.3873 91.3611 100.718 84.823 100.718 78.0704C100.714 70.4115 98.9413 62.857 95.5389 55.9954C92.128 49.1932 87.2224 43.2507 81.1894 38.6131C78.6845 36.676 76.405 34.4637 74.3939 32.0178C71.5039 28.4984 69.2435 24.5784 67.6698 20.358C66.3822 16.9101 65.8386 12.7612 66.0532 8.06869L66.3679 1.20158C66.4108 0.300266 65.4237 -0.300606 64.6511 0.157202L58.7426 3.63368C50.6451 8.41205 44.1642 15.2649 39.5003 24.049C33.8636 34.6215 31.2884 44.3357 31.8177 52.9482C31.8321 53.2057 31.7319 53.4632 31.5316 53.6349C31.317 53.8352 31.0738 53.8638 30.9164 53.8495C30.7591 53.8352 30.5302 53.7779 30.3299 53.5633C27.3112 50.2013 25.1795 46.7821 24.0207 43.4343L22.1609 38.098C22.0968 37.9197 21.9899 37.7599 21.8497 37.6326C21.7094 37.5052 21.5401 37.4142 21.3564 37.3676C21.1728 37.321 20.9805 37.3202 20.7965 37.3652C20.6125 37.4102 20.4424 37.4998 20.301 37.6259L16.1378 41.4457ZM52.5236 62.0764L73.3515 74.101L78.4493 65.2669L57.6214 53.2423L52.5236 62.0764Z"
                        fill="url(#paint0_linear_4412_98978)" />
                    <path
                        d="M33.8508 125.263L47.3052 101.96C47.3451 101.951 47.386 101.946 47.427 101.941C47.4748 101.936 47.5225 101.93 47.5685 101.918C48.5432 101.657 49.4185 101.112 50.0838 100.354C50.7491 99.595 51.1745 98.6562 51.3062 97.6558C51.4379 96.6554 51.2701 95.6384 50.8238 94.7335C50.3775 93.8285 49.6729 93.0762 48.799 92.5717C47.9252 92.0672 46.9213 91.8332 45.9145 91.8992C44.9076 91.9652 43.9429 92.3283 43.1424 92.9425C42.3418 93.5568 41.7414 94.3946 41.4171 95.3501C41.0927 96.3055 41.059 97.3357 41.3201 98.3103C41.3325 98.3563 41.3515 98.4005 41.3704 98.4447C41.3867 98.4826 41.403 98.5205 41.4151 98.5596L27.5311 122.607C28.5922 123.14 29.6736 123.637 30.7734 124.094C31.7894 124.518 32.8155 124.908 33.8508 125.263Z"
                        fill="url(#paint1_linear_4412_98978)" />
                    <defs>
                        <linearGradient id="paint0_linear_4412_98978" x1="9.62308" y1="0.0662415" x2="104.835"
                            y2="98.4526" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#EE7325" />
                            <stop offset="1" stop-color="#EB3D1F" />
                        </linearGradient>
                        <linearGradient id="paint1_linear_4412_98978" x1="9.62308" y1="0.0662415" x2="104.835"
                            y2="98.4526" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#EE7325" />
                            <stop offset="1" stop-color="#EB3D1F" />
                        </linearGradient>
                    </defs>
                </svg>
                <h1>Fire Risk</br>Assessment</h1>
            </div>
            <div class="date">
                <div class="nameBlock">
                    <p class="assessment-date">Date of assessment:</p>
                    <p><strong>${formatDate(
                      new Date(
                        currentAssessment.premises.dateFireRiskAssessment
                      )
                    )}</strong></p>
                </div>
            </div>
        </div>
        <div class="main-title">
            <div class="nameBlock">
                <h5>
                    ASSESSMENT NAME
                </h5>
                <h3>${currentAssessment.premises.namePremises}</h3>
            </div>
            <p>PAS 79-1 Commercial Fire Risk Assessment – England & Wales</p>

            <div class="image">

                 <svg width="420" height="280" viewBox="0 0 628 391" fill="none" xmlns="http://www.w3.org/2000/svg"
                    xmlns:xlink="http://www.w3.org/1999/xlink">
                    <rect y="-17" width="695" height="464" fill="url(#pattern0_4325_77448)" />
                    <defs>
                        <pattern id="pattern0_4325_77448" patternContentUnits="objectBoundingBox" width="1" height="1">
                            <use xlink:href="#image0_4325_77448"
                                transform="matrix(0.000667626 0 0 0.001 -0.000719424 0)" />
                        </pattern>

                    </defs>
                </svg> 
                <img alt="Signature of Richard Greggain" height="20"
                    src="https://storage.googleapis.com/a1aa/image/MBeBN2J2HUTqMymDXK6BerR01sA2ckYfoyGpIFCGXAemTfsdC.jpg"
                    width="100" />

            </div>
        </div>
        <div class="deteils-block ">h
            <div class="assessment-details">
                <h2>Assessment details:</h2>
                <p><strong>Address of premises:</strong></p>
                <p><a href="#">${currentAssessment.premises.address}, ${
        currentAssessment.country.name
      }</a></p>
                <p><strong>Responsible person (e.g. employer) or person having control of premises:</strong></p>
                <p>${currentAssessment.premises.responsiblePerson} </p>
                <p><strong>Person(s) consulted:</strong></p>
                <p>${currentAssessment.premises.personsConsulted} </p>
                <p><strong>Assessor:</strong></p>
                <p>${currentAssessment.premises.assessor} </p>
                <p><strong>Report validated by:</strong></p>
                <p>${currentAssessment.premises.reportValidatedBy} </p>
                <p><strong>Date of previous Fire Risk Assessment:</strong></p>
                <p>${formatDate(
                  new Date(
                    currentAssessment.premises.datePreviousFireRiskAssessment
                  )
                )} </p>
                <p><strong>Suggested date for review:</strong></p>
                <p>${formatDate(
                  new Date(currentAssessment.premises.dateFireRiskAssessment)
                )} </p>
            </div>
            <div class="assessment-details">

                <h2>Dear Owner,</h2>
                <p>Thank you for inviting us to do a Fire Risk Assessment on your premises. We've kept your concerns in
                    mind
                    during our inspection and testing. Let’s discuss the recommendations found in this report and see
                    what
                    works best for you.</p>
                <p>Thanks,</p>
                <div class="signature">
                    <p><strong>Richard Greggain</strong></p>
                    <p>Assessor</p>
                    <img alt="Signature of Richard Greggain" height="50"
                        src="https://storage.googleapis.com/a1aa/image/MBeBN2J2HUTqMymDXK6BerR01sA2ckYfoyGpIFCGXAemTfsdC.jpg"
                        width="100" />
                    <p>British Fire & Security</p>
                </div>

                <div class="info-box">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_4325_77573)">
                            <path fill-rule="evenodd" clip-rule="evenodd"
                                d="M20.3123 0C21.022 0.30625 21.2944 0.84375 21.26 1.6125C21.2327 2.22502 21.2384 2.83887 21.2442 3.4529V3.45299C21.2473 3.77612 21.2503 4.1009 21.2485 4.42396C21.2443 5.20417 20.6932 5.78021 19.9793 5.76562C19.2738 5.75104 18.755 5.18854 18.7509 4.42188C18.749 4.09653 18.752 3.77106 18.755 3.44563V3.44534V3.44504V3.44475V3.44446V3.44416V3.44387V3.44357V3.44328V3.44298V3.44269C18.7606 2.83191 18.7663 2.2197 18.7404 1.61042C18.7081 0.84375 18.9721 0.302083 19.6871 0H20.3123ZM17.0509 39.7995L17.0509 39.7995C16.7127 39.6547 16.3746 39.5098 16.0904 39.2938C15.3671 38.7428 15.0853 37.9147 15.0226 37.0345C14.9902 36.5804 14.9981 36.1238 15.0061 35.659V35.6589C15.0096 35.4499 15.0133 35.239 15.0133 35.0261H25.0393C25.0255 35.3126 25.0216 35.6005 25.0177 35.8882C25.0088 36.5357 25 37.182 24.8786 37.8074C24.6646 38.9095 23.8787 39.5959 22.7932 39.9115C22.6943 39.9406 22.5964 39.9708 22.4986 40.0009L22.4979 40.0011H17.4973L17.4994 40.0001C17.3533 39.9291 17.2022 39.8643 17.0513 39.7997L17.0512 39.7997L17.0511 39.7996L17.0509 39.7995ZM40.0003 20.3126C39.6934 21.0209 39.1569 21.2938 38.3877 21.2594C37.7756 21.2329 37.1617 21.2384 36.5477 21.2439C36.2237 21.2469 35.8997 21.2498 35.5759 21.248C34.8108 21.2438 34.2472 20.723 34.2336 20.0178C34.2201 19.2969 34.7889 18.7553 35.5748 18.7511C35.898 18.7493 36.2215 18.7525 36.5448 18.7556C37.159 18.7616 37.7733 18.7676 38.3867 18.7397C39.1569 18.7053 39.6913 18.9813 39.9992 19.6876L40.0003 20.3126ZM25.0708 32.4812H14.8839C14.6627 31.4156 14.2253 30.4718 13.4394 29.7187C13.2869 29.5728 13.1229 29.4393 12.9591 29.306L12.9589 29.3058C12.8806 29.2421 12.8024 29.1785 12.7255 29.1135C9.05572 26.0062 7.59554 22.0479 8.65284 17.3843C9.70492 12.7447 12.7224 9.7739 17.3565 8.65203C24.2598 6.98224 31.0273 11.8999 31.6097 18.9812C31.9416 23.0156 30.494 26.3791 27.4014 29.002C26.4203 29.8343 25.577 30.7437 25.2033 32.0083C25.1777 32.0953 25.1535 32.183 25.1281 32.2753L25.1279 32.2761L25.1275 32.2773L25.1273 32.2781L25.127 32.2792L25.1265 32.2811L25.1264 32.2815C25.1088 32.3452 25.0904 32.4118 25.0708 32.4812ZM2.88803 21.2501C2.71979 21.2501 2.5511 21.2507 2.38272 21.2513H2.38258H2.38244H2.38229H2.38215H2.38201H2.38187H2.38173C2.0168 21.2527 1.65157 21.254 1.28695 21.249C0.554246 21.2376 0.00419881 20.7011 2.38768e-05 20.0074C-0.00415105 19.3084 0.539634 18.7595 1.2692 18.7522C2.3359 18.7418 3.40364 18.7438 4.47137 18.7522C5.20303 18.7574 5.7583 19.3001 5.76351 19.9907C5.76978 20.6793 5.21451 21.2334 4.48807 21.247C4.11701 21.2535 3.74498 21.2519 3.37361 21.2504C3.25376 21.2499 3.1345 21.25 3.01501 21.25H3.01493H3.01484H3.01476H3.01467H3.01459H3.0145L2.88803 21.2501ZM6.90556 5.47607C6.95024 5.50037 7.00797 5.52593 7.07301 5.55471L7.07302 5.55472C7.24498 5.63083 7.46805 5.72957 7.63617 5.88753C8.4018 6.60652 9.13809 7.35883 9.87293 8.10967L9.90733 8.14482C10.4282 8.67607 10.4292 9.43337 9.93134 9.9292C9.43035 10.4292 8.67886 10.4302 8.1476 9.90941C7.37628 9.15316 6.61227 8.38857 5.85661 7.6167C5.47356 7.22503 5.38797 6.75212 5.60089 6.24795C5.80859 5.75524 6.21147 5.52399 6.90556 5.47607ZM31.0753 10.3155C31.1198 10.2953 31.1755 10.2759 31.2381 10.2545C31.3971 10.2003 31.5951 10.1328 31.7329 10.002C32.5825 9.19575 33.4174 8.37179 34.2201 7.51971C34.6626 7.04992 34.5906 6.30721 34.1366 5.85617C33.6825 5.40512 32.9384 5.34158 32.4718 5.78429C31.6222 6.59054 30.7945 7.42075 29.9888 8.27075C29.6391 8.64054 29.6089 9.11658 29.8301 9.58429C30.0523 10.0528 30.4475 10.2664 31.0753 10.3155ZM34.5196 33.1136C34.4831 33.7584 34.267 34.1521 33.8005 34.3771C33.335 34.6021 32.857 34.574 32.4875 34.224C31.6368 33.4198 30.806 32.5907 30.0003 31.7417C29.5546 31.2719 29.613 30.5344 30.0629 30.0761C30.5232 29.6063 31.2747 29.548 31.7569 30.0073C32.596 30.8053 33.4133 31.6282 34.2096 32.4688C34.3424 32.6089 34.4112 32.8095 34.4641 32.9638C34.484 33.0218 34.5017 33.0743 34.5196 33.1136ZM10.3144 31.0947C10.2916 31.1392 10.2684 31.1969 10.2423 31.2616C10.1738 31.4315 10.0856 31.6504 9.93444 31.8103C9.18609 32.6072 8.40537 33.3739 7.62153 34.1364C7.09236 34.6509 6.33252 34.6301 5.83988 34.1187C5.36603 33.627 5.37124 32.8759 5.87432 32.3624C6.63103 31.5905 7.39608 30.828 8.16636 30.0707C8.55672 29.6874 9.02848 29.5937 9.53469 29.8051C10.0273 30.0114 10.2622 30.4124 10.3144 31.0947ZM18.7788 12.157L19.7037 12.7287C20.8775 13.444 21.7792 14.5513 22.2597 15.8674C22.5043 15.4733 22.5811 15.2743 22.657 15.0773C22.6959 14.9765 22.7346 14.8762 22.7955 14.7505C23.835 15.822 24.787 16.9275 25.5167 18.2588C26.1392 19.3954 26.6669 20.7614 26.6669 22.0866C26.6669 23.5094 26.3726 24.8459 25.5336 25.8841C24.6872 26.9314 23.3842 27.5576 21.6093 27.7613L20.8973 27.8431C21.5278 27.497 21.9851 26.873 22.2626 26.0795C22.5672 25.2064 22.4424 24.3265 21.9704 23.5352C21.8377 23.3136 21.6932 23.1049 21.5504 22.8987L21.5381 22.8809C21.232 22.441 20.931 22.0078 20.7571 21.4687L20.462 20.5562L19.6714 21.0651C18.1034 22.0767 17.2872 23.1732 17.0479 24.3439C16.8056 25.535 17.5 27.129 18.582 27.8113L18.1445 27.7613C16.2536 27.544 14.3906 26.2415 13.6565 24.3393C12.8894 22.3516 13.4319 19.9436 15.9093 17.7279C17.1749 16.5966 18.3222 14.9868 18.6026 13.2542L18.7788 12.157Z"
                                fill="#EE7325" />
                        </g>
                        <defs>
                            <clipPath id="clip0_4325_77573">
                                <rect width="40" height="40" fill="white" />
                            </clipPath>
                        </defs>
                    </svg>

                    <div>
                        <p><strong>Fire Risk Assessment review</strong></p>
                        <p>This Fire Risk Assessment should be reviewed by a competent person by the date indicated
                            above or
                            at
                            such earlier time as there is reason to suspect that it is no longer valid or there has been
                            significant change in the matters to which it relates or if a fire occurs.</p>
                    </div>
                </div>
                <div class="info-box">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd"
                            d="M19.8614 3.33325V14.1666C19.8614 14.8296 20.1221 15.4655 20.586 15.9344C21.05 16.4032 21.6793 16.6666 22.3354 16.6666H33.0559V33.3333C33.0559 34.2173 32.7083 35.0652 32.0897 35.6903C31.4711 36.3154 30.6321 36.6666 29.7573 36.6666H9.9656C9.09076 36.6666 8.25174 36.3154 7.63313 35.6903C7.01452 35.0652 6.66699 34.2173 6.66699 33.3333V6.66659C6.66699 5.78253 7.01452 4.93468 7.63313 4.30956C8.25174 3.68444 9.09076 3.33325 9.9656 3.33325H19.8614ZM23.16 3.40492C23.7849 3.53884 24.3579 3.85324 24.8094 4.30992L32.0894 11.6666C32.5413 12.1228 32.8524 12.7018 32.985 13.3333H23.16V3.40492ZM11.5142 22.6513C11.5142 21.8145 12.1925 21.1361 13.0293 21.1361H18.3323C19.1691 21.1361 19.8475 21.8145 19.8475 22.6513C19.8475 23.4881 19.1691 24.1664 18.3323 24.1664H13.0293C12.1925 24.1664 11.5142 23.4881 11.5142 22.6513ZM13.0293 26.136C12.1925 26.136 11.5142 26.8143 11.5142 27.6511C11.5142 28.4879 12.1925 29.1663 13.0293 29.1663H23.3323C24.1691 29.1663 24.8475 28.4879 24.8475 27.6511C24.8475 26.8143 24.1691 26.136 23.3323 26.136H13.0293Z"
                            fill="#EE7325" />
                    </svg>

                    <div>
                        <p><strong>Report Compliance</strong></p>
                        <p>This report is intended to assist you in compliance with Article 9 of the Regulatory Reform
                            (Fire
                            Safety) Order 2005 which requires that a fire risk assessment be carried out.</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="footer">
            <p>Fire Risk Assessment completed by: British Fire And Security – 07857 126159</p>
            <div class="page-number">
                <div class="page-number-icon">

                    <svg width="38" height="48" viewBox="0 0 38 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M1.60452 21.7226C2.64606 19.3784 4.16014 17.2744 6.05205 15.5422L7.61324 14.1097C7.66625 14.0624 7.73005 14.0288 7.79906 14.012C7.86806 13.9951 7.94016 13.9954 8.00902 14.0129C8.07788 14.0303 8.14139 14.0644 8.19399 14.1122C8.24659 14.16 8.28666 14.2199 8.31068 14.2868L9.00813 16.2879C9.44268 17.5433 10.2421 18.8255 11.3741 20.0863C11.4492 20.1667 11.535 20.1882 11.594 20.1935C11.653 20.1989 11.7442 20.1882 11.8247 20.1131C11.8998 20.0487 11.9374 19.9521 11.932 19.8556C11.7335 16.6259 12.6992 12.9831 14.813 9.01839C16.5619 5.72432 18.9923 3.15452 22.0288 1.36263L24.2445 0.0589507C24.5342 -0.112727 24.9044 0.1126 24.8883 0.450591L24.7703 3.02576C24.6898 4.78546 24.8937 6.34129 25.3765 7.63424C25.9667 9.21689 26.8143 10.6869 27.8981 12.0067C28.6522 12.9239 29.507 13.7535 30.4464 14.4799C32.7088 16.219 34.5484 18.4474 35.8274 20.9983C37.1033 23.5714 37.768 26.4043 37.7695 29.2764C37.7695 31.8086 37.2706 34.2604 36.2834 36.5727C35.3303 38.799 33.9547 40.8194 32.2329 42.5224C30.4947 44.2392 28.4775 45.5911 26.2296 46.53C23.9012 47.5064 21.4333 48 18.885 48C16.3366 48 13.8688 47.5064 11.5404 46.5354C9.298 45.602 7.25891 44.2408 5.53701 42.5278C3.79877 40.811 2.43608 38.8045 1.48649 36.5781C0.500828 34.2721 -0.00481415 31.7895 0.000400543 29.2817C0.000400543 26.6637 0.536896 24.1207 1.60452 21.7226Z"
                            fill="url(#paint0_linear_1_2)" />
                        <path
                            d="M13.3896 29C13.3896 27.624 13.6536 26.54 14.1816 25.748C14.7176 24.956 15.5776 24.56 16.7616 24.56C17.9456 24.56 18.8016 24.956 19.3296 25.748C19.8656 26.54 20.1336 27.624 20.1336 29C20.1336 30.392 19.8656 31.484 19.3296 32.276C18.8016 33.068 17.9456 33.464 16.7616 33.464C15.5776 33.464 14.7176 33.068 14.1816 32.276C13.6536 31.484 13.3896 30.392 13.3896 29ZM18.1176 29C18.1176 28.192 18.0296 27.572 17.8536 27.14C17.6776 26.7 17.3136 26.48 16.7616 26.48C16.2096 26.48 15.8456 26.7 15.6696 27.14C15.4936 27.572 15.4056 28.192 15.4056 29C15.4056 29.544 15.4376 29.996 15.5016 30.356C15.5656 30.708 15.6936 30.996 15.8856 31.22C16.0856 31.436 16.3776 31.544 16.7616 31.544C17.1456 31.544 17.4336 31.436 17.6256 31.22C17.8256 30.996 17.9576 30.708 18.0216 30.356C18.0856 29.996 18.1176 29.544 18.1176 29ZM21.0017 26.648V24.74H24.3257V33.5H22.1897V26.648H21.0017Z"
                            fill="white" />
                        <defs>
                            <linearGradient id="paint0_linear_1_2" x1="34.1609" y1="0.0248405" x2="-1.54349"
                                y2="36.9197" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#EE7325" />
                                <stop offset="1" stop-color="#EB3D1F" />
                            </linearGradient>
                        </defs>
                    </svg>

                </div>
                <i class="fas fa-fire icon"></i>
            </div>
        </div>
    </div>
    <div class="container">
        <div class="header">
            <div class="title">
                <svg width="57" height="72" viewBox="0 0 57 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M9.07753 23.3132C6.23967 25.9116 3.96854 29.0676 2.40623 32.5838C0.804802 36.181 5.98736e-05 39.9955 5.98736e-05 43.9226C-0.00776107 47.6843 0.7507 51.4081 2.22919 54.8671C3.65358 58.2068 5.69762 61.2165 8.30498 63.7917C9.74311 65.2224 11.3287 66.4895 13.0324 67.5733L14.7995 47.2938C14.8679 46.5114 15.1755 45.7689 15.6805 45.1673C16.1855 44.5657 16.8633 44.1341 17.6221 43.931L24.8015 42.0073L27.5058 37.3234L40.1916 44.6473L37.4868 49.3293L39.4104 56.5085C39.6139 57.2672 39.5791 58.07 39.3105 58.8081C39.042 59.5462 38.5528 60.1838 37.9094 60.6343L22.5104 71.4103C24.4089 71.8023 26.3518 72 28.3269 72C32.1494 72 35.8512 71.2596 39.3438 69.795C42.7157 68.3867 45.7415 66.3588 48.3488 63.7836C50.9316 61.2292 52.9949 58.1984 54.4246 54.859C55.9054 51.3906 56.6538 47.7129 56.6538 43.9146C56.6514 39.6065 55.6545 35.3571 53.7406 31.4974C51.822 27.6712 49.0626 24.3285 45.6691 21.7198C44.26 20.6302 42.9778 19.3858 41.8465 18.01C40.221 16.0303 38.9495 13.8253 38.0643 11.4514C37.34 9.51193 37.0342 7.17819 37.1549 4.53864L37.332 0.675886C37.3561 0.1689 36.8008 -0.169091 36.3663 0.088426L33.0427 2.04394C28.4879 4.73178 24.8424 8.58648 22.2189 13.5276C19.0483 19.4746 17.5997 24.9388 17.8975 29.7833C17.9055 29.9282 17.8492 30.073 17.7365 30.1696C17.6158 30.2823 17.479 30.2984 17.3905 30.2903C17.302 30.2823 17.1732 30.2501 17.0606 30.1294C15.3625 28.2382 14.1635 26.3149 13.5116 24.4318L12.4655 21.4301C12.4294 21.3299 12.3693 21.2399 12.2904 21.1683C12.2116 21.0967 12.1163 21.0455 12.013 21.0193C11.9097 20.9931 11.8016 20.9926 11.698 21.0179C11.5945 21.0433 11.4988 21.0936 11.4193 21.1646L9.07753 23.3132ZM29.543 34.9178L41.2587 41.6816L44.1262 36.7124L32.4106 29.9486L29.543 34.9178Z"
                        fill="url(#paint0_linear_5646_19333)" />
                    <path
                        d="M19.0397 70.4601L26.6077 57.3523C26.6301 57.3473 26.6532 57.3445 26.6762 57.3418C26.7031 57.3386 26.7299 57.3354 26.7558 57.3285C27.3041 57.1816 27.7964 56.8754 28.1707 56.4487C28.5449 56.022 28.7842 55.4939 28.8583 54.9312C28.9324 54.3684 28.8379 53.7964 28.5869 53.2874C28.3359 52.7783 27.9395 52.3552 27.448 52.0714C26.9564 51.7876 26.3918 51.6559 25.8254 51.6931C25.2591 51.7302 24.7164 51.9344 24.2661 52.2799C23.8158 52.6255 23.4781 53.0967 23.2956 53.6342C23.1132 54.1716 23.0942 54.7511 23.2411 55.2994C23.248 55.3252 23.2587 55.3501 23.2694 55.375C23.2786 55.3963 23.2877 55.4176 23.2945 55.4395L15.485 68.9656C16.0823 69.266 16.691 69.5454 17.31 69.8031C17.8811 70.0413 18.4578 70.2603 19.0397 70.4601Z"
                        fill="url(#paint1_linear_5646_19333)" />
                    <defs>
                        <linearGradient id="paint0_linear_5646_19333" x1="5.41298" y1="0.0372608" x2="58.9695"
                            y2="55.3796" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#EE7325" />
                            <stop offset="1" stop-color="#EB3D1F" />
                        </linearGradient>
                        <linearGradient id="paint1_linear_5646_19333" x1="5.41298" y1="0.0372608" x2="58.9695"
                            y2="55.3796" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#EE7325" />
                            <stop offset="1" stop-color="#EB3D1F" />
                        </linearGradient>
                    </defs>
                </svg>

                <h1> Fire Risk<br> Assessment</h1>
                <div class="assessment-name">
                    ASSESSMENT NAME
                    <br />
                    Wheatsheaf Inn – FRA
                </div>
                <div class="assessment-details">
                    PAS 79-1 Commercial Fire Risk Assessment – England & Wales
                </div>
            </div>

            <div class="logo">
                <img alt="British Fire & Security Logo"
                    src="https://storage.googleapis.com/a1aa/image/pgTe0PcejvrshEKvXcLgr97QP7Nxbz9OtIxHXKEMwY37zjwTA.jpg" />
            </div>
        </div>

        <div class="section-title">General Details</div>
        <table class="table">
            <tr>
                <th colspan="2"><i class="fas fa-building"></i> THE PREMISES ( CLAUSE 12 )</th>
            </tr>
            <tr>
                <th>QUESTION</th>
                <th>ANSWER</th>
            </tr>
            <tr>
                <td>1.1 Number of floors at ground level and above:</td>
                <td>4</td>
            </tr>
            <tr>
                <td>Number of floors entirely below ground level:</td>
                <td>2</td>
            </tr>
            <tr>
                <td>Floors on which car parking is provided:</td>
                <td>1</td>
            </tr>
            <tr>
                <td>1.3 Brief details of construction and layout:</td>
                <td>This is a sample answer to this question</td>
            </tr>
        </table>
        <table class="table">
            <tr>
                <th colspan="2"><i class="fas fa-users"></i> THE OCCUPANTS ( CLAUSE 12 )</th>
            </tr>
            <tr>
                <th>QUESTION</th>
                <th>ANSWER</th>
            </tr>
            <tr>
                <td>2.1 Approximate maximum number of employees at any one time:</td>
                <td>8</td>
            </tr>
            <tr>
                <td>2.2 Approximate maximum number of other occupants at any one time:</td>
                <td>20</td>
            </tr>
            <tr>
                <td>2.3 Approximate total number of persons in the building at any one time:</td>
                <td>50</td>
            </tr>
        </table>
        <table class="table">
            <tr>
                <th colspan="2"><i class="fas fa-exclamation-triangle"></i> OCCUPANTS ESPECIALLY AT RISK FROM FIRE (
                    CLAUSE 12 )</th>
            </tr>
            <tr>
                <th>QUESTION</th>
                <th>ANSWER</th>
            </tr>
            <tr>
                <td>3.1 Sleeping occupants:</td>
                <td>2</td>
            </tr>
            <tr>
                <td>3.2 Disabled employees:</td>
                <td>0</td>
            </tr>
            <tr>
                <td>3.3 Other disabled occupants:</td>
                <td>0</td>
            </tr>
        </table>
        <div class="footer">
            <p>Fire Risk Assessment completed by: British Fire And Security – 07857 126159</p>
            <div class="page-number">
                <div class="page-number-icon">
                    <svg width="38" height="48" viewBox="0 0 38 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M1.60452 21.7226C2.64606 19.3784 4.16014 17.2744 6.05205 15.5422L7.61324 14.1097C7.66625 14.0624 7.73005 14.0288 7.79906 14.012C7.86806 13.9951 7.94016 13.9954 8.00902 14.0129C8.07788 14.0303 8.14139 14.0644 8.19399 14.1122C8.24659 14.16 8.28666 14.2199 8.31068 14.2868L9.00813 16.2879C9.44268 17.5433 10.2421 18.8255 11.3741 20.0863C11.4492 20.1667 11.535 20.1882 11.594 20.1935C11.653 20.1989 11.7442 20.1882 11.8247 20.1131C11.8998 20.0487 11.9374 19.9521 11.932 19.8556C11.7335 16.6259 12.6992 12.9831 14.813 9.01839C16.5619 5.72432 18.9923 3.15452 22.0288 1.36263L24.2445 0.0589507C24.5342 -0.112727 24.9044 0.1126 24.8883 0.450591L24.7703 3.02576C24.6898 4.78546 24.8937 6.34129 25.3765 7.63424C25.9667 9.21689 26.8143 10.6869 27.8981 12.0067C28.6522 12.9239 29.507 13.7535 30.4464 14.4799C32.7088 16.219 34.5484 18.4474 35.8274 20.9983C37.1033 23.5714 37.768 26.4043 37.7695 29.2764C37.7695 31.8086 37.2706 34.2604 36.2834 36.5727C35.3303 38.799 33.9547 40.8194 32.2329 42.5224C30.4947 44.2392 28.4775 45.5911 26.2296 46.53C23.9012 47.5064 21.4333 48 18.885 48C16.3366 48 13.8688 47.5064 11.5404 46.5354C9.298 45.602 7.25891 44.2408 5.53701 42.5278C3.79877 40.811 2.43608 38.8045 1.48649 36.5781C0.500828 34.2721 -0.00481415 31.7895 0.000400543 29.2817C0.000400543 26.6637 0.536896 24.1207 1.60452 21.7226Z"
                            fill="url(#paint0_linear_1_2)" />
                        <path
                            d="M12.2177 29C12.2177 27.624 12.4817 26.54 13.0097 25.748C13.5457 24.956 14.4057 24.56 15.5897 24.56C16.7737 24.56 17.6297 24.956 18.1577 25.748C18.6937 26.54 18.9617 27.624 18.9617 29C18.9617 30.392 18.6937 31.484 18.1577 32.276C17.6297 33.068 16.7737 33.464 15.5897 33.464C14.4057 33.464 13.5457 33.068 13.0097 32.276C12.4817 31.484 12.2177 30.392 12.2177 29ZM16.9457 29C16.9457 28.192 16.8577 27.572 16.6817 27.14C16.5057 26.7 16.1417 26.48 15.5897 26.48C15.0377 26.48 14.6737 26.7 14.4977 27.14C14.3217 27.572 14.2337 28.192 14.2337 29C14.2337 29.544 14.2657 29.996 14.3297 30.356C14.3937 30.708 14.5217 30.996 14.7137 31.22C14.9137 31.436 15.2057 31.544 15.5897 31.544C15.9737 31.544 16.2617 31.436 16.4537 31.22C16.6537 30.996 16.7857 30.708 16.8497 30.356C16.9137 29.996 16.9457 29.544 16.9457 29ZM19.9739 31.856C20.2459 31.64 20.3699 31.54 20.3459 31.556C21.1299 30.908 21.7459 30.376 22.1939 29.96C22.6499 29.544 23.0339 29.108 23.3459 28.652C23.6579 28.196 23.8139 27.752 23.8139 27.32C23.8139 26.992 23.7379 26.736 23.5859 26.552C23.4339 26.368 23.2059 26.276 22.9019 26.276C22.5979 26.276 22.3579 26.392 22.1819 26.624C22.0139 26.848 21.9299 27.168 21.9299 27.584H19.9499C19.9659 26.904 20.1099 26.336 20.3819 25.88C20.6619 25.424 21.0259 25.088 21.4739 24.872C21.9299 24.656 22.4339 24.548 22.9859 24.548C23.9379 24.548 24.6539 24.792 25.1339 25.28C25.6219 25.768 25.8659 26.404 25.8659 27.188C25.8659 28.044 25.5739 28.84 24.9899 29.576C24.4059 30.304 23.6619 31.016 22.7579 31.712H25.9979V33.38H19.9739V31.856Z"
                            fill="white" />
                        <defs>
                            <linearGradient id="paint0_linear_1_2" x1="34.1609" y1="0.0248405" x2="-1.54349"
                                y2="36.9197" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#EE7325" />
                                <stop offset="1" stop-color="#EB3D1F" />
                            </linearGradient>
                        </defs>
                    </svg>


                </div>
                <i class="fas fa-fire icon"></i>
            </div>
        </div>
    </div>
    </div>
</body>
</html>`;
      try {
        let { fileURL } = await Processor.generatePDFFromHtmlString(
          configuration,
          htmlString
        );
        console.log("🚀 ~ createPDF ~ fileURL:", fileURL);
        dispatch(setPdfFilePath(fileURL));

        // Do something with the new file.
      } catch (e) {}

      // Do something with the new file by accessing it from a `fileURL` path.
    };
  };
  async function initPdf() {
    const configuration = {
      name: "Sample",
      documentPath: `PDF/pdf1`,
      override: true,
    };

    let htmlString = `
   <html lang="en">

<head>
    <title>Fire Risk Assessment</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            background-color: #f9f9f9;
            margin: 0;

            padding: 0;
        }
        .container {
            position: relative;
            flex-direction: 'row';
            height: 270mm; /* Висота формату A4 */
            width: 100%; /* Ширина залишається адаптивною */
            overflow: hidden; /* Забезпечує приховування елементів, що виходять за межі */
            margin: auto; /* Вирівнювання контейнера по центру */
            box-sizing: border-box; /* Врахування padding і border */
        }

        .header {
            width: 98.8%;
            flex-direction: row;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 3px solid #FADCC8;
            padding: 10px;
        }

        .header .title {
            display: flex;
            flex-direction: row;
            align-items: center;
            column-gap: 16px;
        }

        .header .title img {
            height: 40px;
            margin-right: 10px;
        }

        .header .title h1 {
            font-size: 24px;
            color: #333;
        }

        .header .logo img {
            height: 40px;
        }

        .header .date p {
            font-size: 14;
            font-weight: 400;
            color: #9C9C9C
        }

        .header .date strong {
            color: #0648DD;
            font-weight: 600;
            font-size: 18;
        }

        .assessment-name {
            font-size: 12px;
            color: #333;
        }

        .assessment-details {
            width: 50%;
            font-size: 14px;
            border-width: 1px;
            border-collapse: collapse;
            border-radius: 12px;
            border-color: #333;
            color: #666;
        }

        .section-title {
            font-size: 20px;
            font-weight: bold;
            color: #f36f21;
            margin-top: 20px;
            margin-bottom: 10px;
        }

        .table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 5px;
        }

        .table th,
        .table td {
            border: 1px solid #f1f1f1;
            padding: 10px;
            text-align: left;
            width: 50%;
        }

        .table th {
            background-color: #f9f9f9;
            font-weight: bold;
        }

        .table td {
            background-color: #fff;
        }

        .footer {
            position: absolute;
            align-self: center;
            bottom:-60px;
            font-size: 12px;
            color: #666;
            padding: 0 10px;
            text-align: baseline;
            flex-direction: row;
            justify-content: space-between;
            display: flex;
            align-items: center;
            position: relative;
            margin-top: 5px;
            border-top: 2px solid #FADCC8;
            padding-top: 5px;
        }

        .footer .page-number {
            color: #333;
            height: 48px;
            z-index: 2;
        }

        .footer .page-number p {
            top: -10px
        }

        .footer .page-number-icon {
            z-index: 1;
            right: 15px;
            position: absolute;

        }

        .main-title {
            background-color: #f15a29;
            align-items: start;
            color: #ffffff;
            width: 100%;
            height: 200px;
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            position: relative
        }

        .main-title h1 {
            margin: 0;
            font-size: 24px;
        }

        .main-title h5 {
            font-weight: 500;
        }

        .main-title .nameBlock {
            padding-left: 10%;
            padding-top: 5%;
        }

        .main-title p {
            position: absolute;
            left: 0px;
            bottom: 40px;
            font-weight: 600;

            margin: 5px 0 0;
            padding: 10px;
            padding-left: 80px;
            border-top-right-radius: 24px;
            border-bottom-right-radius: 24px;
            background-color: #ffffff;
            color: #333;
            font-size: 14px;
        }

        .main-title .image {
            width: 420px;
            border-radius: 10px;
        }

        .main-title .image img {
            width: 100%;
            height: auto;
        }

        .letter {
            margin: 20px 0;
        }

        .letter h2 {
            font-size: 18px;
            margin-bottom: 5px;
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
            column-gap: 16px;
            flex-direction: row;
            display: flex;
            align-items: center;
            background-color: #FCF4ED;
            padding: 15px;
            border-radius: 5px;
            margin: 10px 0;
        }

        .i .info-box p {
            margin: 0;
            font-size: 14px;
        }

        .logo {
            flex-direction: row;
            display: flex; 
            justify-content: space-between;
            align-items: center;
            column-gap: 25px;
        }

        .deteils-block {
            flex-direction: row;
            display: flex
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">
                <svg width="101" height="128" viewBox="0 0 101 128" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M16.1378 41.4457C11.0927 46.065 7.05519 51.6757 4.27775 57.9268C1.43076 64.3218 0.000106442 71.1031 0.000106442 78.0847C-0.0137975 84.7721 1.33458 91.3923 3.96301 97.5415C6.49526 103.479 10.1291 108.829 14.7644 113.407C17.3218 115.952 20.1415 118.205 23.1712 120.132L26.3128 84.0783C26.4345 82.6872 26.9813 81.3674 27.879 80.2978C28.7768 79.2283 29.9819 78.461 31.3308 78.1L44.0942 74.68L48.9019 66.3532L71.4543 79.3734L66.6457 87.697L70.0656 100.46C70.4274 101.809 70.3654 103.236 69.888 104.548C69.4105 105.86 68.5409 106.994 67.397 107.795L40.0209 126.952C43.3952 127.649 46.8484 128 50.359 128C57.1545 128 63.7355 126.684 69.9445 124.08C75.939 121.576 81.3182 117.971 85.9535 113.393C90.5451 108.852 94.2131 103.464 96.7549 97.5272C99.3873 91.3611 100.718 84.823 100.718 78.0704C100.714 70.4115 98.9413 62.857 95.5389 55.9954C92.128 49.1932 87.2224 43.2507 81.1894 38.6131C78.6845 36.676 76.405 34.4637 74.3939 32.0178C71.5039 28.4984 69.2435 24.5784 67.6698 20.358C66.3822 16.9101 65.8386 12.7612 66.0532 8.06869L66.3679 1.20158C66.4108 0.300266 65.4237 -0.300606 64.6511 0.157202L58.7426 3.63368C50.6451 8.41205 44.1642 15.2649 39.5003 24.049C33.8636 34.6215 31.2884 44.3357 31.8177 52.9482C31.8321 53.2057 31.7319 53.4632 31.5316 53.6349C31.317 53.8352 31.0738 53.8638 30.9164 53.8495C30.7591 53.8352 30.5302 53.7779 30.3299 53.5633C27.3112 50.2013 25.1795 46.7821 24.0207 43.4343L22.1609 38.098C22.0968 37.9197 21.9899 37.7599 21.8497 37.6326C21.7094 37.5052 21.5401 37.4142 21.3564 37.3676C21.1728 37.321 20.9805 37.3202 20.7965 37.3652C20.6125 37.4102 20.4424 37.4998 20.301 37.6259L16.1378 41.4457ZM52.5236 62.0764L73.3515 74.101L78.4493 65.2669L57.6214 53.2423L52.5236 62.0764Z"
                        fill="url(#paint0_linear_4412_98978)" />
                    <path
                        d="M33.8508 125.263L47.3052 101.96C47.3451 101.951 47.386 101.946 47.427 101.941C47.4748 101.936 47.5225 101.93 47.5685 101.918C48.5432 101.657 49.4185 101.112 50.0838 100.354C50.7491 99.595 51.1745 98.6562 51.3062 97.6558C51.4379 96.6554 51.2701 95.6384 50.8238 94.7335C50.3775 93.8285 49.6729 93.0762 48.799 92.5717C47.9252 92.0672 46.9213 91.8332 45.9145 91.8992C44.9076 91.9652 43.9429 92.3283 43.1424 92.9425C42.3418 93.5568 41.7414 94.3946 41.4171 95.3501C41.0927 96.3055 41.059 97.3357 41.3201 98.3103C41.3325 98.3563 41.3515 98.4005 41.3704 98.4447C41.3867 98.4826 41.403 98.5205 41.4151 98.5596L27.5311 122.607C28.5922 123.14 29.6736 123.637 30.7734 124.094C31.7894 124.518 32.8155 124.908 33.8508 125.263Z"
                        fill="url(#paint1_linear_4412_98978)" />
                    <defs>
                        <linearGradient id="paint0_linear_4412_98978" x1="9.62308" y1="0.0662415" x2="104.835"
                            y2="98.4526" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#EE7325" />
                            <stop offset="1" stop-color="#EB3D1F" />
                        </linearGradient>
                        <linearGradient id="paint1_linear_4412_98978" x1="9.62308" y1="0.0662415" x2="104.835"
                            y2="98.4526" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#EE7325" />
                            <stop offset="1" stop-color="#EB3D1F" />
                        </linearGradient>
                    </defs>
                </svg>
                <h1>Fire Risk</br>Assessment</h1>
            </div>
            <div class="date">
                <div class="nameBlock">
                    <p class="assessment-date">Date of assessment:</p>
                    <p><strong>${formatDate(
                      new Date(
                        currentAssessment.premises.dateFireRiskAssessment
                      )
                    )}</strong></p>
                </div>
            </div>
        </div>
       
        <div class="deteils-block "> 
            <div class="assessment-details">
                <h2>Assessment details:</h2>
                <p><strong>Address of premises:</strong></p>
                <p><a href="#">${currentAssessment.premises.address}, ${
      currentAssessment.country.name
    }</a></p>
                <p><strong>Responsible person (e.g. employer) or person having control of premises:</strong></p>
                <p>${currentAssessment.premises.responsiblePerson} </p>
                <p><strong>Person(s) consulted:</strong></p>
                <p>${currentAssessment.premises.personsConsulted} </p>
                <p><strong>Assessor:</strong></p>
                <p>${currentAssessment.premises.assessor} </p>
                <p><strong>Report validated by:</strong></p>
                <p>${currentAssessment.premises.reportValidatedBy} </p>
                <p><strong>Date of previous Fire Risk Assessment:</strong></p>
                <p>${formatDate(
                  new Date(
                    currentAssessment.premises.datePreviousFireRiskAssessment
                  )
                )} </p>
                <p><strong>Suggested date for review:</strong></p>
                <p>${formatDate(
                  new Date(currentAssessment.premises.dateFireRiskAssessment)
                )} </p>
            </div>
            <div class="assessment-details">
                <h2>Dear Owner,</h2>
                <p>Thank you for inviting us to do a Fire Risk Assessment on your premises. We've kept your concerns in
                    mind
                    during our inspection and testing. Let’s discuss the recommendations found in this report and see
                    what
                    works best for you.</p>
                <p>Thanks,</p>
                <div class="signature">
                    <p><strong>Richard Greggain</strong></p>
                    <p>Assessor</p>
                    <img alt="Signature of Richard Greggain" height="50"
                        src="https://storage.googleapis.com/a1aa/image/MBeBN2J2HUTqMymDXK6BerR01sA2ckYfoyGpIFCGXAemTfsdC.jpg"
                        width="100" />
                    <p>British Fire & Security</p>
                </div>
                <div class="info-box">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_4325_77573)">
                            <path fill-rule="evenodd" clip-rule="evenodd"
                                d="M20.3123 0C21.022 0.30625 21.2944 0.84375 21.26 1.6125C21.2327 2.22502 21.2384 2.83887 21.2442 3.4529V3.45299C21.2473 3.77612 21.2503 4.1009 21.2485 4.42396C21.2443 5.20417 20.6932 5.78021 19.9793 5.76562C19.2738 5.75104 18.755 5.18854 18.7509 4.42188C18.749 4.09653 18.752 3.77106 18.755 3.44563V3.44534V3.44504V3.44475V3.44446V3.44416V3.44387V3.44357V3.44328V3.44298V3.44269C18.7606 2.83191 18.7663 2.2197 18.7404 1.61042C18.7081 0.84375 18.9721 0.302083 19.6871 0H20.3123ZM17.0509 39.7995L17.0509 39.7995C16.7127 39.6547 16.3746 39.5098 16.0904 39.2938C15.3671 38.7428 15.0853 37.9147 15.0226 37.0345C14.9902 36.5804 14.9981 36.1238 15.0061 35.659V35.6589C15.0096 35.4499 15.0133 35.239 15.0133 35.0261H25.0393C25.0255 35.3126 25.0216 35.6005 25.0177 35.8882C25.0088 36.5357 25 37.182 24.8786 37.8074C24.6646 38.9095 23.8787 39.5959 22.7932 39.9115C22.6943 39.9406 22.5964 39.9708 22.4986 40.0009L22.4979 40.0011H17.4973L17.4994 40.0001C17.3533 39.9291 17.2022 39.8643 17.0513 39.7997L17.0512 39.7997L17.0511 39.7996L17.0509 39.7995ZM40.0003 20.3126C39.6934 21.0209 39.1569 21.2938 38.3877 21.2594C37.7756 21.2329 37.1617 21.2384 36.5477 21.2439C36.2237 21.2469 35.8997 21.2498 35.5759 21.248C34.8108 21.2438 34.2472 20.723 34.2336 20.0178C34.2201 19.2969 34.7889 18.7553 35.5748 18.7511C35.898 18.7493 36.2215 18.7525 36.5448 18.7556C37.159 18.7616 37.7733 18.7676 38.3867 18.7397C39.1569 18.7053 39.6913 18.9813 39.9992 19.6876L40.0003 20.3126ZM25.0708 32.4812H14.8839C14.6627 31.4156 14.2253 30.4718 13.4394 29.7187C13.2869 29.5728 13.1229 29.4393 12.9591 29.306L12.9589 29.3058C12.8806 29.2421 12.8024 29.1785 12.7255 29.1135C9.05572 26.0062 7.59554 22.0479 8.65284 17.3843C9.70492 12.7447 12.7224 9.7739 17.3565 8.65203C24.2598 6.98224 31.0273 11.8999 31.6097 18.9812C31.9416 23.0156 30.494 26.3791 27.4014 29.002C26.4203 29.8343 25.577 30.7437 25.2033 32.0083C25.1777 32.0953 25.1535 32.183 25.1281 32.2753L25.1279 32.2761L25.1275 32.2773L25.1273 32.2781L25.127 32.2792L25.1265 32.2811L25.1264 32.2815C25.1088 32.3452 25.0904 32.4118 25.0708 32.4812ZM2.88803 21.2501C2.71979 21.2501 2.5511 21.2507 2.38272 21.2513H2.38258H2.38244H2.38229H2.38215H2.38201H2.38187H2.38173C2.0168 21.2527 1.65157 21.254 1.28695 21.249C0.554246 21.2376 0.00419881 20.7011 2.38768e-05 20.0074C-0.00415105 19.3084 0.539634 18.7595 1.2692 18.7522C2.3359 18.7418 3.40364 18.7438 4.47137 18.7522C5.20303 18.7574 5.7583 19.3001 5.76351 19.9907C5.76978 20.6793 5.21451 21.2334 4.48807 21.247C4.11701 21.2535 3.74498 21.2519 3.37361 21.2504C3.25376 21.2499 3.1345 21.25 3.01501 21.25H3.01493H3.01484H3.01476H3.01467H3.01459H3.0145L2.88803 21.2501ZM6.90556 5.47607C6.95024 5.50037 7.00797 5.52593 7.07301 5.55471L7.07302 5.55472C7.24498 5.63083 7.46805 5.72957 7.63617 5.88753C8.4018 6.60652 9.13809 7.35883 9.87293 8.10967L9.90733 8.14482C10.4282 8.67607 10.4292 9.43337 9.93134 9.9292C9.43035 10.4292 8.67886 10.4302 8.1476 9.90941C7.37628 9.15316 6.61227 8.38857 5.85661 7.6167C5.47356 7.22503 5.38797 6.75212 5.60089 6.24795C5.80859 5.75524 6.21147 5.52399 6.90556 5.47607ZM31.0753 10.3155C31.1198 10.2953 31.1755 10.2759 31.2381 10.2545C31.3971 10.2003 31.5951 10.1328 31.7329 10.002C32.5825 9.19575 33.4174 8.37179 34.2201 7.51971C34.6626 7.04992 34.5906 6.30721 34.1366 5.85617C33.6825 5.40512 32.9384 5.34158 32.4718 5.78429C31.6222 6.59054 30.7945 7.42075 29.9888 8.27075C29.6391 8.64054 29.6089 9.11658 29.8301 9.58429C30.0523 10.0528 30.4475 10.2664 31.0753 10.3155ZM34.5196 33.1136C34.4831 33.7584 34.267 34.1521 33.8005 34.3771C33.335 34.6021 32.857 34.574 32.4875 34.224C31.6368 33.4198 30.806 32.5907 30.0003 31.7417C29.5546 31.2719 29.613 30.5344 30.0629 30.0761C30.5232 29.6063 31.2747 29.548 31.7569 30.0073C32.596 30.8053 33.4133 31.6282 34.2096 32.4688C34.3424 32.6089 34.4112 32.8095 34.4641 32.9638C34.484 33.0218 34.5017 33.0743 34.5196 33.1136ZM10.3144 31.0947C10.2916 31.1392 10.2684 31.1969 10.2423 31.2616C10.1738 31.4315 10.0856 31.6504 9.93444 31.8103C9.18609 32.6072 8.40537 33.3739 7.62153 34.1364C7.09236 34.6509 6.33252 34.6301 5.83988 34.1187C5.36603 33.627 5.37124 32.8759 5.87432 32.3624C6.63103 31.5905 7.39608 30.828 8.16636 30.0707C8.55672 29.6874 9.02848 29.5937 9.53469 29.8051C10.0273 30.0114 10.2622 30.4124 10.3144 31.0947ZM18.7788 12.157L19.7037 12.7287C20.8775 13.444 21.7792 14.5513 22.2597 15.8674C22.5043 15.4733 22.5811 15.2743 22.657 15.0773C22.6959 14.9765 22.7346 14.8762 22.7955 14.7505C23.835 15.822 24.787 16.9275 25.5167 18.2588C26.1392 19.3954 26.6669 20.7614 26.6669 22.0866C26.6669 23.5094 26.3726 24.8459 25.5336 25.8841C24.6872 26.9314 23.3842 27.5576 21.6093 27.7613L20.8973 27.8431C21.5278 27.497 21.9851 26.873 22.2626 26.0795C22.5672 25.2064 22.4424 24.3265 21.9704 23.5352C21.8377 23.3136 21.6932 23.1049 21.5504 22.8987L21.5381 22.8809C21.232 22.441 20.931 22.0078 20.7571 21.4687L20.462 20.5562L19.6714 21.0651C18.1034 22.0767 17.2872 23.1732 17.0479 24.3439C16.8056 25.535 17.5 27.129 18.582 27.8113L18.1445 27.7613C16.2536 27.544 14.3906 26.2415 13.6565 24.3393C12.8894 22.3516 13.4319 19.9436 15.9093 17.7279C17.1749 16.5966 18.3222 14.9868 18.6026 13.2542L18.7788 12.157Z"
                                fill="#EE7325" />
                        </g>
                        <defs>
                            <clipPath id="clip0_4325_77573">
                                <rect width="40" height="40" fill="white" />
                            </clipPath>
                        </defs>
                    </svg>
                    <div>
                        <p><strong>Fire Risk Assessment review</strong></p>
                        <p>This Fire Risk Assessment should be reviewed by a competent person by the date indicated
                            above or
                            at
                            such earlier time as there is reason to suspect that it is no longer valid or there has been
                            significant change in the matters to which it relates or if a fire occurs.</p>
                    </div>
                </div>
                <div class="info-box">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd"
                            d="M19.8614 3.33325V14.1666C19.8614 14.8296 20.1221 15.4655 20.586 15.9344C21.05 16.4032 21.6793 16.6666 22.3354 16.6666H33.0559V33.3333C33.0559 34.2173 32.7083 35.0652 32.0897 35.6903C31.4711 36.3154 30.6321 36.6666 29.7573 36.6666H9.9656C9.09076 36.6666 8.25174 36.3154 7.63313 35.6903C7.01452 35.0652 6.66699 34.2173 6.66699 33.3333V6.66659C6.66699 5.78253 7.01452 4.93468 7.63313 4.30956C8.25174 3.68444 9.09076 3.33325 9.9656 3.33325H19.8614ZM23.16 3.40492C23.7849 3.53884 24.3579 3.85324 24.8094 4.30992L32.0894 11.6666C32.5413 12.1228 32.8524 12.7018 32.985 13.3333H23.16V3.40492ZM11.5142 22.6513C11.5142 21.8145 12.1925 21.1361 13.0293 21.1361H18.3323C19.1691 21.1361 19.8475 21.8145 19.8475 22.6513C19.8475 23.4881 19.1691 24.1664 18.3323 24.1664H13.0293C12.1925 24.1664 11.5142 23.4881 11.5142 22.6513ZM13.0293 26.136C12.1925 26.136 11.5142 26.8143 11.5142 27.6511C11.5142 28.4879 12.1925 29.1663 13.0293 29.1663H23.3323C24.1691 29.1663 24.8475 28.4879 24.8475 27.6511C24.8475 26.8143 24.1691 26.136 23.3323 26.136H13.0293Z"
                            fill="#EE7325" />
                    </svg>

                    <div>
                        <p><strong>Report Compliance</strong></p>
                        <p>This report is intended to assist you in compliance with Article 9 of the Regulatory Reform
                            (Fire
                            Safety) Order 2005 which requires that a fire risk assessment be carried out.</p>
                    </div>
                </div>
            </div>
        </div>
        <div class="footer">
            <p>Fire Risk Assessment completed by: British Fire And Security – 07857 126159</p>
            <div class="page-number">
                <div class="page-number-icon">

                    <svg width="38" height="48" viewBox="0 0 38 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M1.60452 21.7226C2.64606 19.3784 4.16014 17.2744 6.05205 15.5422L7.61324 14.1097C7.66625 14.0624 7.73005 14.0288 7.79906 14.012C7.86806 13.9951 7.94016 13.9954 8.00902 14.0129C8.07788 14.0303 8.14139 14.0644 8.19399 14.1122C8.24659 14.16 8.28666 14.2199 8.31068 14.2868L9.00813 16.2879C9.44268 17.5433 10.2421 18.8255 11.3741 20.0863C11.4492 20.1667 11.535 20.1882 11.594 20.1935C11.653 20.1989 11.7442 20.1882 11.8247 20.1131C11.8998 20.0487 11.9374 19.9521 11.932 19.8556C11.7335 16.6259 12.6992 12.9831 14.813 9.01839C16.5619 5.72432 18.9923 3.15452 22.0288 1.36263L24.2445 0.0589507C24.5342 -0.112727 24.9044 0.1126 24.8883 0.450591L24.7703 3.02576C24.6898 4.78546 24.8937 6.34129 25.3765 7.63424C25.9667 9.21689 26.8143 10.6869 27.8981 12.0067C28.6522 12.9239 29.507 13.7535 30.4464 14.4799C32.7088 16.219 34.5484 18.4474 35.8274 20.9983C37.1033 23.5714 37.768 26.4043 37.7695 29.2764C37.7695 31.8086 37.2706 34.2604 36.2834 36.5727C35.3303 38.799 33.9547 40.8194 32.2329 42.5224C30.4947 44.2392 28.4775 45.5911 26.2296 46.53C23.9012 47.5064 21.4333 48 18.885 48C16.3366 48 13.8688 47.5064 11.5404 46.5354C9.298 45.602 7.25891 44.2408 5.53701 42.5278C3.79877 40.811 2.43608 38.8045 1.48649 36.5781C0.500828 34.2721 -0.00481415 31.7895 0.000400543 29.2817C0.000400543 26.6637 0.536896 24.1207 1.60452 21.7226Z"
                            fill="url(#paint0_linear_1_2)" />
                        <path
                            d="M13.3896 29C13.3896 27.624 13.6536 26.54 14.1816 25.748C14.7176 24.956 15.5776 24.56 16.7616 24.56C17.9456 24.56 18.8016 24.956 19.3296 25.748C19.8656 26.54 20.1336 27.624 20.1336 29C20.1336 30.392 19.8656 31.484 19.3296 32.276C18.8016 33.068 17.9456 33.464 16.7616 33.464C15.5776 33.464 14.7176 33.068 14.1816 32.276C13.6536 31.484 13.3896 30.392 13.3896 29ZM18.1176 29C18.1176 28.192 18.0296 27.572 17.8536 27.14C17.6776 26.7 17.3136 26.48 16.7616 26.48C16.2096 26.48 15.8456 26.7 15.6696 27.14C15.4936 27.572 15.4056 28.192 15.4056 29C15.4056 29.544 15.4376 29.996 15.5016 30.356C15.5656 30.708 15.6936 30.996 15.8856 31.22C16.0856 31.436 16.3776 31.544 16.7616 31.544C17.1456 31.544 17.4336 31.436 17.6256 31.22C17.8256 30.996 17.9576 30.708 18.0216 30.356C18.0856 29.996 18.1176 29.544 18.1176 29ZM21.0017 26.648V24.74H24.3257V33.5H22.1897V26.648H21.0017Z"
                            fill="white" />
                        <defs>
                            <linearGradient id="paint0_linear_1_2" x1="34.1609" y1="0.0248405" x2="-1.54349"
                                y2="36.9197" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#EE7325" />
                                <stop offset="1" stop-color="#EB3D1F" />
                            </linearGradient>
                        </defs>
                    </svg>

                </div>
                <i class="fas fa-fire icon"></i>
            </div>
        </div>
    </div>
    <div class="container">
        <div class="header">
            <div class="title">
                <svg width="57" height="72" viewBox="0 0 57 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M9.07753 23.3132C6.23967 25.9116 3.96854 29.0676 2.40623 32.5838C0.804802 36.181 5.98736e-05 39.9955 5.98736e-05 43.9226C-0.00776107 47.6843 0.7507 51.4081 2.22919 54.8671C3.65358 58.2068 5.69762 61.2165 8.30498 63.7917C9.74311 65.2224 11.3287 66.4895 13.0324 67.5733L14.7995 47.2938C14.8679 46.5114 15.1755 45.7689 15.6805 45.1673C16.1855 44.5657 16.8633 44.1341 17.6221 43.931L24.8015 42.0073L27.5058 37.3234L40.1916 44.6473L37.4868 49.3293L39.4104 56.5085C39.6139 57.2672 39.5791 58.07 39.3105 58.8081C39.042 59.5462 38.5528 60.1838 37.9094 60.6343L22.5104 71.4103C24.4089 71.8023 26.3518 72 28.3269 72C32.1494 72 35.8512 71.2596 39.3438 69.795C42.7157 68.3867 45.7415 66.3588 48.3488 63.7836C50.9316 61.2292 52.9949 58.1984 54.4246 54.859C55.9054 51.3906 56.6538 47.7129 56.6538 43.9146C56.6514 39.6065 55.6545 35.3571 53.7406 31.4974C51.822 27.6712 49.0626 24.3285 45.6691 21.7198C44.26 20.6302 42.9778 19.3858 41.8465 18.01C40.221 16.0303 38.9495 13.8253 38.0643 11.4514C37.34 9.51193 37.0342 7.17819 37.1549 4.53864L37.332 0.675886C37.3561 0.1689 36.8008 -0.169091 36.3663 0.088426L33.0427 2.04394C28.4879 4.73178 24.8424 8.58648 22.2189 13.5276C19.0483 19.4746 17.5997 24.9388 17.8975 29.7833C17.9055 29.9282 17.8492 30.073 17.7365 30.1696C17.6158 30.2823 17.479 30.2984 17.3905 30.2903C17.302 30.2823 17.1732 30.2501 17.0606 30.1294C15.3625 28.2382 14.1635 26.3149 13.5116 24.4318L12.4655 21.4301C12.4294 21.3299 12.3693 21.2399 12.2904 21.1683C12.2116 21.0967 12.1163 21.0455 12.013 21.0193C11.9097 20.9931 11.8016 20.9926 11.698 21.0179C11.5945 21.0433 11.4988 21.0936 11.4193 21.1646L9.07753 23.3132ZM29.543 34.9178L41.2587 41.6816L44.1262 36.7124L32.4106 29.9486L29.543 34.9178Z"
                        fill="url(#paint0_linear_5646_19333)" />
                    <path
                        d="M19.0397 70.4601L26.6077 57.3523C26.6301 57.3473 26.6532 57.3445 26.6762 57.3418C26.7031 57.3386 26.7299 57.3354 26.7558 57.3285C27.3041 57.1816 27.7964 56.8754 28.1707 56.4487C28.5449 56.022 28.7842 55.4939 28.8583 54.9312C28.9324 54.3684 28.8379 53.7964 28.5869 53.2874C28.3359 52.7783 27.9395 52.3552 27.448 52.0714C26.9564 51.7876 26.3918 51.6559 25.8254 51.6931C25.2591 51.7302 24.7164 51.9344 24.2661 52.2799C23.8158 52.6255 23.4781 53.0967 23.2956 53.6342C23.1132 54.1716 23.0942 54.7511 23.2411 55.2994C23.248 55.3252 23.2587 55.3501 23.2694 55.375C23.2786 55.3963 23.2877 55.4176 23.2945 55.4395L15.485 68.9656C16.0823 69.266 16.691 69.5454 17.31 69.8031C17.8811 70.0413 18.4578 70.2603 19.0397 70.4601Z"
                        fill="url(#paint1_linear_5646_19333)" />
                    <defs>
                        <linearGradient id="paint0_linear_5646_19333" x1="5.41298" y1="0.0372608" x2="58.9695"
                            y2="55.3796" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#EE7325" />
                            <stop offset="1" stop-color="#EB3D1F" />
                        </linearGradient>
                        <linearGradient id="paint1_linear_5646_19333" x1="5.41298" y1="0.0372608" x2="58.9695"
                            y2="55.3796" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#EE7325" />
                            <stop offset="1" stop-color="#EB3D1F" />
                        </linearGradient>
                    </defs>
                </svg>

                <h1> Fire Risk<br> Assessment</h1>
                <div class="assessment-name">
                    ASSESSMENT NAME
                    <br />
                    Wheatsheaf Inn – FRA
                </div>
                <div class="assessment-details">
                    PAS 79-1 Commercial Fire Risk Assessment – England & Wales
                </div>
            </div>

            <div class="logo">
                <img alt="British Fire & Security Logo"
                    src="https://storage.googleapis.com/a1aa/image/pgTe0PcejvrshEKvXcLgr97QP7Nxbz9OtIxHXKEMwY37zjwTA.jpg" />
            </div>
        </div>

        <div class="section-title">General Details</div>
        <table class="table">
            <tr>
                <th colspan="2"><i class="fas fa-building"></i> THE PREMISES ( CLAUSE 12 )</th>
            </tr>
            <tr>
                <th>QUESTION</th>
                <th>ANSWER</th>
            </tr>
            <tr>
                <td>1.1 Number of floors at ground level and above:</td>
                <td>4</td>
            </tr>
            <tr>
                <td>Number of floors entirely below ground level:</td>
                <td>2</td>
            </tr>
            <tr>
                <td>Floors on which car parking is provided:</td>
                <td>1</td>
            </tr>
            <tr>
                <td>1.3 Brief details of construction and layout:</td>
                <td>This is a sample answer to this question</td>
            </tr>
        </table>
        <table class="table">
            <tr>
                <th colspan="2"><i class="fas fa-users"></i> THE OCCUPANTS ( CLAUSE 12 )</th>
            </tr>
            <tr>
                <th>QUESTION</th>
                <th>ANSWER</th>
            </tr>
            <tr>
                <td>2.1 Approximate maximum number of employees at any one time:</td>
                <td>8</td>
            </tr>
            <tr>
                <td>2.2 Approximate maximum number of other occupants at any one time:</td>
                <td>20</td>
            </tr>
            <tr>
                <td>2.3 Approximate total number of persons in the building at any one time:</td>
                <td>50</td>
            </tr>
        </table>
        <table class="table">
            <tr>
                <th colspan="2"><i class="fas fa-exclamation-triangle"></i> OCCUPANTS ESPECIALLY AT RISK FROM FIRE (
                    CLAUSE 12 )</th>
            </tr>
            <tr>
                <th>QUESTION</th>
                <th>ANSWER</th>
            </tr>
            <tr>
                <td>3.1 Sleeping occupants:</td>
                <td>2</td>
            </tr>
            <tr>
                <td>3.2 Disabled employees:</td>
                <td>0</td>
            </tr>
            <tr>
                <td>3.3 Other disabled occupants:</td>
                <td>0</td>
            </tr>
        </table>
        <div class="footer">
            <p>Fire Risk Assessment completed by: British Fire And Security – 07857 126159</p>
            <div class="page-number">
                <div class="page-number-icon">
                    <svg width="38" height="48" viewBox="0 0 38 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M1.60452 21.7226C2.64606 19.3784 4.16014 17.2744 6.05205 15.5422L7.61324 14.1097C7.66625 14.0624 7.73005 14.0288 7.79906 14.012C7.86806 13.9951 7.94016 13.9954 8.00902 14.0129C8.07788 14.0303 8.14139 14.0644 8.19399 14.1122C8.24659 14.16 8.28666 14.2199 8.31068 14.2868L9.00813 16.2879C9.44268 17.5433 10.2421 18.8255 11.3741 20.0863C11.4492 20.1667 11.535 20.1882 11.594 20.1935C11.653 20.1989 11.7442 20.1882 11.8247 20.1131C11.8998 20.0487 11.9374 19.9521 11.932 19.8556C11.7335 16.6259 12.6992 12.9831 14.813 9.01839C16.5619 5.72432 18.9923 3.15452 22.0288 1.36263L24.2445 0.0589507C24.5342 -0.112727 24.9044 0.1126 24.8883 0.450591L24.7703 3.02576C24.6898 4.78546 24.8937 6.34129 25.3765 7.63424C25.9667 9.21689 26.8143 10.6869 27.8981 12.0067C28.6522 12.9239 29.507 13.7535 30.4464 14.4799C32.7088 16.219 34.5484 18.4474 35.8274 20.9983C37.1033 23.5714 37.768 26.4043 37.7695 29.2764C37.7695 31.8086 37.2706 34.2604 36.2834 36.5727C35.3303 38.799 33.9547 40.8194 32.2329 42.5224C30.4947 44.2392 28.4775 45.5911 26.2296 46.53C23.9012 47.5064 21.4333 48 18.885 48C16.3366 48 13.8688 47.5064 11.5404 46.5354C9.298 45.602 7.25891 44.2408 5.53701 42.5278C3.79877 40.811 2.43608 38.8045 1.48649 36.5781C0.500828 34.2721 -0.00481415 31.7895 0.000400543 29.2817C0.000400543 26.6637 0.536896 24.1207 1.60452 21.7226Z"
                            fill="url(#paint0_linear_1_2)" />
                        <path
                            d="M12.2177 29C12.2177 27.624 12.4817 26.54 13.0097 25.748C13.5457 24.956 14.4057 24.56 15.5897 24.56C16.7737 24.56 17.6297 24.956 18.1577 25.748C18.6937 26.54 18.9617 27.624 18.9617 29C18.9617 30.392 18.6937 31.484 18.1577 32.276C17.6297 33.068 16.7737 33.464 15.5897 33.464C14.4057 33.464 13.5457 33.068 13.0097 32.276C12.4817 31.484 12.2177 30.392 12.2177 29ZM16.9457 29C16.9457 28.192 16.8577 27.572 16.6817 27.14C16.5057 26.7 16.1417 26.48 15.5897 26.48C15.0377 26.48 14.6737 26.7 14.4977 27.14C14.3217 27.572 14.2337 28.192 14.2337 29C14.2337 29.544 14.2657 29.996 14.3297 30.356C14.3937 30.708 14.5217 30.996 14.7137 31.22C14.9137 31.436 15.2057 31.544 15.5897 31.544C15.9737 31.544 16.2617 31.436 16.4537 31.22C16.6537 30.996 16.7857 30.708 16.8497 30.356C16.9137 29.996 16.9457 29.544 16.9457 29ZM19.9739 31.856C20.2459 31.64 20.3699 31.54 20.3459 31.556C21.1299 30.908 21.7459 30.376 22.1939 29.96C22.6499 29.544 23.0339 29.108 23.3459 28.652C23.6579 28.196 23.8139 27.752 23.8139 27.32C23.8139 26.992 23.7379 26.736 23.5859 26.552C23.4339 26.368 23.2059 26.276 22.9019 26.276C22.5979 26.276 22.3579 26.392 22.1819 26.624C22.0139 26.848 21.9299 27.168 21.9299 27.584H19.9499C19.9659 26.904 20.1099 26.336 20.3819 25.88C20.6619 25.424 21.0259 25.088 21.4739 24.872C21.9299 24.656 22.4339 24.548 22.9859 24.548C23.9379 24.548 24.6539 24.792 25.1339 25.28C25.6219 25.768 25.8659 26.404 25.8659 27.188C25.8659 28.044 25.5739 28.84 24.9899 29.576C24.4059 30.304 23.6619 31.016 22.7579 31.712H25.9979V33.38H19.9739V31.856Z"
                            fill="white" />
                        <defs>
                            <linearGradient id="paint0_linear_1_2" x1="34.1609" y1="0.0248405" x2="-1.54349"
                                y2="36.9197" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#EE7325" />
                                <stop offset="1" stop-color="#EB3D1F" />
                            </linearGradient>
                        </defs>
                    </svg>


                </div>
                <i class="fas fa-fire icon"></i>
            </div>
        </div>
    </div>
    </div>
</body>
</html>`;

    try {
      let { fileURL } = await Processor.generatePDFFromHtmlString(
        configuration,
        htmlString
      );
      console.log("🚀 ~ initPdf ~ fileURL:", fileURL);
      dispatch(setPdfFilePath(fileURL));
    } catch (e) {
      console.log(e.message, e.code);
    }
  }

  const onGoBack = useCallback(() => {
    if (navigation.canGoBack()) navigation.goBack();
  }, [navigation]);

  const onSubmit = useCallback(() => {
    setVisibleModalSubmit(true);
  }, []);
  const onReviewAndEdit = useCallback(() => {
    setVisibleModalSubmit(false);
  }, []);
  const onConfirm = useCallback(async () => {
    console.log("create");
    await initPdf();
    // await createPDF();

    setTimeout(() => {
      setVisibleModalSubmit(false);
      navigation.navigate("ReportSubmitted");
    }, 500);
  }, []);
  useHiddenBottomTab(true, true);
  return {
    currentPremises,
    currentAssessment,
    questionTypeList,
    visibleModalSubmit,
    onGoBack,
    onSubmit,
    onReviewAndEdit,
    onConfirm,
  };
};
