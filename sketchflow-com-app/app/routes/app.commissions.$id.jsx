import { useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { GetCommission } from "../models/commission.server";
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

export const action = async ({ request }) => {
  await authenticate.admin(request);
  const formData = await request.formData();

  const requestData = {
    offerPrice: formData.get("offerPrice"),
    offerMessage: formData.get("offerMessage"),
  };

  return requestData;
};

export default function CommissionTimeline() {
  const { commissionData } = useLoaderData();

  return (
    <s-page>
      <Timeline />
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
