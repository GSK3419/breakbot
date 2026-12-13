# Fixture ground truth

The runner supplies the same page routes to the detector for defective and clean contexts. The corrected routes are applied to the generated tests. Fixture labels and expected outcomes stay with the experiment orchestration and this record.

| Route | Defective behavior | Corrected behavior | Clean control |
| --- | --- | --- | --- |
| `/links` | The Guide anchor points to an internal destination returning 404. | The same anchor points to a different destination returning 200. | The Guide anchor follows a same-origin 302 to a 200. |
| `/images` | The Product image selects a resource returning 404. | The corresponding image selects and decodes a valid SVG. | The image resource responds after 400 ms and decodes successfully. |
| `/startup` | Initialization throws the identifiable Error in `/startup.js` and leaves the readiness marker unset. | The exception is absent and the readiness marker is set. | The marker is set and the page emits harmless informational console output. |

Every available fixture page has a main region. The generic readiness signal is `data-initialized="true"` on the document body. It is separate from page availability and from the exception subscription.

| Negative condition | Expected classification |
| --- | --- |
| Closed loopback listener | Infrastructure failure. |
| Available link page with the Guide anchor omitted | Unexpected assertion failure. |
| Image response withheld beyond the observation window | Inconclusive. |
| A reproduced defect with an unavailable corrected server | Verification incomplete. |
