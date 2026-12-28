import React, { useState } from "react";
import schedulePdf from "./assets/Final Schedule.pdf";

const conferenceInfo = {
  title: "AISIGH-SD 2026",
  fullTitle:
    "2026 IEEE International Conference on AI-Enabled Smart Solutions for Industry, Governance, Healthcare, and Sustainable Development",
  dates: "28th – 30th December, 2026",
  organizer: "Centurion University of Technology and Management, Odisha",
  campuses:
    "Paralakhemundi | Bhubaneswar | Rayagada | Balangir | Balasore | Chatrapur",
  schools:
    "School of Computing and Data Science & School of Engineering and Technology",
};

const daySchedules = [
  {
    id: "day1",
    label: "Day 1",
    date: "Monday, 28th December 2026",
    events: [
      { time: "8:30 – 9:30 AM", title: "Conference Registration" },
      {
        time: "9:30 – 10:45 AM",
        title:
          "Offline Parallel Technical Session 1 (Presentation & Discussion)",
        highlight: true,
      },
      { time: "10:45 – 11:00 AM", title: "Tea Break" },
      {
        time: "11:00 – 11:30 AM",
        title: "Keynote Address - 1",
        details: [
          "Prof. (Dr.) Tapan Kumar Gandhi, New York University, United States",
        ],
      },
      {
        time: "11:45 AM – 1:15 PM",
        title: "AISIGH-SD 2026, Inauguration",
        subEvents: [
          {
            time: "11:45 – 11:50 AM",
            activity:
              "Cinematic Introduction by Master of Ceremony (MC, Ms. Alibha Mishra)",
          },
          {
            time: "11:50 – 11:55 AM",
            activity: "Welcome the Gathering by the MC",
          },
          {
            time: "11:55 – 12:00 PM",
            activity: "Escorting the Dignitaries to the Dias",
          },
          {
            time: "12:05 – 12:07 PM",
            activity: "Ceremonial Lighting of the Lamp",
          },
          {
            time: "12:07 – 12:12 PM",
            activity:
              "Welcome Address & Conference overview by General Chair (Prof. Sujata Chakravarty, Director, IIC & AEI, CUTM)",
          },
          {
            time: "12:12 – 12:15 PM",
            activity:
              "Address about Conference Theme & Significance by General Co-General Chair (Prof. Tapan Kumar Gandhi, New York University, United States)",
          },
          {
            time: "12:15 – 12:20 PM",
            activity:
              "Address by the Hon'ble President, CUTM (Prof. Mukti Kanta Mishra)",
          },
          {
            time: "12:20 – 12:25 PM",
            activity:
              "Address by Distinguished Guest (Prof. Preeti Bajaj, 2027 Vice President IEEE Education Society & Chair India Council)",
          },
          {
            time: "12:25 – 12:30 PM",
            activity:
              "Address by Special Invited Guest (Mr. Deepak Mathur, 2024 IEEE Vice President, Member & Geographic Activities)",
          },
          {
            time: "12:30 – 12:35 PM",
            activity:
              "Address by Guest of Eminence (Prof. Ganapati Panda, Ex Deputy Director of IIT, Bhubaneswar & Advisor, IEEE Bhubaneswar Section)",
          },
          {
            time: "12:35 – 12:40 PM",
            activity:
              "Address by Guest of Honour (Prof. Subhransu Ranjan Samantaray, Chair IEEE BBSR Section, IIT BBSR)",
          },
          {
            time: "12:40 – 12:50 PM",
            activity:
              "Address by Chief Guest (Prof. Keshab K. Parhi, University of Minnesota, Erwin A. Kelen Chair in Electrical Engineering, United States)",
          },
          {
            time: "12:50 – 12:55 PM",
            activity:
              "Address by President of the Function (Prof. Supriya Pattanaik, Vice Chancellor, CUTM Odisha)",
          },
          {
            time: "12:55 – 1:05 PM",
            activity: "Felicitation of all the Guests",
          },
          {
            time: "01:05 – 1:15 PM",
            activity:
              "Vote of Thanks by Co-Convenor (Dr. Durga Prasad Tripathy, Associate Professor, SoCDS)",
          },
        ],
      },
      { time: "1:15 – 2:15 PM", title: "Lunch" },
      {
        time: "2:15 – 3:15 PM",
        title: "Industry Connect (Panel Discussion)",
        subtitle: "Panelists for Industry Connect - AISIGH-SD 2026",
        details: [
          "Prof. (Dr.) Manmath Kumar Badapanda – Raja Ramanna Chair, Institute of Physics, Bhubaneswar",
          "Dr. Ashwini Kumar Rath – CEO, Batoi Systems, Bhubaneswar",
          "Mr. Managovinda Mishra – Managing Director, NEMHANS Solutions Pvt. Ltd., Bhubaneswar",
          "Dr. Akshaya Kumar Moharana – Vice President, EEPlus, Inc., Engineering Consultant, Irving, Texas, USA",
          "Prof. K. V. D. Prakash – Dean - Human Resources, Centurion University of Technology and Management (CUTM), Odisha",
          "Dr. Rasmita Samantaray – Senior Engineer, Hyundai Motor Europe Technical Centre, Germany",
          "Mr. Subrat Tarenia – Regional Director - APAC RPA and Head of APAC Bid Management, SAP",
        ],
      },
      {
        time: "3:15 – 3:45 PM",
        title: "Keynote Address - 2",
        details: [
          "Prof. (Dr.) Keshab K. Parhi, University of Minnesota, Erwin A. Kelen Chair in Electrical Engineering, United States",
        ],
      },
      {
        time: "3:45 – 4:15 PM",
        title: "Keynote Address - 3",
        details: ["Dr. Siba Kumar Udgata, University of Hyderabad"],
      },
      { time: "4:15 – 4:30 PM", title: "Tea Break" },
      {
        time: "2:30 – 4:00 PM",
        title:
          "Online Parallel Technical Session 2 (Presentation & Discussion) through Zoom",
        highlight: true,
      },
      { time: "4:30 – 6:30 PM", title: "IEEE EC Meeting" },
    ],
    technicalSessions: [
      {
        name: "Offline Parallel Technical Session 1 (Presentation & Discussion)",
        time: "9:30 – 10:45 AM",
        roomLabel: "Room No.",
        rooms: [
          {
            room: "10",
            externalChairs: [
              "Dr. Satyabrata Dash",
              "Dr. Adyasha Rath",
              "Dr. Rudra Narayan Pradhan",
            ],
            internalChairs: ["Dr. Prafulla Kumar Panda", "Dr. Sunita Routray"],
            papers: "283, 284, 294, 351, 406, 524",
          },
          {
            room: "17",
            externalChairs: ["Dr. Mamata Wagh", "Dr. Debasish Pradhan"],
            internalChairs: [
              "Dr. Sasmita Kumari Nayak",
              "Dr. Debendra Kumar Sahoo",
            ],
            papers: "551, 636, 652, 653, 715, 855",
          },
          {
            room: "18",
            externalChairs: [
              "Sanjit Kumar Dash",
              "Anjana Mishra",
              "Deepti Bala Mishra",
            ],
            internalChairs: ["Rama Prasanna Dalai", "Abhishek Das"],
            papers: "895, 949, 974, 977, 987, 998",
          },
          {
            room: "405",
            externalChairs: [
              "Dr. Mamata Garanayak",
              "Dr. Sachi Nandan Mohanty",
              "Dr. S Gopal Krishna Patro",
            ],
            internalChairs: ["Dr. Mukundjee Pandey", "Dr. Satyanarayan Padhy"],
            papers: "1016, 1068, 1074, 1080, 1085, 1094",
          },
          {
            room: "406",
            externalChairs: [
              "Dr. Pragyan Parimita Das",
              "Dr. Priyadarsan Parida",
            ],
            internalChairs: [
              "Dr. Debashree Debadatta Behera",
              "Dr. Prangya Parimita Pradhan",
            ],
            papers: "1102, 1158, 1173, 1175, 1187, 1206",
          },
          {
            room: "407",
            externalChairs: [
              "Dr. Ram Chandra Barik",
              "Dr. Subasish Mohapatra",
            ],
            internalChairs: ["Dr. Sarthak Prasad Sahoo", "Dr. Abinash Gaya"],
            papers: "1208, 1269, 1367, 1369, 1386, 1407, 1426",
          },
          {
            room: "414",
            externalChairs: [
              "Dr. Pradyut Kumar Biswal",
              "Dr. Atul Vikas Lakra",
            ],
            internalChairs: [
              "Dr. Chandra Sekhar Dash",
              "Dr. Prabhat Kumar Patnaik",
            ],
            papers: "1427, 1523, 1543, 1655, 1683, 1692, 1718",
          },
          {
            room: "409",
            externalChairs: ["Dr. Mihir Mohanty", "Dr. Bharati Mishra"],
            internalChairs: ["Dr. Avishek Padhi", "Dr. Smitanjali Rout"],
            papers: "1741, 1757, 1784, 1797, 1813, 1826",
          },
          {
            room: "410",
            externalChairs: [
              "Dr. Puspanjali Mohapatra",
              "Dr. Chinmoy Kumar Panigrahi",
            ],
            internalChairs: ["Dr. Nimay Chandra Giri", "Dr. Satyabrata Lenka"],
            papers: "1851, 1858, 1870, 1876, 1877, 1919",
          },
          {
            room: "413",
            externalChairs: ["Dr. Umamani Subudhi", "Dr. Niranjan Ray"],
            internalChairs: [
              "Dr. Madhusmita Priyadarshini Sahoo",
              "Dr. Smita Rani Patra",
            ],
            papers: "1922, 1940, 1941, 2003, 2021, 2071, 2079",
          },
        ],
      },
      {
        name: "Online Parallel Technical Session 2 (Presentation & Discussion)",
        time: "2:30 – 4:00 PM",
        roomLabel: "Break Room No.",
        rooms: [
          {
            room: "Zoom Room No. 1",
            externalChairs: ["Dr. Surendra Kumar Panda"],
            internalChairs: ["Dr. Sunil Kumar Mohapatra"],
            papers: "168, 202, 205, 228, 249, 276, 289, 306, 322, 326",
          },
          {
            room: "Zoom Room No. 2",
            externalChairs: ["Dr. Mamata Garanayak"],
            internalChairs: ["Dr. Sangram Kesari Swain"],
            papers: "327, 328, 334, 342, 359, 381, 390, 391, 392, 411",
          },
          {
            room: "Zoom Room No. 3",
            externalChairs: ["Dr. Pragyan Parimita Das"],
            internalChairs: ["Dr. Amit Kumar Sahoo"],
            papers: "412, 418, 419, 447, 462, 478, 485, 496, 525, 534",
          },
          {
            room: "Zoom Room No. 4",
            externalChairs: ["Dr. Sanjit Kumar Dash"],
            internalChairs: ["Dr. Satyabrata Lenka"],
            papers: "548, 553, 560, 564, 586, 601, 622, 623, 625, 630",
          },
          {
            room: "Zoom Room No. 5",
            externalChairs: ["Dr. Ram Chandra Barik"],
            internalChairs: ["Dr. Sasmita Kumari Nayak"],
            papers: "634, 647, 659, 674, 687, 699, 700, 710, 712, 714",
          },
          {
            room: "Zoom Room No. 6",
            externalChairs: ["Dr. Anjana Mishra"],
            internalChairs: ["Dr. Rama Prasanna Dalai"],
            papers: "732, 847, 860, 887, 896, 899, 907, 913, 933, 934",
          },
          {
            room: "Zoom Room No. 7",
            externalChairs: ["Dr. Debasish Pradhan"],
            internalChairs: ["Dr. Smruti Ranjan Nayak"],
            papers: "937, 948, 957, 958, 970, 978, 989, 1003, 1009, 1015",
          },
          {
            room: "Zoom Room No. 8",
            externalChairs: ["Dr. Satyabrata Dash"],
            internalChairs: ["Dr. Smita Rani Patra"],
            papers: "1034, 1036, 1051, 1053, 1057, 1065, 1066, 1072, 1081, 1086",
          },
          {
            room: "Zoom Room No. 9",
            externalChairs: ["Dr. Deepti Bala Mishra"],
            internalChairs: ["Dr. Satyasis Mishra"],
            papers: "1092, 1095, 1096, 1110, 1112, 1114, 1118, 1119, 1120, 1122",
          },
          {
            room: "Zoom Room No. 10",
            externalChairs: ["Dr. S Gopal Krishna Patro"],
            internalChairs: ["Dr. Dillip Kumar Mohanta"],
            papers: "1140, 1144, 1146, 1153, 1160, 1161, 1162, 1164, 1171, 1172",
          },
        ],
      },
    ],
  },
  {
    id: "day2",
    label: "Day 2",
    date: "Tuesday, 29th December 2026",
    events: [
      { time: "9:00 – 9:30 AM", title: "Conference Registration" },
      {
        time: "9:30 – 10:15 AM",
        title: "Keynote Address - 4",
        details: [
          "Mr. Deepak Mathur, 2024 IEEE Vice President, Member and Geographic Activities (MGA)",
        ],
      },
      {
        time: "10:15 – 11:15 AM",
        title: "WIE Connect (Panel Discussion)",
        subtitle: "Panelists for WiE Connect - AISIGH-SD 2026",
        details: [
          "1. Prof. Preeti Bajaj, 2027 Vice President IEEE Education Society, 2027 Chair India Council",
          "2. Prof. Anita Patra, Registrar, CUTM",
          "3. Prof. Smita Mishra Panda, Director Research, CUTM",
          "4. Prof. Renu Sharma, Addl. Dean Student Affairs, FET, SOA",
          "5. Ms. Lopa Mishra Jana, Chief Executive Officer, AIC-SOA Foundation",
          "6. Dr. Sakuntala Mohapatra, Chair WiE IEEE Bhubaneswar Section",
          "7. Dr. Ranjeeta Patel, Dean (UG) CUPP, SoEE, KIIT",
        ],
      },
      { time: "11:15 – 11:30 AM", title: "Tea Break" },
      {
        time: "11:30 AM – 12:15 PM",
        title: "Keynote Address - 5",
        details: [
          "Ms. Padmaja Pulivarthy, Enterprise Data Systems Architect, Sr Software Engineer, Samsung Semiconductor, United States",
        ],
      },
      {
        time: "12:15 – 1:00 PM",
        title: "Keynote Address - 6",
        details: [
          "Dr. Bhabendu Mohanta, United Arab Emirates University, UAE",
        ],
      },
      { time: "1:00 – 2:00 PM", title: "Lunch" },
      {
        time: "2:00 – 2:45 PM",
        title: "Keynote Address - 7",
        details: ["Dr. Suman Sourav, Aalborg University, Denmark"],
      },
      {
        time: "2:45 – 3:30 PM",
        title: "Keynote Address - 8",
        details: ["Prof. Suchismita Chinara, NIT Rourkela"],
      },
      { time: "3:30 – 3:45 PM", title: "Tea Break" },
      {
        time: "3:45 – 4:30 PM",
        title: "Keynote Address - 9",
        details: [
          "Mr. Sangita Satapathy, Senior Cloud Platform Engineer, Royal Sutton Coldfield, England, United Kingdom",
        ],
      },
    ],
    technicalSessions: [
      {
        name: "Online Parallel Technical Session 3 (Presentation & Discussion)",
        time: "10:30 AM – 12:00 PM",
        roomLabel: "Break Room No.",
        rooms: [
          {
            room: "Zoom Room No. 1",
            externalChairs: ["Dr. Sachi Nandan Mohanty"],
            internalChairs: ["Dr. Sunil Kumar Mohapatra"],
            papers: "1174, 1177, 1183, 1188, 1191, 1192, 1193, 1194, 1195, 1196",
          },
          {
            room: "Zoom Room No. 2",
            externalChairs: ["Dr. Anjana Mishra"],
            internalChairs: ["Dr. Debendra Kumar Sahoo"],
            papers: "1199, 1201, 1203, 1205, 1222, 1232, 1233, 1238, 1250, 1276",
          },
          {
            room: "Zoom Room No. 3",
            externalChairs: ["Dr. Shreela Dash"],
            internalChairs: ["Dr. Amit Kumar Sahoo"],
            papers: "1278, 1286, 1295, 1301, 1303, 1311, 1316, 1317, 1324, 1328",
          },
          {
            room: "Zoom Room No. 4",
            externalChairs: ["Dr. Amiya Panda"],
            internalChairs: ["Dr. Sasmita Kumari Nayak"],
            papers: "1333, 1338, 1341, 1344, 1346, 1353, 1354, 1356, 1362, 1366",
          },
          {
            room: "Zoom Room No. 5",
            externalChairs: ["Dr. Brojo Kishore Mishra"],
            internalChairs: ["Dr. Rama Prasanna Dalai"],
            papers: "1379, 1380, 1385, 1387, 1391, 1395, 1400, 1402, 1405, 1406",
          },
          {
            room: "Zoom Room No. 6",
            externalChairs: ["Dr. Manoj Kumar Debnath"],
            internalChairs: ["Dr. Smruti Ranjan Nayak"],
            papers: "1410, 1414, 1415, 1423, 1425, 1439, 1440, 1441, 1444, 1446",
          },
          {
            room: "Zoom Room No. 7",
            externalChairs: ["Dr. Manoj Kumar Debnath"],
            internalChairs: ["Dr. Smita Rani Patra"],
            papers: "1447, 1453, 1454, 1456, 1457, 1463, 1466, 1467, 1470, 1471",
          },
          {
            room: "Zoom Room No. 8",
            externalChairs: ["Dr. Mamata Garanayak"],
            internalChairs: ["Dr. Satyasis Mishra"],
            papers: "1473, 1474, 1479, 1481, 1491, 1492, 1494, 1496, 1497, 1499",
          },
          {
            room: "Zoom Room No. 9",
            externalChairs: ["Dr. Debasish Pradhan"],
            internalChairs: ["Dr. Shashwati Soumya Pradhan"],
            papers: "1503, 1504, 1506, 1513, 1514, 1517, 1520, 1531, 1534, 1538",
          },
          {
            room: "Zoom Room No. 10",
            externalChairs: ["Dr. Mihir Mohanty"],
            internalChairs: ["Dr. Sunita Routray"],
            papers: "1545, 1546, 1547, 1549, 1550, 1553, 1554, 1555, 1556, 1558",
          },
        ],
      },
      {
        name: "Online Parallel Technical Session 4 (Presentation & Discussion)",
        time: "11:30 AM – 1:00 PM",
        roomLabel: "Break Room No.",
        rooms: [
          {
            room: "Zoom Room No. 1",
            externalChairs: ["Dr. Sachi Nandan Mohanty"],
            internalChairs: ["Dr. Sunil Kumar Mohapatra"],
            papers: "1559, 1563, 1564, 1571, 1580, 1581, 1587, 1594, 1596, 1598",
          },
          {
            room: "Zoom Room No. 2",
            externalChairs: ["Dr. Anjana Mishra"],
            internalChairs: ["Dr. Debendra Kumar Sahoo"],
            papers: "1604, 1607, 1618, 1619, 1622, 1627, 1635, 1639, 1643, 1645",
          },
          {
            room: "Zoom Room No. 3",
            externalChairs: ["Dr. Shreela Dash"],
            internalChairs: ["Dr. Amit Kumar Sahoo"],
            papers: "1646, 1656, 1657, 1659, 1666, 1667, 1671, 1681, 1686, 1693",
          },
          {
            room: "Zoom Room No. 4",
            externalChairs: ["Dr. Amiya Panda"],
            internalChairs: ["Dr. Sasmita Kumari Nayak"],
            papers: "1705, 1710, 1714, 1716, 1725, 1730, 1744, 1754, 1755, 1758",
          },
          {
            room: "Zoom Room No. 5",
            externalChairs: ["Dr. Brojo Kishore Mishra"],
            internalChairs: ["Dr. Rama Prasanna Dalai"],
            papers: "1759, 1763, 1769, 1771, 1772, 1776, 1798, 1800, 1802, 1806",
          },
          {
            room: "Zoom Room No. 6",
            externalChairs: ["Dr. Manoj Kumar Debnath"],
            internalChairs: ["Dr. Smruti Ranjan Nayak"],
            papers: "1814, 1818, 1824, 1829, 1838, 1840, 2098, 1845, 1854, 1859",
          },
          {
            room: "Zoom Room No. 7",
            externalChairs: ["Dr. Manoj Kumar Debnath"],
            internalChairs: ["Dr. Smita Rani Patra"],
            papers: "1860, 1861, 2101, 1878, 1879, 1883, 1891, 1894, 1895, 1900",
          },
          {
            room: "Zoom Room No. 8",
            externalChairs: ["Dr. Mamata Garanayak"],
            internalChairs: ["Dr. Satyasis Mishra"],
            papers: "1905, 1907, 1914, 1917, 1932, 1933, 1936, 1945, 1947, 1948",
          },
          {
            room: "Zoom Room No. 9",
            externalChairs: ["Dr. Debasish Pradhan"],
            internalChairs: ["Dr. Shashwati Soumya Pradhan"],
            papers: "1950, 1952, 1954, 1957, 1958, 1959, 1960, 1966, 1982, 1989",
          },
          {
            room: "Zoom Room No. 10",
            externalChairs: ["Dr. Mihir Mohanty"],
            internalChairs: ["Dr. Sunita Routray"],
            papers: "1993, 1995, 2001, 2010, 2013, 2014, 2018, 2026, 2027, 2031",
          },
        ],
      },
      {
        name: "Online Parallel Technical Session 5 (Presentation & Discussion)",
        time: "2:30 – 4:00 PM",
        roomLabel: "Break Room No.",
        rooms: [
          {
            room: "Zoom Room No. 1",
            externalChairs: ["Dr. Ram Chandra Barik"],
            internalChairs: ["Dr. Debashree Debadatta Behera"],
            papers: "2034, 2036, 2044, 2045, 2047, 2048, 2054, 2064, 2065, 2066, 1844",
          },
          {
            room: "Zoom Room No. 2",
            externalChairs: ["Dr. Puspanjali Mohapatra"],
            internalChairs: ["Dr. Ramesh Chandra Mohanty"],
            papers: "1868, 2072, 2073, 2074, 2076, 2080, 2084, 2086, 2087, 2089, 2097",
          },
        ],
      },
    ],
  },
  {
    id: "day3",
    label: "Day 3",
    date: "Wednesday, 30th December 2026",
    events: [
      {
        time: "10:00 AM – 12:00 PM",
        title: "Outreach Program",
        details: [
          "1. Dr. Ashis Kumar Pati, Resource Person for Outreach Program, SOA University",
          "2. Dr. Mousumi Patel, Faculty Coordinator, Women's College, Khordha",
          "3. Dr. Ishab Mishra, Faculty Coordinator, Women's College, Khordha",
        ],
      },
      {
        time: "12:00 – 1:15 PM",
        title: "Valedictory Session",
        subEvents: [
          {
            time: "12:00 – 12:05 PM",
            activity: "Visual Introduction & Welcome by MC (Ms. Alibha Mishra)",
          },
          {
            time: "12:05 – 12:10 PM",
            activity:
              "Summary of the Program by the General Chair (Prof. Sujata Chakravarty)",
          },
          {
            time: "12:10 – 12:20 PM",
            activity: "Feedback from Participants",
          },
          {
            time: "12:20 – 12:25 PM",
            activity:
              "Address by Pro-Vice Chancellor, CUTM (Prof. Biswajit Mishra, Academic)",
          },
          {
            time: "12:25 – 12:30 PM",
            activity:
              "Address by Pro-Vice Chancellor, CUTM (Prof. Ajay Kumar Nayak, Admin)",
          },
          {
            time: "12:30 – 12:35 PM",
            activity: "Address by Registrar, CUTM (Prof. Anita Patra)",
          },
          {
            time: "12:35 – 12:40 PM",
            activity: "Address by Director, CUTM (Prof. Jagannath Padhi)",
          },
          {
            time: "12:40 – 12:45 PM",
            activity: "Address by Vice-President, CUTM (Prof. D. N. Rao)",
          },
          {
            time: "12:45 – 12:50 PM",
            activity:
              "Address by Chief Guest (Shri Hare Krishna Ratha, Ex Director of ITR, Chandipur, Chair Computer Society and Advisor IEEE Bhubaneswar Section)",
          },
          {
            time: "12:50 – 1:20 PM",
            activity:
              "Felicitation and award announcement by MC: Offline Best Paper Awards, Online Best Paper Awards, Paper Presentation Certificates, Web Developer, CMT Coordinators",
          },
          {
            time: "1:20 – 1:25 PM",
            activity: "Felicitation of Chief Guest",
          },
          {
            time: "1:25 – 1:30 PM",
            activity:
              "Vote of Thanks by Convenor (Dr. Sudhansu Kumar Samal, Associate Dean, SoET)",
          },
        ],
      },
      { time: "1:30 PM Onwards", title: "Lunch & Conversations" },
    ],
    technicalSessions: [],
  },
];

