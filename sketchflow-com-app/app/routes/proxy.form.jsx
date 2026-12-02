import { redirect } from "react-router";
import { authenticate } from "../shopify.server";
import {
  saveCommissionRequest,
  validateCommissionRequest,
  generateHandle,
} from "../models/commission.server";

export const loader = async ({ request }) => {
  await authenticate.public.appProxy(request);
  return redirect("/");
};

export const action = async ({ request }) => {
  const { admin } = await authenticate.public.appProxy(request);
  const formData = await request.formData();

  const commissionData = {
    name: formData.get("name"),
    email: formData.get("email"),
    description: formData.get("description"),
    licence_use: formData.get("licence_use"),
    background: formData.get("background"),
    extra_requests: formData.get("extra_requests") || "",
    product: `gid://shopify/Product/${formData.get("productId")}`,
    status: "Requested",
  };

  const errors = validateCommissionRequest(commissionData);
  if (errors) {
    return Response.json({ errors }, { status: 400 });
  }

  await saveCommissionRequest(
    generateHandle(commissionData.name),
    commissionData,
    admin.graphql,
  );

  return redirect("/");
};