export default function OfferStep({ commissionData }) {
  return (
    <s-section gap="base" direction="block">
      <s-stack>
        <s-heading fontSize="large-200">Offer has been sent</s-heading>
        <s-text>Sent {commissionData.offerSentAt}</s-text>
      </s-stack>

      <s-stack>
        <s-paragraph>
          <s-text fontWeight="bold">Price:</s-text>{" "}
          <s-text>{commissionData.price}</s-text>
        </s-paragraph>
        <s-paragraph>
          <s-text fontWeight="bold">Expected delivery:</s-text>{" "}
          <s-text>{commissionData.delivery}</s-text>
        </s-paragraph>
        <s-paragraph>
          <s-text fontWeight="bold">Message:</s-text>{" "}
          <s-text>{commissionData.offerMessage}</s-text>
        </s-paragraph>
      </s-stack>
    </s-section>
  );
}
