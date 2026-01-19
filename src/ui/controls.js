export function initControls(onRecordClick) {
  let recordBtn = document.getElementById("recordBtn");
  if (recordBtn) {
    recordBtn.addEventListener("click", (e) => {
      onRecordClick();
    });
  } else {
    return null;
  }
}

export function initMatch(onMatchClick) {
  let matchBtn = document.getElementById("matchBtn");
  if (matchBtn) {
    matchBtn.addEventListener("click", (e) => {
      onMatchClick();
    });
  } else {
    return null;
  }
}
