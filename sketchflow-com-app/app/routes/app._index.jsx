import { useLoaderData, Link, Form } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import {
  getCommissions,
  deleteCommissionRequest,
} from "../models/commission.server";
import { FilterTabs } from "../components/FilterTabs";
import { useState } from "react";
import {
  matchStatusToTab,
  isPaid,
  countDueThisWeek,
} from "../utils/overviewHelpers";

export const loader = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  const commissionsData = await getCommissions(admin.graphql);
  return { commissionsData };
};

export const action = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  const formData = await request.formData();

  await deleteCommissionRequest(formData.get("commissionId"), admin.graphql);
  return null;
};

export default function Overview() {
  const { commissionsData } = useLoaderData();
  const [activeTab, setActiveTab] = useState("to-do");

  let listOfCommissions;
  if (activeTab === "all") {
    listOfCommissions = commissionsData;
  } else {
    listOfCommissions = commissionsData.filter(
      (com) => matchStatusToTab(com.status) === activeTab,
    );
  }

  const newRequests = commissionsData.filter(
    (com) => matchStatusToTab(com.status) === "new-request",
  ).length;

  const toDoCount = commissionsData.filter(
    (com) => matchStatusToTab(com.status) === "to-do",
  ).length;

  const dueThisWeekCount = countDueThisWeek(commissionsData);

  return (
    <s-page>
      <s-stack gap="large">
        <s-stack>
          <s-heading fontSize="large-200">
            Welcome to your commissions dashboard
          </s-heading>
          <s-heading fontSize="base" color="subdued">
            Here you can view and keep track of all of your commissions.
          </s-heading>
        </s-stack>

        <s-section gap="base">
          <s-grid gridTemplateColumns="1fr 1fr 1fr" gap="small">
            <s-box borderWidth="base" borderRadius="base" padding="small">
              <s-heading fontSize="base" color="subdued">
                To do
              </s-heading>
              <s-text fontSize="large">{toDoCount}</s-text>
            </s-box>
            <s-box borderWidth="base" borderRadius="base" padding="small">
              <s-heading fontSize="base" color="subdued">
                New Requests
              </s-heading>
              <s-text fontSize="large">{newRequests}</s-text>
            </s-box>
            <s-box borderWidth="base" borderRadius="base" padding="small">
              <s-heading fontSize="base" color="subdued">
                Due this week
              </s-heading>
              <s-text fontSize="large">{dueThisWeekCount}</s-text>
            </s-box>
          </s-grid>
        </s-section>

        <s-section>
          <FilterTabs selected={activeTab} onSelect={setActiveTab} />

          {listOfCommissions.length === 0 ? (
            <s-box padding="large-200">
              <s-stack alignItems="center">
                <s-text color="subdued">Nothing here right now</s-text>
              </s-stack>
            </s-box>
          ) : (
            <s-table>
              <s-table-header-row>
                <s-table-header>Client</s-table-header>
                <s-table-header>Order</s-table-header>
                <s-table-header>Step</s-table-header>
                <s-table-header>Payment</s-table-header>
                <s-table-header>Deadline</s-table-header>
                <s-table-header></s-table-header>
                <s-table-header></s-table-header>
              </s-table-header-row>

              <s-table-body>
                {listOfCommissions.map((com) => (
                  <s-table-row key={com.id}>
                    <s-table-cell>
                      <s-stack direction="block">
                        <s-text>{com.name}</s-text>
                        <s-text fontSize="small" color="subdued">
                          {com.email}
                        </s-text>
                      </s-stack>
                    </s-table-cell>

                    <s-table-cell>
                      <s-stack direction="block">
                        <s-text>{com.productHandle}</s-text>
                        <s-text fontSize="small" color="subdued">
                          {com.background}
                        </s-text>
                      </s-stack>
                    </s-table-cell>

                    <s-table-cell>
                      <s-stack direction="block">
                        <s-text>{com.status}</s-text>
                        {matchStatusToTab(com.status) === "awaiting-client" ? (
                          <s-badge tone="caution">
                            Waiting for {com.name}
                          </s-badge>
                        ) : matchStatusToTab(com.status) === "finished" ? (
                          <s-badge tone="success">Done</s-badge>
                        ) : (
                          <s-badge tone="info">To do</s-badge>
                        )}
                      </s-stack>
                    </s-table-cell>

                    <s-table-cell>
                      {isPaid(com.status) ? (
                        <s-badge tone="success">Paid</s-badge>
                      ) : com.price ? (
                        <s-badge tone="warning">Unpaid</s-badge>
                      ) : (
                        <s-text color="subdued">-</s-text>
                      )}
                    </s-table-cell>

                    <s-table-cell>
                      {com.delivery ? (
                        <s-text>{com.delivery}</s-text>
                      ) : (
                        <s-text color="subdued">-</s-text>
                      )}
                    </s-table-cell>

                    <s-table-cell>
                      <Form method="post">
                        <input
                          type="hidden"
                          name="commissionId"
                          value={com.id}
                        />
                        <s-button
                          type="submit"
                          variant="tertiary"
                          tone="critical"
                          icon="delete"
                          accessibilityLabel={`Delete ${com.name}'s commission`}
                        />
                      </Form>
                    </s-table-cell>

                    <s-table-cell>
                      <Link to={`commissions/${com.handle}`}>
                        <s-icon type="chevron-right" />
                      </Link>
                    </s-table-cell>
                  </s-table-row>
                ))}
              </s-table-body>
            </s-table>
          )}
        </s-section>
      </s-stack>
    </s-page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
