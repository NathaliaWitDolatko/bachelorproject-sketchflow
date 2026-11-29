const METAOBJECT_TYPE = "$app:commission";

export async function getCommissions(graphql) {
  const response = await graphql(
    ` 
    query GetCommissions($type: String!) {
        metaobjects(type: $type, first: 50, sortKey: "updated_at", reverse: true) {
          nodes {
            id
            handle
            updatedAt

            name: field(key: "name") { jsonValue }
            email: field(key: "email") { jsonValue }

            price: field(key: "price") { jsonValue }
            delivery: field(key: "delivery") { jsonValue }
            status: field(key: "status") { jsonValue }
            
            description: field(key: "description") { jsonValue }
            reference_images: field(key: "reference_images") { jsonValue }
            licence_use: field(key: "licence_use") { jsonValue }

            background: field(key: "background") { jsonValue }
            expression: field(key: "expression") { jsonValue }
            extra_requests: field(key: "extra_requests") { jsonValue }

            product: field(key: "product") {
              jsonValue
              reference {
                ... on Product {handle}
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
    status: metaobject.status?.jsonValue,

    description: metaobject.description?.jsonValue,
    ReferenceImages: metaobject.reference_images?.jsonValue,
    licenceUse: metaobject.licence_use?.jsonValue,

    background: metaobject.background?.jsonValue,
    expression: metaobject.expression?.jsonValue,
    extraRequests: metaobject.extra_requests?.jsonValue,

    productId,
    productHandle: product?.handle,
    productDeleted: productId && !product,
    productTitle: product?.title,
    productImage: product?.media?.nodes[0]?.preview?.image?.url,
    productAlt: product?.media?.nodes[0]?.preview?.image?.altText,
  };
}