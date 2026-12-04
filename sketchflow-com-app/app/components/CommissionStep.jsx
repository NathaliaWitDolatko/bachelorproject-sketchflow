import RequestedStep from "./commission-status/RequestedStep";

export default function CommissionStep({ commissionData }) {
  switch (commissionData.status) {
    case "Requested":
      return <RequestedStep commissionData={commissionData} />;

    default:
      return <s-text>The step has not been built yet</s-text>;
  }
}
