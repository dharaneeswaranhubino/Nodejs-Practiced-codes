type Roles = "admin" | "User";

type rolePermission = Record<Roles, String>;
type rolePermission1 = Record<Roles, String[]>;

type person=Record<number,string>
