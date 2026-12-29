// Advance Use
let runner = "remote";
let loglevel =
  runner === "local"
    ? "Info"
    : runner === "cloud"
      ? "Silent"
      : runner === "remote"
        ? "CloseRemote"
        : "Save";
console.log(loglevel);
