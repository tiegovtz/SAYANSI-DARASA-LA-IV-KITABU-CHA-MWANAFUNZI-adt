# Standard Four correction report

Book: **Sayansi Kitabu cha Mwanafunzi Darasa la Nne**  
Updated: 28 November 2026  
Source: [ADT Correction Log — Standard Four, rows 14–17](https://docs.google.com/spreadsheets/d/1geyyMGsiBa2-oDscn3fC6FbGQK6Rn2RuA8YU9c3hGbE/edit?gid=9103004#gid=9103004)

| Row | Requested correction | Implemented |
| --- | --- | --- |
| 14 | Fit to screen | Removed forced table minimum widths. Tables become labelled rows when the available reading area is narrow, retaining the same answer fields. Fixed additional overflow on pages 79, 115 and 157. |
| 15 | Video non-overlap | Reserved a separate area beside or above the reading pane for the signer video. Reading content scrolls independently and stays clear of the video, answer controls and navigation. The close control remains available; saved floating positions no longer cover content. |
| 16 | Text alignment | Removed forced justification from prose and related table text. Centred headings and captions retain their alignment. |
| 17 | Accessible tables | Added real column and row headings, scope, stable IDs and explicit header associations to page 33. The shared table enhancement maintains header associations across all seven tables, including their narrow layouts. |

Page 33's answer fields are also restored when returning through next/previous navigation. Its embedded offline copy matches the corrected HTML.

## Verification

- Scanned all 170 book pages with the signer enabled at 390, 1024 and 1280px. The three layout exceptions found in that scan were corrected and rechecked.
- Checked the cover, the reported video page and all seven tables at 320, 390, 768, 1024, 1280 and 1440px.
- Rechecked pages 33, 79, 115 and 157 at all six widths after the additional fixes: 24 checks passed.
- Confirmed page 33's three column headers and four row headers in the browser accessibility tree, with valid header references.
- Verified page 33 answer entry, submission, retained answers through six portrait/landscape sizes, next/previous navigation, keyboard scrolling and video close/reopen.
- Verified answer entry, resizing and submission on the three fill-in-table activities: pages 89, 96 and 167.
- Checked the signer and read-aloud controls together at 390, 768 and 1280px: nine checks passed.
- Scanned all 170 pages with the signer closed at the spreadsheet's requested 390, 768 and 1280px widths: 510 checks passed, with no detected horizontal overflow, missing images, JavaScript errors, broken table header references or justified long paragraphs.
- JavaScript syntax and whitespace checks passed.

## Remaining verification and delivery

- A manual screen-reader walkthrough is still needed to confirm spoken row/column header announcements, particularly in the narrow table layout. Browser accessibility-tree checks do not replace that check.
- Test on physical phones/tablets and other browser engines; the automated checks used Chromium with resized viewports.
- The spreadsheet's closure statuses have not been edited.
