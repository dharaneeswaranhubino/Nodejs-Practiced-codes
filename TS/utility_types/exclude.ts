type Status = "success" | "error" | "loading";
type FinalStatus = Exclude<Status, "error">;

export{}