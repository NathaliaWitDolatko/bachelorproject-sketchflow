const METAOBJECT_TYPE = "$app:commission";

export async function GetCommission(handle, graphql) {
  const response = await graphql(
    `
      query GetCommission($handle: MetaobjectHandleInput!) {
        metaobjectByHandle(handle: $handle) {
          id
          handle
          updatedAt

          name: field(key: "name") {
            jsonValue
          }
          email: field(key: "email") {
            jsonValue
          }

          price: field(key: "price") {
            jsonValue
          }
          delivery: field(key: "delivery") {
            jsonValue
          }
          offer_sent_at: field(key: "offer_sent_at") {
            jsonValue
          }
          offer_message: field(key: "offer_message") {
            jsonValue
          }
          status: field(key: "status") {
            jsonValue
          }
          sketch_file: field(key: "sketch_file") {
            reference {
              ... on MediaImage {
                image {
                  url
                }
              }
            }
          }
          sketch_message: field(key: "sketch_message") {
            jsonValue
          }
          final_file: field(key: "final_file") {
            reference {
              ... on MediaImage {
                image {
                  url
                }
              }
            }
          }

          description: field(key: "description") {
            jsonValue
          }
          reference_images: field(key: "reference_images") {
            references(first: 6) {
              nodes {
                ... on MediaImage {
                  id
                  fileStatus
                  image {
                    url
                  }
                }
              }
            }
          }
          licence_use: field(key: "licence_use") {
            jsonValue
          }

          background: field(key: "background") {
            jsonValue
          }
          expression: field(key: "expression") {
            jsonValue
          }
          extra_requests: field(key: "extra_requests") {
            jsonValue
          }

          product: field(key: "product") {
            jsonValue
            reference {
              ... on Product {
                handle
                title
                description
                featuredMedia {
                  preview {
                    image {
                      url
                      altText
                    }
                  }
                }
                variants(first: 1) {
                  nodes {
                    price
                  }
                }
              }
            }
          }
        }
      }
    `,
    {
      variables: {
        handle: { type: METAOBJECT_TYPE, handle },
      },
    },
  );

  const { data } = await response.json();
  const metaobject = data?.metaobjectByHandle;

  if (!metaobject) {
    return null;
  }

  return transformMetaobject(metaobject);
}

export async function getCommissions(graphql) {
  const response = await graphql(
    `
      query GetCommissions($type: String!) {
        metaobjects(
          type: $type
          first: 50
          sortKey: "updated_at"
          reverse: true
        ) {
          nodes {
            id
            handle
            updatedAt

            name: field(key: "name") {
              jsonValue
            }
            email: field(key: "email") {
              jsonValue
            }

            price: field(key: "price") {
              jsonValue
            }
            delivery: field(key: "delivery") {
              jsonValue
            }
            offer_sent_at: field(key: "offer_sent_at") {
              jsonValue
            }
            offer_message: field(key: "offer_message") {
              jsonValue
            }
            status: field(key: "status") {
              jsonValue
            }

            description: field(key: "description") {
              jsonValue
            }
            reference_images: field(key: "reference_images") {
              references(first: 6) {
                nodes {
                  ... on MediaImage {
                    id
                    fileStatus
                    image {
                      url
                    }
                  }
                }
              }
            }
            licence_use: field(key: "licence_use") {
              jsonValue
            }

            background: field(key: "background") {
              jsonValue
            }
            expression: field(key: "expression") {
              jsonValue
            }
            extra_requests: field(key: "extra_requests") {
              jsonValue
            }

            product: field(key: "product") {
              jsonValue
              reference {
                ... on Product {
                  handle
                  title
                  description
                  featuredMedia {
                    preview {
                      image {
                        url
                        altText
                      }
                    }
                  }
                  variants(first: 1) {
                    nodes {
                      price
                    }
                  }
                }
              }
            }
          }
        }
      }
    `,
    {
      variables: { type: METAOBJECT_TYPE },
    },
  );

  const { data } = await response.json();
  const metaobjects = data?.metaobjects?.nodes ?? [];

  return Promise.all(metaobjects.map((mo) => transformMetaobject(mo)));
}

async function transformMetaobject(metaobject) {
  const product = metaobject.product?.reference;
  const productId = metaobject.product?.jsonValue;

  return {
    id: metaobject.id,
    handle: metaobject.handle,
    updatedAt: metaobject.updatedAt,
    title: metaobject.title?.jsonValue,

    name: metaobject.name?.jsonValue,
    email: metaobject.email?.jsonValue,

    price: metaobject.price?.jsonValue,
    delivery: metaobject.delivery?.jsonValue,
    offerSentAt: metaobject.offer_sent_at?.jsonValue,
    offerMessage: metaobject.offer_message?.jsonValue,
    status: metaobject.status?.jsonValue,
    sketchImage: metaobject.sketch_file?.reference?.image?.url,
    sketchMessage: metaobject.sketch_message?.jsonValue,
    finalImage: metaobject.final_file?.reference?.image?.url,

    description: metaobject.description?.jsonValue,
    referenceImages: (metaobject.reference_images?.references?.nodes ?? []).map(
      (node) => ({
        id: node.id,
        url: node.image?.url,
        status: node.fileStatus,
      }),
    ),
    licenceUse: metaobject.licence_use?.jsonValue,

    background: metaobject.background?.jsonValue,
    expression: metaobject.expression?.jsonValue,
    extraRequests: metaobject.extra_requests?.jsonValue,

    productId,
    productHandle: product?.handle,
    productDeleted: productId && !product,
    productTitle: product?.title,
    productDescription: product?.description,
    productImage: product?.featuredMedia?.preview?.image?.url,
    productAlt: product?.featuredMedia?.preview?.image?.altText,
    productPrice: product?.variants?.nodes?.[0]?.price,
  };
}

