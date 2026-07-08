type Status = "success" | "error" | "loading";
type FinalStatus = Extract<Status, "success" | "loading">;

export{}