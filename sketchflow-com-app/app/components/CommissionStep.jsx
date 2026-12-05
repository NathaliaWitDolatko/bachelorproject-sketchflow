import RequestedStep from "./commission-status/RequestedStep";
import OfferStep from "./commission-status/OfferStep";

export default function CommissionStep({ commissionData }) {
  switch (commissionData.status) {
    case "Requested":
      return <RequestedStep commissionData={commissionData} />;

    case "Offer":
      return <OfferStep commissionData={commissionData} />;

    default:
      return <s-text>The step has not been built yet</s-text>;
  }
}