export async function saveCommissionRequest(handle, data, graphql) {
  const fields = [
    { key: "name", value: data.name },
    { key: "email", value: data.email },
    { key: "price", value: data.price },
    { key: "delivery", value: data.delivery },
    { key: "offer_sent_at", value: data.offerSentAt },
    { key: "offer_message", value: data.offerMessage },
    { key: "status", value: data.status },
    { key: "description", value: data.description },
    { key: "licence_use", value: data.licence_use },
    { key: "background", value: data.background },
    { key: "expression", value: data.expression },
    { key: "extra_requests", value: data.extra_requests },
    { key: "product", value: data.product },
    { key: "reference_images", value: data.referenceImages },
    { key: "sketch_file", value: data.sketchFile },
    { key: "sketch_message", value: data.sketchMessage },
    { key: "final_file", value: data.finalFile },
  ].filter((field) => field.value);
  const response = await graphql(
    `
      mutation UpsertCommission(
        $handle: MetaobjectHandleInput!
        $metaobject: MetaobjectUpsertInput!
      ) {
        metaobjectUpsert(handle: $handle, metaobject: $metaobject) {
          metaobject {
            id
            handle
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    {
      variables: {
        handle: { type: METAOBJECT_TYPE, handle },
        metaobject: {
          fields: fields,
        },
      },
    },
  );

  const { data: responseData } = await response.json();
  const { metaobjectUpsert } = responseData;

  if (metaobjectUpsert.userErrors.length) {
    throw new Error(metaobjectUpsert.userErrors[0].message);
  }

  return metaobjectUpsert.metaobject;
}

export async function deleteCommissionRequest(id, graphql) {
  const response = await graphql(
    `
      mutation DeleteCommissionRequest($id: ID!) {
        metaobjectDelete(id: $id) {
          deletedId
          userErrors {
            field
            message
          }
        }
      }
    `,
    {
      variables: { id },
    },
  );

  const { data } = await response.json();

  if (data.metaobjectDelete.userErrors.length) {
    throw new Error(data.metaobjectDelete.userErrors[0].message);
  }
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function generateHandle(title) {
  return `${slugify(title)}-${Date.now().toString(36)}`;
}

export function validateCommissionRequest(data) {
  const errors = {};

  if (!data.name) {
    errors.name = "Name is required";
  }

  if (!data.email) {
    errors.email = "Email is required";
  } else if (!data.email.includes("@")) {
    errors.email = "Email must be valid";
  }

  if (!data.description) {
    errors.description = "Description is required";
  }

  if (!data.licence_use) {
    errors.licence_use = "Licence use is required";
  }

  if (Object.keys(errors).length) {
    return errors;
  }
}

export async function createDraftOrder(input, graphql) {
  const response = await graphql(
    `
      mutation draftOrderCreate($input: DraftOrderInput!) {
        draftOrderCreate(input: $input) {
          draftOrder {
            id
            name
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    {
      variables: { input },
    },
  );

  const { data } = await response.json();
  const result = data.draftOrderCreate;

  if (result.userErrors.length > 0) {
    throw new Error(result.userErrors[0].message);
  }

  return result.draftOrder;
}

export async function sendDraftOrderInvoice(id, offerMessage, graphql) {
  const response = await graphql(
    `
      mutation SendCommissionInvoice($id: ID!, $email: EmailInput) {
        draftOrderInvoiceSend(id: $id, email: $email) {
          draftOrder {
            id
            name
            status
            invoiceSentAt
            invoiceUrl
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    {
      variables: {
        id,
        email: { customMessage: offerMessage },
      },
    },
  );

  const { data } = await response.json();
  const result = data.draftOrderInvoiceSend;

  if (result.userErrors.length > 0) {
    throw new Error(result.userErrors[0].message);
  }

  return result.draftOrder;
}

export async function uploadImage(file, graphql) {
  const response = await graphql(
    `
      mutation ($input: [StagedUploadInput!]!) {
        stagedUploadsCreate(input: $input) {
          stagedTargets {
            url
            resourceUrl
            parameters {
              name
              value
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    {
      variables: {
        input: [
          {
            filename: file.name,
            mimeType: file.type,
            httpMethod: "POST",
            resource: "IMAGE",
            fileSize: String(file.size),
          },
        ],
      },
    },
  );
  const uploadPermissionAnswer = await response.json();
  const uploadTargetInfo =
    uploadPermissionAnswer.data.stagedUploadsCreate.stagedTargets[0];

  const uploadForm = new FormData();
  uploadTargetInfo.parameters.forEach((param) =>
    uploadForm.append(param.name, param.value),
  );
  uploadForm.append("file", file);
  const uploadResult = await fetch(uploadTargetInfo.url, {
    method: "POST",
    body: uploadForm,
  });
  if (!uploadResult.ok) {
    throw new Error("The image could not be uploaded.");
  }

  const fileResponse = await graphql(
    `
      mutation ($files: [FileCreateInput!]!) {
        fileCreate(files: $files) {
          files {
            id
          }
          userErrors {
            message
          }
        }
      }
    `,
    {
      variables: {
        files: [
          {
            originalSource: uploadTargetInfo.resourceUrl,
            contentType: "IMAGE",
          },
        ],
      },
    },
  );
  const json = await fileResponse.json();
  const result = json.data.fileCreate;

  if (result.userErrors.length) {
    throw new Error(result.userErrors[0].message);
  }

  return result.files[0].id;
}
