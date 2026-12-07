export default function DetailsOverview({ productData }) {
  if (productData.status !== "Requested") {
    return (
      <s-section>
        <s-stack direction="block" gap="base">
          <s-heading fontSize="large-200">Commission details</s-heading>
          <s-divider />

          <s-stack>
            <s-paragraph>
              <s-text fontWeight="bold">Name:</s-text> {productData.name}
            </s-paragraph>
            <s-paragraph>
              <s-text fontWeight="bold">Email:</s-text> {productData.email}
            </s-paragraph>
            <s-paragraph>
              <s-text fontWeight="bold">Price:</s-text> {productData.price} USD
            </s-paragraph>
            <s-paragraph>
              <s-text fontWeight="bold">Delivery:</s-text>{" "}
              {productData.delivery}
            </s-paragraph>
          </s-stack>

          <s-divider />

          <s-stack>
            <s-paragraph>
              <s-text fontWeight="bold">Background:</s-text>{" "}
              {productData.background}
            </s-paragraph>
            <s-paragraph>
              <s-text fontWeight="bold">Use:</s-text> {productData.licenceUse}
            </s-paragraph>
          </s-stack>

          <s-divider />

          <s-stack>
            <s-paragraph>
              <s-text fontWeight="bold">Description:</s-text>{" "}
              {productData.description}
            </s-paragraph>
          </s-stack>

          <s-divider />

          <s-stack>
            <s-paragraph>
              <s-text fontWeight="bold">Extra requests:</s-text>{" "}
              {productData.extraRequests}
            </s-paragraph>
          </s-stack>

          {productData.referenceImages.length > 0 && (
            <s-stack gap="small">
              <s-text fontWeight="bold">Reference images:</s-text>
              <s-grid gridTemplateColumns="1fr 1fr 1fr" gap="small">
                {productData.referenceImages.map(
                  (image) =>
                    image.url && (
                      <s-image
                        key={image.id}
                        src={image.url}
                        alt="Reference image"
                      />
                    ),
                )}
              </s-grid>
            </s-stack>
          )}
        </s-stack>
      </s-section>
    );
  }

  return (
    <s-section>
      <s-stack direction="block" gap="base">
        <s-image
          src={productData.productImage}
          alt={productData.productAlt || productData.productTitle}
          aspectRatio="1/1"
          objectFit="cover"
          inlineSize="fill"
          borderRadius="large-100"
          borderWidth="small"
          borderStyle="solid"
          borderColor="subdued"
        />

        <s-stack>
          <s-heading fontSize="large-200">{productData.productTitle}</s-heading>
          <s-text fontSize="large">From {productData.productPrice}</s-text>
        </s-stack>
        <s-divider />
        <s-text>{productData.productDescription}</s-text>
      </s-stack>
    </s-section>
  );
}
