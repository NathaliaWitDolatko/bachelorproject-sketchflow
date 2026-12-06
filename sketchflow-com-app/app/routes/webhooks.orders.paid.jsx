import { authenticate } from "../shopify.server";
import {
  GetCommission,
  saveCommissionRequest,
} from "../models/commission.server";

export const action = async ({ request }) => {
  const { admin, payload } = await authenticate.webhook(request);
  if (!admin) return new Response();

  const attribute = payload.note_attributes.find(
    (attribute) => attribute.name === "commission_id",
  );
  if (!attribute) return new Response();

  const commissionId = attribute.value;

  const commission = await GetCommission(commissionId, admin.graphql);
  if (!commission) return new Response();

  if (commission.status === "Offer") {
    await saveCommissionRequest(
      commissionId,
      { status: "In progress" },
      admin.graphql,
    );
  }

  return new Response();
};
