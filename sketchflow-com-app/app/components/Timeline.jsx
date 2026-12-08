const steps = [
  { label: "Request sent", statuses: ["Requested"] },
  { label: "Offer", statuses: ["Offer"] },
  { label: "In progress", statuses: ["In progress"] },
  { label: "Feedback", statuses: ["Feedback"] },
  { label: "Final drawing", statuses: ["Final drawing", "Completed"] },
];

export default function Timeline({ status }) {
  const currentIndex = steps.findIndex((step) =>
    step.statuses.includes(status),
  );

  return (
    <s-section>
      <s-progress value={currentIndex + 1} max={steps.length} />
    </s-section>
  );
}
