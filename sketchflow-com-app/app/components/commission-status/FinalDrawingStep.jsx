export default function CompletedStep({ commissionData }) {
  return (
    <s-section>
      <s-stack gap="base">
        <s-stack>
          <s-heading fontSize="large-200">
            Final drawing has been sent
          </s-heading>
          <s-text fontSize="large">Sent {commissionData.offerSentAt}</s-text>
        </s-stack>
        <s-image
          src={commissionData.finalImage}
          alt="Final drawing"
          borderRadius="base"
          border="base"
          aspectRatio="16/10"
          objectFit="contain"
        />
      </s-stack>
    </s-section>
  );
}
