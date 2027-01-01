import { describe, expect, it } from "vitest";
import { load, save } from "../state/localStore";

describe("localStore", () => {
  it("saves and loads browser-only values", () => {
    const values = new Map<string,string>();
    Object.defineProperty(globalThis,"localStorage",{value:{getItem:(key:string)=>values.get(key) ?? null,setItem:(key:string,value:string)=>values.set(key,value),removeItem:(key:string)=>values.delete(key)},configurable:true});
    save("test-key", { name: "Jordan" });
    expect(load("test-key", { name: "" })).toEqual({ name: "Jordan" });
    localStorage.removeItem("test-key");
  });
});
