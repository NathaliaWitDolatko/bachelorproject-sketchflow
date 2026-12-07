export function matchStatusToTab(status) {
  if (status === "Requested") return "new-request";
  if (status === "In progress") return "to-do";
  if (status === "Completed") return "finished";
  return "awaiting-client";
}

export function isPaid(status) {
  return ["In progress", "Feedback", "Final drawing", "Completed"].includes(
    status,
  );
}

export function countDueThisWeek(commissions, today = new Date()) {
  const inOneWeek = new Date(today).setDate(today.getDate() + 7);

  let dueThisWeekCount = 0;
  for (const com of commissions) {
    if (!com.delivery) continue;

    if (matchStatusToTab(com.status) === "finished") continue;

    const deadline = new Date(com.delivery);

    if (deadline >= today && deadline <= inOneWeek) {
      dueThisWeekCount = dueThisWeekCount + 1;
    }
  }

  return dueThisWeekCount;
}
