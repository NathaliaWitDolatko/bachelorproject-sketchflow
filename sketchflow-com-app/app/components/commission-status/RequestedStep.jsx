export default function RequestedStep({ commissionData }) {
  return (
    <s-section>
      <s-heading fontSize="large-200">Review request</s-heading>
      <s-stack gap="base">
        <s-stack gap="small-200">
          <s-paragraph>
            <s-text fontWeight="bold">Name:</s-text> {commissionData.name}
          </s-paragraph>
          <s-paragraph>
            <s-text fontWeight="bold">Email:</s-text> {commissionData.email}
          </s-paragraph>
        </s-stack>

        <s-divider />

        <s-stack gap="small-200">
          <s-paragraph>
            <s-text fontWeight="bold">Background:</s-text>{" "}
            {commissionData.background}
          </s-paragraph>
          <s-paragraph>
            <s-text fontWeight="bold">Use:</s-text> {commissionData.licence_use}
          </s-paragraph>
        </s-stack>

        <s-divider />

        <s-stack>
          <s-text fontWeight="bold">Description:</s-text>{" "}
          <s-paragraph>{commissionData.description}</s-paragraph>
        </s-stack>

        <s-divider />

        <s-stack gap="small-200">
          <s-paragraph>
            <s-text fontWeight="bold">Expression:</s-text>{" "}
            {commissionData.expression}
          </s-paragraph>
          <s-text fontWeight="bold">Extra requests:</s-text>{" "}
          <s-paragraph>{commissionData.extra_requests}</s-paragraph>
        </s-stack>

        <s-divider />

        <s-text fontWeight="bold">Reference images:</s-text>

        <s-stack direction="inline" gap="small-200">
          <s-button
            variant="primary"
            commandFor="accept-request-form"
            command="--show"
          >
            Accept
          </s-button>
          <s-button>Decline</s-button>
        </s-stack>

        <form method="post">
          <s-modal id="accept-request-form" heading="Accept request">
            <s-stack gap="base">
              <s-money-field label="Price" name="offerPrice" required />
              <s-text-area
                label="Message (optional)"
                name="offerMessage"
                rows={3}
                placeholder="Enter your message for the client here..."
              />
            </s-stack>
            <s-button slot="primary-action" variant="primary">
              Send offer
            </s-button>
            <s-button commandFor="accept-request-form" command="--hide">
              Cancel
            </s-button>
          </s-modal>
        </form>
      </s-stack>
    </s-section>
  );
}
