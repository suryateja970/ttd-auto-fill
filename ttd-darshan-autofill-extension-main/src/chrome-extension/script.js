(function () {
  const el = document.querySelector(
    "#timer-page > div:nth-child(2) > div:nth-child(2)"
  );

  if (!el) {
    console.warn("Could not find the target DOM element.");
    return;
  }

  const fiberKey = Object.keys(el).find((k) => k.startsWith("__reactFiber$"));
  const fiber = el[fiberKey];

  // Go up the tree to find the right component
  let current = fiber;
  while (current) {
    if (current.memoizedProps?.closeTimer) {
      console.log("Found it!", current.memoizedProps.closeTimer);
      break;
    }
    current = current.return;
  }

  if (current.memoizedProps.closeTimer) {
    current.memoizedProps.closeTimer();
  } else {
    console.log("An issue occured!");
  }
})();
