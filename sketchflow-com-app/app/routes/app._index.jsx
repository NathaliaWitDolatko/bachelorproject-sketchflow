import { useLoaderData, Link } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { getCommissions } from "../models/commission.server";
import { FilterTabs } from "../components/FilterTabs";
import { useState } from "react";

export const loader = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  const commissionsData = await getCommissions(admin.graphql);
  return { commissionsData };
};

export default function Overview() {
  const { commissionsData } = useLoaderData();
  const [activeTab, setActiveTab] = useState("all");

  let listOfCommissions;
  if (activeTab === "all") {
    listOfCommissions = commissionsData;
  } else {
    listOfCommissions = commissionsData.filter(
      (com) => com.tabGroup === activeTab,
    );
  }

  return (
    <s-page>
      <s-section heading="Overview">
        <s-grid gridTemplateColumns="1fr 1fr 1fr" gap="small">
          <s-box borderWidth="base" borderRadius="base" padding="small">
            <s-text color="subdued">New Requests</s-text>
            <s-heading fontSize="large">2</s-heading>
          </s-box>
          <s-box borderWidth="base" borderRadius="base" padding="small">
            <s-text color="subdued">Your turn</s-text>
            <s-heading>4</s-heading>
          </s-box>
          <s-box borderWidth="base" borderRadius="base" padding="small">
            <s-text color="subdued">Due this week</s-text>
            <s-heading>1</s-heading>
          </s-box>
        </s-grid>
      </s-section>

      <s-section>
        <FilterTabs selected={activeTab} onSelect={setActiveTab} />

        <s-table>
          <s-table-header-row>
            <s-table-header>Client</s-table-header>
            <s-table-header>Order</s-table-header>
            <s-table-header>Step</s-table-header>
            <s-table-header>Payment</s-table-header>
            <s-table-header>Deadline</s-table-header>
            <s-table-header></s-table-header>
          </s-table-header-row>

          <s-table-body>
            {listOfCommissions.map((com) => (
              <s-table-row key={com.id}>
                <s-table-cell>
                  <s-stack direction="block">
                    <s-text>{com.name}</s-text>
                    <s-text color="subdued">{com.email}</s-text>
                  </s-stack>
                </s-table-cell>

                <s-table-cell>
                  <s-stack direction="block">
                    <s-text>{com.productHandle}</s-text>
                    <s-text color="subdued">{com.background}</s-text>
                  </s-stack>
                </s-table-cell>

                <s-table-cell>
                  <s-stack direction="block">
                    <s-text>{com.status}</s-text>
                    {com.artistTurn ? (
                      <s-badge tone="info">Your turn</s-badge>
                    ) : (
                      <s-badge tone="caution">Waiting for {com.name}</s-badge>
                    )}
                  </s-stack>
                </s-table-cell>

                <s-table-cell>
                  {com.price === true && <s-badge tone="success">Paid</s-badge>}
                  {com.price === false && (
                    <s-badge tone="warning">Unpaid</s-badge>
                  )}
                  {com.price === null && <s-text color="subdued">-</s-text>}
                </s-table-cell>

                <s-table-cell>
                  <s-text>{com.delivery}</s-text>
                  {com.delivery === null && <s-text color="subdued">-</s-text>}
                </s-table-cell>

                <s-table-cell>
                  <Link to={`commissions/${com.handle}`}>
                    <s-icon type="chevron-right" />
                  </Link>
                </s-table-cell>
              </s-table-row>
            ))}
            ;
          </s-table-body>
        </s-table>
      </s-section>
    </s-page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
