import { Temporal } from "@js-temporal/polyfill";
export interface Student {
readonly id: string;
name: string;
enrollmentDate: Temporal.Instant;
gpa?: number; // Optional undefined until the student receives a grade
}
export function isStudent(value: unknown): value is Student {
return (
typeof value === "object" &&
value !== null &&
"id" in value &&
"name" in value &&
typeof (value as Record<string, unknown>).id === "string" &&
typeof (value as Record<string, unknown>).name === "string"
);
}
export function parseStudent(raw: unknown):Student{
    if (typeof raw !== "object" || raw === null){
         throw new TypeError(
         `Expected an Object, recieved ${raw === null ? "null" :typeof raw},
         ); 
    }

    const obj =raw as Record<string, unknown>;
    if(typeof obj.id !== "string")
         { throw new TypeError}
    Expected id to be a string, recieved ${typeof Object.id}, 

  );
 }
 if (typeof obj.name !=="string"){
    throw new TypeError(
         Expected name to be a string, recieved ${typeof Object.name}`, 

    );
 }
 return {
    id: Object.id,
    name: Object.name,
    enrollmentDate: Temporal.Now.instant(),
 };
}