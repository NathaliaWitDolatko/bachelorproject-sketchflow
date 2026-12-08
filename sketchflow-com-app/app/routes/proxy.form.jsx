import { authenticate } from "../shopify.server";
import {
  saveCommissionRequest,
  validateCommissionRequest,
  generateHandle,
  uploadImage,
} from "../models/commission.server";

export const action = async ({ request }) => {
  const { liquid, admin } = await authenticate.public.appProxy(request);
  const formData = await request.formData();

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

  const errors = validateCommissionRequest(commissionData);
  if (errors) {
    return Response.json({ errors }, { status: 400 });
  }

  await saveCommissionRequest(
    generateHandle(commissionData.name),
    commissionData,
    admin.graphql,
  );

  return liquid(`
  <section style="max-width: 600px; margin: 4rem auto; display: flex; flex-direction: column; align-items: center;">
    <h1>Your request was sent!</h1>
    <p>You can expect an email with an offer, when the artist has reviewed your request.</p>
    <a href="/" class="button">Back to the shop</a>
  </section>
`);
};
