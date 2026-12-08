import { useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import {
  GetCommission,
  createDraftOrder,
  sendDraftOrderInvoice,
  saveCommissionRequest,
  uploadImage,
} from "../models/commission.server";
import CommissionStep from "../components/CommissionStep";
import Timeline from "../components/Timeline";
import DetailsOverview from "../components/DetailsOverview";

export const loader = async ({ request, params }) => {
  const { admin } = await authenticate.admin(request);
  const commissionData = await GetCommission(params.id, admin.graphql);

  if (!commissionData) {
    throw new Response("Commission not found", { status: 404 });
  }

  return { commissionData };
};

export const action = async ({ request, params }) => {
  const { admin } = await authenticate.admin(request);
  const formData = await request.formData();

  if (formData.get("formType") === "send-drawing") {
    const drawingFile = formData.get("drawingFile");
    const drawingType = formData.get("drawingType");
    const message = formData.get("drawingMessage");

    const fileId = await uploadImage(drawingFile, admin.graphql);

    if (drawingType === "sketch") {
      await saveCommissionRequest(
        params.id,
        { sketchFile: fileId, sketchMessage: message, status: "Feedback" },
        admin.graphql,
      );
    } else {
      await saveCommissionRequest(
        params.id,
        { finalFile: fileId, sketchMessage: message, status: "Completed" },
        admin.graphql,
      );
    }

    return { success: true };
  }
  const requestData = {
    offerPrice: formData.get("offerPrice"),
    expectedDelivery: formData.get("expectedDelivery"),
    offerMessage: formData.get("offerMessage"),
  };

  const commission = await GetCommission(params.id, admin.graphql);

  const draftOrder = await createDraftOrder(
    {
      customAttributes: [{ key: "commission_id", value: params.id }],
      email: commission.email,
      lineItems: [
        {
          title: `${commission.productTitle} - Commission for ${commission.name}`,
          quantity: 1,
          originalUnitPriceWithCurrency: {
            amount: requestData.offerPrice,
            currencyCode: "USD",
          },
        },
      ],
    },
    admin.graphql,
  );

  await sendDraftOrderInvoice(
    draftOrder.id,
    requestData.offerMessage,
    admin.graphql,
  );

  await saveCommissionRequest(
    params.id,
    {
      price: requestData.offerPrice,
      delivery: requestData.expectedDelivery,
      offerSentAt: new Date().toISOString().slice(0, 10),
      offerMessage: requestData.offerMessage,
      status: "Offer",
    },
    admin.graphql,
  );

  return { success: true };
};

export default function CommissionTimeline() {
  const { commissionData } = useLoaderData();

  return (
    <s-page>
      <s-box paddingBlockEnd="base">
        <s-button href="/app" variant="tertiary" icon="arrow-left">
          Back to commissions
        </s-button>
      </s-box>
      <Timeline status={commissionData.status} />

      <s-query-container>
        <s-grid
          gridTemplateColumns="@container (inline-size > 700px) 2fr 1fr, 1fr"
          gap="base"
          alignItems="start"
        >
          <CommissionStep commissionData={commissionData} />
          <DetailsOverview productData={commissionData} />
        </s-grid>
      </s-query-container>
    </s-page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
