import { redirect } from "react-router";
import { authenticate } from "../shopify.server";
import {
  saveCommissionRequest,
  validateCommissionRequest,
  generateHandle,
  uploadImage,
} from "../models/commission.server";

export const loader = async ({ request }) => {
  await authenticate.public.appProxy(request);
  return redirect("/");
};

export const action = async ({ request }) => {
  const { admin } = await authenticate.public.appProxy(request);
  const formData = await request.formData();

  const files = formData.getAll("referenceImages");
  const imageIds = [];

  for (const file of files) {
    if (!(file instanceof File) || file.size === 0) continue;
    const id = await uploadImage(file, admin.graphql);
    imageIds.push(id);
  }

  if (imageIds.length > 0) {
    commissionData.referenceImages = JSON.stringify(imageIds);
  }

  const commissionData = {
    name: formData.get("name"),
    email: formData.get("email"),
    description: formData.get("description"),
    licence_use: formData.get("licence_use"),
    expression: formData.get("expression"),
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
