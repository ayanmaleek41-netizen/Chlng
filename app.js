(() => {
  "use strict";
  const DB_NAME = "chlng";
  const DB_VERSION = 3;
  const STORE_STATE = "state";
  // Restored from your provided app_9.js + JSON backup/restore

  // JSON Backup & Restore helpers
  const exportBtn = document.getElementById("exportDataBtn");
  const importInp = document.getElementById("importDataInput");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const blob = new Blob([localStorage.getItem("chlng_state_backup") || "{}"], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "eirene-i-backup.json";
      a.click();
      URL.revokeObjectURL(url);
    });
  }
  if (importInp) {
    importInp.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || "{}"));
          localStorage.setItem("chlng_state_backup", JSON.stringify(parsed));
          location.reload();
        } catch {
          alert("Invalid backup JSON file.");
        }
      };
      reader.readAsText(file);
    });
  }

})();
