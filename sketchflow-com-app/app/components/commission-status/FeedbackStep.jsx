export default function FeedbackStep({ commissionData }) {
  return (
    <s-section>
      <s-stack gap="base">
        <s-stack>
          <s-heading fontSize="large-200">Sketch has been sent</s-heading>
          <s-text fontSize1="large">Sent {commissionData.offerSentAt}</s-text>
        </s-stack>
        <s-image
          src={commissionData.sketchImage}
          alt="Sent sketch"
          borderRadius="base"
          border="base"
        />
      </s-stack>
    </s-section>
  );
}