const Schedule = () => {
  const [activeDay, setActiveDay] = useState("day1");
  const currentDay = daySchedules.find((d) => d.id === activeDay);

  return (
    <main className="relative w-full overflow-x-hidden bg-[#E7ECFF]">
      {/* Hero Banner */}
      <section className="mt-20 bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 px-6 py-12 text-center text-white">
        <h1 className="text-4xl font-extrabold md:text-5xl">
          CONFERENCE SCHEDULE
        </h1>
        <p className="mt-3 text-lg text-blue-100">
          {conferenceInfo.title} | {conferenceInfo.dates}
        </p>
        <p className="mx-auto mt-2 max-w-3xl text-sm text-blue-200">
          {conferenceInfo.fullTitle}
        </p>
        <p className="mt-1 text-xs text-blue-200">
          {conferenceInfo.organizer} ({conferenceInfo.campuses})
        </p>
      </section>

      {/* Main Content */}
      <section className="px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-6xl">
          {/* Top Bar */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-slate-700">
              Browse the complete conference agenda, including keynote
              addresses, panel discussions, presentation sessions, and paper
              assignments.
            </p>
            <a
              href={schedulePdf}
              download="AISIGH-SD-2026-Schedule.pdf"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-900"
            >
              Download Schedule PDF
            </a>
          </div>

          {/* Day Selector Tabs */}
          <div className="mb-8 flex flex-wrap gap-3">
            {daySchedules.map((day) => (
              <button
                key={day.id}
                onClick={() => setActiveDay(day.id)}
                className={`rounded-xl px-6 py-3 text-left transition shadow-sm ${
                  activeDay === day.id
                    ? "bg-blue-900 text-white"
                    : "bg-white text-blue-900 hover:bg-blue-50"
                }`}
              >
                <div className="text-sm font-bold">{day.label}</div>
                <div
                  className={`text-xs ${
                    activeDay === day.id ? "text-blue-200" : "text-slate-500"
                  }`}
                >
                  {day.date}
                </div>
              </button>
            ))}
          </div>

          {/* Selected Day Header */}
          <div className="mb-6 rounded-xl bg-white p-6 shadow-md border-l-4 border-blue-700">
            <h2 className="text-2xl font-bold text-blue-900">
              {currentDay.label}: {currentDay.date}
            </h2>
          </div>

          {/* Main Program Schedule Table */}
          <div className="mb-10 overflow-hidden rounded-xl bg-white shadow-lg border border-slate-200">
            <div className="bg-blue-800 px-6 py-4 text-white">
              <h3 className="text-lg font-semibold">Program Schedule</h3>
            </div>
            <div className="divide-y divide-slate-200">
              {currentDay.events.map((event, idx) => (
                <div
                  key={idx}
                  className={`grid grid-cols-1 gap-4 p-5 md:grid-cols-12 ${
                    event.highlight ? "bg-blue-50/70" : ""
                  }`}
                >
                  <div className="font-semibold text-blue-900 md:col-span-3">
                    {event.time}
                  </div>
                  <div className="md:col-span-9">
                    <h4 className="font-bold text-slate-900">{event.title}</h4>
                    {event.subtitle && (
                      <p className="mt-1 text-sm font-semibold text-blue-700">
                        {event.subtitle}
                      </p>
                    )}
                    {event.details && (
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                        {event.details.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    )}
                    {event.subEvents && (
                      <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                        <table className="w-full text-left text-sm">
                          <tbody className="divide-y divide-slate-100">
                            {event.subEvents.map((sub, sIdx) => (
                              <tr key={sIdx} className="hover:bg-slate-50">
                                <td className="w-40 shrink-0 whitespace-nowrap px-4 py-2 font-medium text-blue-800">
                                  {sub.time}
                                </td>
                                <td className="px-4 py-2 text-slate-700">
                                  {sub.activity}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Sessions & Paper Assignments */}
          {currentDay.technicalSessions.length > 0 && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-blue-900">
                {currentDay.label} Presentation Details
              </h3>

              {currentDay.technicalSessions.map((session, sIdx) => (
                <div
                  key={sIdx}
                  className="overflow-hidden rounded-xl bg-white shadow-lg border border-slate-200"
                >
                  <div className="flex flex-col justify-between gap-2 bg-blue-900 px-6 py-4 text-white sm:flex-row sm:items-center">
                    <h4 className="text-lg font-semibold">{session.name}</h4>
                    <span className="inline-block rounded-full bg-blue-700 px-3 py-1 text-xs font-semibold text-blue-100">
                      {session.time}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-100 text-xs uppercase tracking-wider text-slate-600">
                        <tr>
                          <th className="px-5 py-3">{session.roomLabel}</th>
                          <th className="px-5 py-3">External Session Chair</th>
                          <th className="px-5 py-3">Internal Session Chair</th>
                          <th className="px-5 py-3">Paper IDs</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {session.rooms.map((room, rIdx) => (
                          <tr key={rIdx} className="hover:bg-blue-50/40">
                            <td className="whitespace-nowrap px-5 py-4 font-bold text-blue-900 align-top">
                              {room.room}
                            </td>
                            <td className="px-5 py-4 text-slate-700 align-top">
                              <ul className="space-y-1">
                                {room.externalChairs.map((chair, cIdx) => (
                                  <li key={cIdx}>{chair}</li>
                                ))}
                              </ul>
                            </td>
                            <td className="px-5 py-4 text-slate-700 align-top">
                              <ul className="space-y-1">
                                {room.internalChairs.map((chair, cIdx) => (
                                  <li key={cIdx}>{chair}</li>
                                ))}
                              </ul>
                            </td>
                            <td className="px-5 py-4 font-mono text-xs text-slate-800 align-top">
                              {room.papers}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Organizer Footer */}
          <div className="mt-12 rounded-xl bg-white p-6 text-center text-sm text-slate-600 shadow-sm border border-slate-200">
            <p className="font-semibold text-blue-900">
              Organized by: {conferenceInfo.schools}
            </p>
            <p className="mt-1">
              {conferenceInfo.organizer} | IEEE Bhubaneswar Section
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Schedule;