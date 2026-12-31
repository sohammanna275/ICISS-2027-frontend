import React, { useState } from 'react';
import './program-schedule.css';

/**
 * ICISS 2027 programme reconstructed from the uploaded Excel workbook:
 * ICISS_2027_Programme_schedule.xlsx (Day1, Day2, Day 3 tabs).
 * Preserves programme timings, presentation paper IDs/modes, parallel
 * track columns, chairs, venues, meeting links, and merged cell layout.
 * Do not edit the generated schedule rows unless the published programme changes.
 */
const scheduleDays = [
  {
    "label": "Day 1",
    "date": "Thursday, 14 January 2027",
    "dateShort": "14 Jan",
    "sheet": "Day1",
    "rows": [
      {
        "kind": "head",
        "cells": [
          {
            "text": "Time (in IST)",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "head"
          },
          {
            "text": "Details",
            "col": 3,
            "colSpan": 4,
            "rowSpan": 1,
            "type": "head"
          },
          {
            "text": "Meeting Link for\n Online Participant",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "head"
          }
        ]
      },
      {
        "kind": "registration",
        "cells": [
          {
            "text": "09:00–10:00",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Registration",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "default"
          }
        ]
      },
      {
        "kind": "talk",
        "cells": [
          {
            "text": "10:00–11:00",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Inaguration\n\nVenue: Institute Hall",
            "col": 3,
            "colSpan": 4,
            "rowSpan": 1,
            "type": "talk-description"
          },
          {
            "text": "https://meet.google.com/fit-bjzt-kpz",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          }
        ]
      },
      {
        "kind": "break",
        "cells": [
          {
            "text": "11:00–11:15",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Tea/Coffee Break",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "break-title"
          }
        ]
      },
      {
        "kind": "talk",
        "cells": [
          {
            "text": "11:15–12:15",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Keynote Talk\n Padmashree Prof. Bimal Kumar Roy, ISI, Kolkata\nTopic: Recent Advances in AI\nSession Chair: Prof. Santi P. Maity, IIEST Shibpur\nVenue: Institute Hall",
            "col": 3,
            "colSpan": 4,
            "rowSpan": 1,
            "type": "talk-description"
          },
          {
            "text": "https://meet.google.com/fit-bjzt-kpz",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          }
        ]
      },
      {
        "kind": "talk",
        "cells": [
          {
            "text": "12:15-13:15",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Invited Talk\n Dr. Pranab Kumar Das Gupta, Scientist G, DRDO, India\n Title: AIFLUENCY ESSENTIALS\n Session Chair: Prof. B.C.Dhara, Jadavpur University\nVenue: IT Seminar Hall",
            "col": 3,
            "colSpan": 4,
            "rowSpan": 1,
            "type": "talk-description"
          },
          {
            "text": "https://meet.google.com/fit-bjzt-kpz",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          }
        ]
      },
      {
        "kind": "break",
        "cells": [
          {
            "text": "13:15–14:15",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Lunch",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "break-title"
          }
        ]
      },
      {
        "kind": "session",
        "cells": [
          {
            "text": "14:15–15:45",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 9,
            "type": "time"
          },
          {
            "text": "Technical Session I",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "session-title"
          }
        ]
      },
      {
        "kind": "tracks",
        "cells": [
          {
            "text": "TS-01 | Multimedia Forensics, Deepfake Detection and Biometrics\nVenue: IT Seminar Hall",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          },
          {
            "text": "TS-02 | Cryptography, Authentication, Access Control and Information Hiding\nVenue: Gateway Seminar Hall",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          },
          {
            "text": "TS-03 | Medical Image Classification, Explainability and Robustness\nVenue: Aerospace Seminar Hall",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          }
        ]
      },
      {
        "kind": "links",
        "cells": [
          {
            "text": "Online Link: https://meet.google.com/fit-bjzt-kpz",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          },
          {
            "text": "Online Link:\nhttps://meet.google.com/idn-fvwd-fbe",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          },
          {
            "text": "Online Link\nhttps://meet.google.com/gtf-ysjo-iqw",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          }
        ]
      },
      {
        "kind": "chairs",
        "cells": [
          {
            "text": "Session Chair:\nDr. Ruchira Naskar, IIESTS, India",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          },
          {
            "text": "Session Chair:\nDr. Binanda Sengupta, IIESTS, India",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          },
          {
            "text": "Session Chair:\nDr. Saiyad Umer, Aliah University, India",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "Paper ID",
            "col": 3,
            "colSpan": 1,
            "rowSpan": 5,
            "type": "paper-label"
          },
          {
            "text": "14:15–14:30  |  35\nOnline",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "Paper ID",
            "col": 5,
            "colSpan": 1,
            "rowSpan": 5,
            "type": "paper-label"
          },
          {
            "text": "14:15–14:30  |  275\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "Paper ID",
            "col": 7,
            "colSpan": 1,
            "rowSpan": 5,
            "type": "paper-label"
          },
          {
            "text": "14:15–14:30  |  78\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "14:30–14:45  |  47\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "14:30–14:45   |  230\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "14:30–14:45   |  162\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "14:45–15:00  |  279\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "14:45–15:00  |  45\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "14:45–15:00  |  246\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "15:00–15:15  |  61\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "15:00–15:15  |  256\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "15:00–15:15  |  65\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "15:15–15:30  |  51\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "15:15–15:30  |  50\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "15:15–15:30  |  13\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "spacer",
        "cells": [
          {
            "text": "",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          }
        ]
      },
      {
        "kind": "break",
        "cells": [
          {
            "text": "15:45–16:00",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Tea Break",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "break-title"
          }
        ]
      },
      {
        "kind": "session",
        "cells": [
          {
            "text": "16:00–17:30",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 11,
            "type": "time"
          },
          {
            "text": "",
            "col": 3,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "Technical Session II",
            "col": 4,
            "colSpan": 5,
            "rowSpan": 1,
            "type": "session-title"
          }
        ]
      },
      {
        "kind": "tracks",
        "cells": [
          {
            "text": "TS-04 | Malware, Vulnerability Assessment and Hardware Security\nVenue: IT Seminar Hall",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          },
          {
            "text": "TS-05 | Learning-Based Network Intrusion and Threat Detection\nVenue: Gateway Seminar Hall",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          },
          {
            "text": "TS-06 | Natural Language Processing, Social Computing and Trust\nVenue: Aerospace Seminar Hall",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          }
        ]
      },
      {
        "kind": "links",
        "cells": [
          {
            "text": "Online Link: https://meet.google.com/fit-bjzt-kpz",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          },
          {
            "text": "Online Link:\nhttps://meet.google.com/idn-fvwd-fbe",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          },
          {
            "text": "Online Link\nhttps://meet.google.com/gtf-ysjo-iqw",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          }
        ]
      },
      {
        "kind": "chairs",
        "cells": [
          {
            "text": "Session Chair:\nDr. Chandan Giri, IIESTS, India",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          },
          {
            "text": "Session Chair:\nProf. Debashis Giri, MAKAUT, India",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          },
          {
            "text": "Session Chair:\nDr. Nirnay Ghosh, IIESTS, India",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "Paper ID",
            "col": 3,
            "colSpan": 1,
            "rowSpan": 6,
            "type": "paper-label"
          },
          {
            "text": "16:00–16:15  |  209\nOnline",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "Paper ID",
            "col": 5,
            "colSpan": 1,
            "rowSpan": 6,
            "type": "paper-label"
          },
          {
            "text": "16:00–16:15  |  104\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "Paper ID",
            "col": 7,
            "colSpan": 1,
            "rowSpan": 6,
            "type": "paper-label"
          },
          {
            "text": "16:00–16:15  |  283\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "16:15–16:30  |  223\nOnline",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:15–16:30  |  92\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:15–16:30   |  145\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "16:30–16:45  |  117\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:30–16:45  |  110\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:30–16:45   |  130\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "16:45–17:00  |  235\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:45–17:00  |  266\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:45–17:00  |  264\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "17:00–17:15  |  272\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "17:00–17:15  |  101\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "17:00–17:15  |  215\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "17:15–17:30  |  208\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "17:15–17:30  |  292\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "17:15–17:30  |  291\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "spacer",
        "cells": [
          {
            "text": "",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          }
        ]
      }
    ]
  },
  {
    "label": "Day 2",
    "date": "Friday, 15 January 2027",
    "dateShort": "15 Jan",
    "sheet": "Day2",
    "rows": [
      {
        "kind": "head",
        "cells": [
          {
            "text": "Time (in IST)",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "head"
          },
          {
            "text": "Details",
            "col": 3,
            "colSpan": 4,
            "rowSpan": 1,
            "type": "head"
          },
          {
            "text": "Meeting Link for\n Online Participant",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "head"
          }
        ]
      },
      {
        "kind": "registration",
        "cells": [
          {
            "text": "9:30–10:30",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Registration",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "default"
          }
        ]
      },
      {
        "kind": "links",
        "cells": [
          {
            "text": "10:30–11:30",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Invited Talk\nProf. Soumya Kanti Ghosh, IIT, Kharagpur, India\nTopic: Geospatial Intelligence for Social Good: Turning Location Information into Action\nSession Chair: Prof. Jaya Sil, IIEST, Shibpur\nVenue: IT Seminar Hall",
            "col": 3,
            "colSpan": 4,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "Online Link: https://meet.google.com/fit-bjzt-kpz",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          }
        ]
      },
      {
        "kind": "break",
        "cells": [
          {
            "text": "11:30–11:45",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Tea Break",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "break-title"
          }
        ]
      },
      {
        "kind": "session",
        "cells": [
          {
            "text": "11:45–13:15",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 10,
            "type": "time"
          },
          {
            "text": "Technical Session III",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "session-title"
          }
        ]
      },
      {
        "kind": "tracks",
        "cells": [
          {
            "text": "TS-07 | Scalable Data Processing, Computational Evaluation and Decision Analytics\nVenue: IT Seminar Hall",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          },
          {
            "text": "TS-08 | Intelligent Environmental Monitoring and Sustainable Systems\nVenue: Gateway Seminar Hall",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          },
          {
            "text": "TS-09 | Clinical Decision Support and Secure Health Informatics\nVenue: Aerospace Seminar Hall",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          }
        ]
      },
      {
        "kind": "links",
        "cells": [
          {
            "text": "Online Link: https://meet.google.com/fit-bjzt-kpz",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          },
          {
            "text": "Online Link:\nhttps://meet.google.com/idn-fvwd-fbe",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          },
          {
            "text": "Online Link\nhttps://meet.google.com/gtf-ysjo-iqw",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          }
        ]
      },
      {
        "kind": "chairs",
        "cells": [
          {
            "text": "Session Chair:\nDr. Malay Kule, IIESTS, India",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          },
          {
            "text": "Session Chair:\nDr. Sangram Ray, NIT Sikkim, India",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          },
          {
            "text": "Session Chair:\nDr. S. Kandar, IIESTS, India",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "Paper ID",
            "col": 3,
            "colSpan": 1,
            "rowSpan": 6,
            "type": "paper-label"
          },
          {
            "text": "11:45–12:00  |  136\nOnline",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "Paper ID",
            "col": 5,
            "colSpan": 1,
            "rowSpan": 6,
            "type": "paper-label"
          },
          {
            "text": "11:45–12:00  |  157\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "Paper ID",
            "col": 7,
            "colSpan": 1,
            "rowSpan": 6,
            "type": "paper-label"
          },
          {
            "text": "11:45–12:00  |  191\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "12:00–12:15  |  249\nOnline",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:00–12:15  |  185\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:00–12:15  |  77\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "12:15–12:30  |  255\nOnline",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:15–12:30  |  113\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:15–12:30  |  183\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "12:30–12:45  |  245\nOnline",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:30–12:45  |  93\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:30–12:45  |  138\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "12:45–13:00  |  151\nOnline",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:45–13:00  |  301\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:45–13:00  |  240\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "13:00–13:15  |  277\nOnline",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "13:00–13:15  |  258\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "13:00–13:15  |  305\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "spacer",
        "cells": [
          {
            "text": "",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          }
        ]
      },
      {
        "kind": "break",
        "cells": [
          {
            "text": "13:15–14:15",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Lunch",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "break-title"
          }
        ]
      },
      {
        "kind": "links",
        "cells": [
          {
            "text": "14:15–15:15",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Invited Talk\n Prof. Mao-Hsiu Hsu, National Formosa University (NFU), Taiwan\n Title: From Intelligent Perception to Trusted Decisions\n Session Chair: Prof. Hafizur Rahman, IIESTS, India",
            "col": 3,
            "colSpan": 4,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "Online Link: https://meet.google.com/fit-bjzt-kpz",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          }
        ]
      },
      {
        "kind": "break",
        "cells": [
          {
            "text": "15:15–15:30",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Tea Break",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "break-title"
          }
        ]
      },
      {
        "kind": "session",
        "cells": [
          {
            "text": "15:30–17:00",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 11,
            "type": "time"
          },
          {
            "text": "",
            "col": 3,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "Technical Session IV",
            "col": 4,
            "colSpan": 5,
            "rowSpan": 1,
            "type": "session-title"
          }
        ]
      },
      {
        "kind": "tracks",
        "cells": [
          {
            "text": "TS-10 | Quantum Computing and Post-Quantum Protocol Security\nVenue: IT Seminar Hall",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          },
          {
            "text": "TS-11 | Intelligent Transportation, Networked Sensing and Adaptive Control\nVenue: Gateway Seminar Hall",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          },
          {
            "text": "TS-12 | Computer Vision, Multimodal Perception and Image Forensics\nVenue: Aerospace Seminar Hall",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          }
        ]
      },
      {
        "kind": "links",
        "cells": [
          {
            "text": "Online Link: https://meet.google.com/fit-bjzt-kpz",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          },
          {
            "text": "Online Link:\nhttps://meet.google.com/idn-fvwd-fbe",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          },
          {
            "text": "Online Link\nhttps://meet.google.com/gtf-ysjo-iqw",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          }
        ]
      },
      {
        "kind": "chairs",
        "cells": [
          {
            "text": "Session Chair:\nDr. Indrajit Banerjee",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          },
          {
            "text": "Session Chair:\nDr. Surajeet Ghosh, IIESTS, India",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          },
          {
            "text": "Session Chair:\nProf. Tamal Pal, IIESTS, India",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "Paper ID",
            "col": 3,
            "colSpan": 1,
            "rowSpan": 6,
            "type": "paper-label"
          },
          {
            "text": "15:30–15:45  |  243\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "Paper ID",
            "col": 5,
            "colSpan": 1,
            "rowSpan": 6,
            "type": "paper-label"
          },
          {
            "text": "15:30–15:45  |  210\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "Paper ID",
            "col": 7,
            "colSpan": 1,
            "rowSpan": 6,
            "type": "paper-label"
          },
          {
            "text": "15:30–15:45  |  85\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "15:45–16:00  |  248\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "15:45–16:00  |  262\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "15:45–16:00  |  98\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "16:00–16:15  |  91\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:00–16:15  |  112\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:00–16:15  |  206\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "16:15–16:30  |  99\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:15–16:30  |  137\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:15–16:30  |  216\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "16:30–16:45  |  106\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:30–16:45  |  34\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:30–16:45  |  129\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "16:45–17:00  |  271\nOnline",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:45–17:00  |  131\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "16:45–17:00  |  278\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "spacer",
        "cells": [
          {
            "text": "",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          }
        ]
      },
      {
        "kind": "social",
        "cells": [
          {
            "text": "18:00–20:30",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Cultural Program\nVenue: I Hall",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "social-title"
          }
        ]
      },
      {
        "kind": "social",
        "cells": [
          {
            "text": "19:30–22:00",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Banquet Dinner",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "social-title"
          }
        ]
      }
    ]
  },
  {
    "label": "Day 3",
    "date": "Saturday, 16 January 2027",
    "dateShort": "16 Jan",
    "sheet": "Day 3",
    "rows": [
      {
        "kind": "head",
        "cells": [
          {
            "text": "Time (in IST)",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "head"
          },
          {
            "text": "Details",
            "col": 3,
            "colSpan": 4,
            "rowSpan": 1,
            "type": "head"
          },
          {
            "text": "Meeting Link for\n Online Participant",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "head"
          }
        ]
      },
      {
        "kind": "links",
        "cells": [
          {
            "text": "10:00–11:00",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Invited Talk\n Dr. Vitawat Sittakul , King Mongkut’s University of \nTechnology North Bangkok, Thailand\nTopic: Self-deployed 5G Network and its Security\nSession Chair: Tamaghna Acharya, IIESTS, India\nVenue: IT Seminar Hall",
            "col": 3,
            "colSpan": 4,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "Online Link: https://meet.google.com/fit-bjzt-kpz",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          }
        ]
      },
      {
        "kind": "break",
        "cells": [
          {
            "text": "11:00–11:15",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Tea/Coffee Break",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "break-title"
          }
        ]
      },
      {
        "kind": "session",
        "cells": [
          {
            "text": "11:15–12:45",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 12,
            "type": "time"
          },
          {
            "text": "Technical Session V",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "session-title"
          }
        ]
      },
      {
        "kind": "spacer",
        "cells": [
          {
            "text": "",
            "col": 3,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "",
            "col": 4,
            "colSpan": 5,
            "rowSpan": 1,
            "type": "default"
          }
        ]
      },
      {
        "kind": "tracks",
        "cells": [
          {
            "text": "TS-13 | Wireless, IoT and Resilient Network Architectures\nVenue: IT Seminar Hall",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          },
          {
            "text": "TS-14 | Assistive Technology, Human-Centered Sensing and Neural Signal Analysis\nVenue: Gateway Seminar Hall",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          },
          {
            "text": "TS-15 | Biomedical Image Segmentation, Classification and Structural Learning\nVenue: Aerospace Seminar Hall",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "track-title"
          }
        ]
      },
      {
        "kind": "links",
        "cells": [
          {
            "text": "Online Link: https://meet.google.com/fit-bjzt-kpz",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          },
          {
            "text": "Online Link:\nhttps://meet.google.com/idn-fvwd-fbe",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          },
          {
            "text": "Online Link\nhttps://meet.google.com/gtf-ysjo-iqw",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          }
        ]
      },
      {
        "kind": "chairs",
        "cells": [
          {
            "text": "Session Chair:\nDr. Ruhul Amin, IIIT Naya Raipur",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          },
          {
            "text": "Session Chair:\nDr. Sourav Kaity, DRDO, India",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          },
          {
            "text": "Session Chair:\nProf. Biswapati Jana, VU, India",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "chair"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "Paper ID",
            "col": 3,
            "colSpan": 1,
            "rowSpan": 6,
            "type": "paper-label"
          },
          {
            "text": "11:15–11:30  |  231\nOnline",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "Paper ID",
            "col": 5,
            "colSpan": 1,
            "rowSpan": 6,
            "type": "paper-label"
          },
          {
            "text": "11:15–11:30  |  31\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "Paper ID",
            "col": 7,
            "colSpan": 1,
            "rowSpan": 6,
            "type": "paper-label"
          },
          {
            "text": "11:15–11:30  |  105\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "11:30–11:45  |  220\nOnline",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "11:30–11:45  |  90\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "11:30–11:45  |  285\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "11:45–12:00  |  331\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "11:45–12:00  |  214\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "11:45–12:00  |  282\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "12:00–12:15  |  232\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:00–12:15  |  234\nOnline",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:00–12:15  |  263\nOnline",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "12:15–12:30  |  300\nIn-person",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:15–12:30  |  242\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:15–12:30  |  233\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "presentations",
        "cells": [
          {
            "text": "12:30–12:45\nReserve / buffer",
            "col": 4,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "12:30–12:45  |  273\nIn-person",
            "col": 6,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          },
          {
            "text": "12:30–12:45  |  228\nIn-person",
            "col": 8,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "presentation"
          }
        ]
      },
      {
        "kind": "spacer",
        "cells": [
          {
            "text": "",
            "col": 3,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "",
            "col": 5,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "default"
          }
        ]
      },
      {
        "kind": "break",
        "cells": [
          {
            "text": "12:45–13:45",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Lunch",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "break-title"
          }
        ]
      },
      {
        "kind": "links",
        "cells": [
          {
            "text": "13:45–14:45",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Invited Talk\n Dr. Pradeep Kumar Dabla, G.B. Pant Institute of Postgraduate Medical \nEducation & Research (GIPMER), India\n Title: Engineering Intelligence for Healthcare: Artificial Intelligence, Laboratory Medicine and Precision Diagnostics\n Session Chair:  Prof. Mrinal Mandal , University of Alberta, Canada",
            "col": 3,
            "colSpan": 4,
            "rowSpan": 1,
            "type": "default"
          },
          {
            "text": "Online Link: https://meet.google.com/fit-bjzt-kpz",
            "col": 7,
            "colSpan": 2,
            "rowSpan": 1,
            "type": "meeting-link"
          }
        ]
      },
      {
        "kind": "break",
        "cells": [
          {
            "text": "14:45–15:00",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Tea Break",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "break-title"
          }
        ]
      },
      {
        "kind": "highlight",
        "cells": [
          {
            "text": "15:00–16:00",
            "col": 2,
            "colSpan": 1,
            "rowSpan": 1,
            "type": "time"
          },
          {
            "text": "Valedictory Session",
            "col": 3,
            "colSpan": 6,
            "rowSpan": 1,
            "type": "highlight-title"
          }
        ]
      }
    ]
  }
];

/** Render line breaks and make source Excel URLs clickable. */
function ScheduleText({ text }) {
  if (!text) return null;

  // Display presentation slots more clearly without changing their Excel values.
  const slot = text.match(/^(\d{1,2}:\d{2}\s*[–-]\s*\d{1,2}:\d{2})\s*\|\s*(\d+)\s*\n\s*(Online|In-person)\s*$/i);
  if (slot) {
    return (
      <div className="program-slot">
        <span className="program-slot-time">{slot[1]}</span>
        <strong className="program-slot-id">Paper {slot[2]}</strong>
        <span className={`program-slot-mode ${slot[3].toLowerCase() === 'online' ? 'is-online' : 'is-inperson'}`}>
          {slot[3]}
        </span>
      </div>
    );
  }

  return text.split('\n').map((line, lineIndex) => (
    <React.Fragment key={lineIndex}>
      {lineIndex > 0 && <br />}
      {line.split(/(https?:\/\/[^\s]+)/g).map((segment, segmentIndex) =>
        /^https?:\/\//.test(segment) ? (
          <a key={segmentIndex} href={segment} target="_blank" rel="noopener noreferrer" className="program-online-url">
            {segment.replace('https://', '')}
          </a>
        ) : (
          <React.Fragment key={segmentIndex}>{segment}</React.Fragment>
        )
      )}
    </React.Fragment>
  ));
}

function ScheduleCell({ cell, header = false }) {
  const Tag = header ? 'th' : 'td';
  return (
    <Tag
      colSpan={cell.colSpan}
      rowSpan={cell.rowSpan}
      scope={header ? 'col' : undefined}
      className={`program-cell program-cell--${cell.type} ${cell.col === 2 ? 'program-cell--time-column' : ''}`}
    >
      <ScheduleText text={cell.text} />
    </Tag>
  );
}

const ProgramSchedulePage = () => {
  const [activeDay, setActiveDay] = useState(0);
  const day = scheduleDays[activeDay];
  const [columnHeader, ...bodyRows] = day.rows;

  return (
    <section className="page-section program-schedule-page" id="program-schedule">
      <div className="section-tag centered">Program</div>
      <h1 className="section-title">Program Schedule</h1>

      {/* <div className="quick-links program-schedule-downloads">
        <a href="/ICISS_2027_PPT_Format.pptx" download>
          Download PPT Format <span aria-hidden="true">↓</span>
        </a>
        <a
          className="program-schedule-download-btn"
          href="/ICISS_2027_Programme_schedule.xlsx"
          download="ICISS_2027_Programme_schedule.xlsx"
          aria-label="Download the full ICISS 2027 program schedule as an Excel workbook"
        >
          <span aria-hidden="true">↓</span> Download Program Schedule
          <span className="program-schedule-download-ext">.xlsx</span>
        </a>
      </div> */}

      <div className="program-actions">
        <a
          href="/ICISS_2027_PPT_Format.pptx"
          className="program-action"
          download
        >
          ↓ Download PPT Format
        </a>

        <a
          href="https://docs.google.com/spreadsheets/d/1RX-iuSfBPjaFveE4Xh6Xm7dohBE7K_cRBSX6hl63WWk/edit?gid=1042439475#gid=1042439475"
          className="program-action program-action--gold"
          download="ICISS_2027_Programme_schedule.xlsx"
        >
          ↓ Download Program Schedule
        </a>
      </div>

      <nav className="program-day-nav" aria-label="Choose programme day" role="tablist">
        {scheduleDays.map((item, index) => (
          <button
            key={item.label}
            id={`program-tab-${index + 1}`}
            role="tab"
            type="button"
            aria-selected={activeDay === index}
            aria-controls="program-schedule-table-panel"
            className={`program-day-tab ${activeDay === index ? 'is-active' : ''}`}
            onClick={() => setActiveDay(index)}
          >
            <span className="program-day-tab-label">{item.label}</span>
            <span className="program-day-tab-date">{item.dateShort}</span>
          </button>
        ))}
      </nav>

      <div
        className="program-day-content"
        id="program-schedule-table-panel"
        role="tabpanel"
        aria-labelledby={`program-tab-${activeDay + 1}`}
      >
        <div className="program-day-heading">
          <div>
            <p className="program-day-eyebrow">ICISS 2027 · Programme</p>
            <h2>{day.label} <span>— {day.date}</span></h2>
          </div>
          <span className="program-timezone">All times in IST</span>
        </div>

        <p className="program-scroll-hint">Scroll horizontally to see all three parallel tracks on smaller screens.</p>
        <div className="program-table-scroll" tabIndex={0} aria-label={`${day.label} programme table, horizontally scrollable`}>
          <table className="program-excel-table">
            <caption className="program-visually-hidden">{day.label}: {day.date} conference programme</caption>
            <colgroup>
              <col className="program-col-time" />
              <col className="program-col-paper" /><col className="program-col-slot" />
              <col className="program-col-paper" /><col className="program-col-slot" />
              <col className="program-col-paper" /><col className="program-col-slot" />
            </colgroup>
            <thead>
              <tr className="program-row program-row--head">
                {columnHeader.cells.map((cell, index) => <ScheduleCell key={index} cell={cell} header />)}
              </tr>
            </thead>
            <tbody>
              {bodyRows.map((row, rowIndex) => (
                <tr key={rowIndex} className={`program-row program-row--${row.kind}`}>
                  {row.cells.map((cell, cellIndex) => <ScheduleCell key={cellIndex} cell={cell} />)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="program-day-footer-nav">
        <button type="button" onClick={() => setActiveDay(d => Math.max(0, d - 1))} disabled={activeDay === 0}>
          ← Previous day
        </button>
        <span>{activeDay + 1} of {scheduleDays.length}</span>
        <button type="button" onClick={() => setActiveDay(d => Math.min(scheduleDays.length - 1, d + 1))} disabled={activeDay === scheduleDays.length - 1}>
          Next day →
        </button>
      </div>
    </section>
  );
};

export default ProgramSchedulePage;
export { ProgramSchedulePage };