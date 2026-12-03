export default function DetailsOverview({ productData }) {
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
    )
}