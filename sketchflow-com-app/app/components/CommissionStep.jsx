import RequestedStep from "./commission-status/RequestedStep";
import OfferStep from "./commission-status/OfferStep";
import SendDrawingStep from "./commission-status/SendDrawingStep";
import FeedbackStep from "./commission-status/FeedbackStep";
import CompletedStep from "./commission-status/FinalDrawingStep";

export default function CommissionStep({ commissionData }) {
  switch (commissionData.status) {
    case "Requested":
      return <RequestedStep commissionData={commissionData} />;
    case "Offer":
      return <OfferStep commissionData={commissionData} />;
    case "In progress":
      return <SendDrawingStep commissionData={commissionData} />;
    case "Feedback":
      return <FeedbackStep commissionData={commissionData} />;
    case "Completed":
      return <CompletedStep commissionData={commissionData} />;
    default:
      return <s-text>The step has not been built yet</s-text>;
  }
}
