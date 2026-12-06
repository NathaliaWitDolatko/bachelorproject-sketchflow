export default function OfferStep({ commissionData }) {
  return (
    <s-section>
      <s-stack gap="base">
        <s-stack>
          <s-heading fontSize="large-200">Offer has been sent</s-heading>
          <s-text>Sent {commissionData.offerSentAt}</s-text>
        </s-stack>

        <s-box border="base" borderRadius="base" padding="base">
          <s-stack gap="small-200">
            <s-stack direction="inline" justifyContent="space-between">
              <s-text type="strong">Price:</s-text>
              <s-text>{commissionData.price} USD</s-text>
            </s-stack>

            <s-divider />

            <s-stack direction="inline" justifyContent="space-between">
              <s-text type="strong">Expected delivery:</s-text>
              <s-text>{commissionData.delivery}</s-text>
            </s-stack>

            <s-divider />

            <s-stack gap="small-300">
              <s-text type="strong">Your message:</s-text>
              <s-paragraph>{commissionData.offerMessage}</s-paragraph>
            </s-stack>
          </s-stack>

          <s-stack direction="inline">
            <s-badge tone="caution" icon="clock">
              Waiting for payment
            </s-badge>
          </s-stack>
        </s-box>
      </s-stack>
    </s-section>
  );
}
