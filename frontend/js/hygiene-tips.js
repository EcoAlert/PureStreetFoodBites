const checklist = document.getElementById("checklist");

checklist.innerHTML = hygienePoints.map((point) => `
  <label class="flex cursor-pointer items-center gap-4 rounded-2xl bg-ivory p-4 font-semibold text-charcoal">
    <input type="checkbox" class="h-6 w-6 shrink-0 accent-green"> ${point}
  </label>`).join("");

// Count the ticked boxes
checklist.addEventListener("change", () => {
  const checked = checklist.querySelectorAll("input:checked").length;
  document.getElementById("checked").textContent = checked;
});
