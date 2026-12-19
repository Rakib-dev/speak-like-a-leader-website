"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

export type SubmitState = {
  status: "idle" | "submitting" | "success" | "error";
  message?: string;
  /** Field-specific messages returned by the server, keyed by field name. */
  fieldErrors?: Record<string, string>;
};

/**
 * Shared submit logic for every form: sends the fields as JSON to `endpoint`,
 * then shows a success message or the server's error messages.
 * Checkbox groups (several boxes with the same name) are sent as arrays.
 * It also sends how long the form was open (`elapsedMs`): bots submit instantly, people don't.
 */
export function useFormSubmit(endpoint: string, successMessage: string) {
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data: Record<string, string | string[]> = {};
    for (const key of new Set(fd.keys())) {
      const values = fd.getAll(key).map(String);
      const isGroup = form.querySelectorAll(`input[type=checkbox][name="${key}"]`).length > 1;
      data[key] = isGroup ? values : values[0];
    }
    const payload = { ...data, elapsedMs: openedAt.current ? Date.now() - openedAt.current : 0 };
    setState({ status: "submitting" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => ({}))) as {
        message?: string;
        errors?: Record<string, string>;
      };
      if (!res.ok) {
        setState({
          status: "error",
          message: body.message ?? "This form isn't available just yet. Please try again soon.",
          fieldErrors: body.errors,
        });
        // Move the cursor to the first field with a problem, so keyboard and screen-reader users land on it.
        const first = body.errors ? Object.keys(body.errors)[0] : undefined;
        if (first) {
          requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${CSS.escape(first)}"]`)?.focus());
        }
        return;
      }
      form.reset();
      setState({ status: "success", message: body.message ?? successMessage });
    } catch {
      setState({
        status: "error",
        message: "Something went wrong. Please check your connection and try again.",
      });
    }
  }

  return { state, onSubmit };
}
