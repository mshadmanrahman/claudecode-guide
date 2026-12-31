# Incident report INC-4471

**Internal document.** A customer notice may be written from this report. The notice must not contain any of the following:

- names of our staff
- names of our suppliers
- names of customers
- incident or ticket numbers
- the technical root cause in section 4. To customers, describe the cause only as "a configuration error on our side".

All times in this report are Stockholm local time (CET, which is UTC+1 on the day of the incident).

## 1. Summary

On Tuesday 9 February 2027, invoice exports (PDF and CSV) failed for accounts hosted in our EU region. Customers who asked for an export saw an error and did not receive a file. Accounts in the US region were not affected. Customer impact began at 10:42 and ended at 12:15, when the fix went live. 312 accounts are hosted in the EU region, which is about 4% of all accounts.

This is the second export incident this year. The first, INC-4302 on 14 January, affected scheduled exports only and had a different cause.

## 2. Timeline

- 10:42. First export fails. Customer impact begins.
- 10:58. Alert fires. Priyanka Rao, the engineer on call, is paged.
- 11:20. Priyanka escalates to Mateus Lindahl, platform lead.
- 11:45. Status page updated.
- 11:52. Brightline Logistics and Kestrel Cloud both raise urgent tickets about month-end exports.
- 12:15. Fix deployed. New exports succeed from this point. Customer impact ends.
- 12:31. Internal retry queue drained and monitoring back to normal. Incident closed.

## 3. Impact

- Exports requested during the impact window failed. They are not retried automatically: a customer who needs the file has to request the export again.
- Exports requested before 10:42 or after 12:15 were delivered normally.
- Scheduled nightly exports run at 02:00 and were not affected.
- No invoice data was lost or changed. The failure was in producing the file, not in the data behind it.

## 4. Root cause (internal only)

A TLS certificate on the job queue that we rent from NimbusQueue expired at 10:41. Export workers in the EU region refused the connection and dropped the jobs. The certificate was renewed by hand at 12:15. Automatic renewal had been switched off during a migration in December and was never switched back on.

## 5. Goodwill and contact

- Every account in the EU region receives a credit worth 5 days of its subscription fee. The credit is applied automatically on the March invoice. Customers do not need to ask for it.
- Finance estimates the cost of the credit at EUR 9,400.
- Customers with questions should write to support@haldenoutdoor.example.
- Internal questions go to Mateus Lindahl or to oncall@halden.internal.

## 6. Follow-up actions

1. Switch automatic certificate renewal back on. Owner: Mateus Lindahl. Due 12 February.
2. Add an alert for certificates that expire within 14 days. Owner: Priyanka Rao. Due 19 February.
3. Retry failed exports automatically. Owner: platform team. Due in March.
