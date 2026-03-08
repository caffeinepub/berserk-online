import { useState } from "react";
import { useActor } from "./useActor";

export type SubmitStatus = "idle" | "loading" | "success" | "error";

export function useSubmitLead() {
  const { actor } = useActor();
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const submit = async (
    name: string,
    phone: string,
    email: string,
    tariff: string,
    language: string,
  ) => {
    if (!actor) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      await actor.submitLead(
        name,
        phone,
        email,
        tariff,
        language,
        BigInt(Date.now()),
      );
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => setStatus("idle");

  return { submit, status, reset };
}
