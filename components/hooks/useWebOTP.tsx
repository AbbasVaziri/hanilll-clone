// hooks/useWebOTP.ts
import { useEffect, useRef } from "react";

// Props for the hook remain the same
type UseWebOTPProps = {
  /** Callback function to be invoked when an OTP is successfully read. */
  onOTPRead: (code: string) => void;
  /** When set to false, the hook will not attempt to read the OTP. Defaults to true. */
  enabled?: boolean;
  /** Timeout in milliseconds to abort the OTP request. Defaults to 60000ms (1 minute). */
  timeoutMs?: number;
};

/**
 * A custom React hook to read OTPs from SMS messages using the WebOTP API.
 */
export function useWebOTP({
  onOTPRead,
  enabled = true,
  timeoutMs = 60000,
}: UseWebOTPProps) {
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // Log: Check initial conditions

    // Guard clause: Do nothing if not enabled or if the API is not available.
    if (!enabled) {
      return;
    }
    if (typeof window === "undefined") {
      return;
    }
    if (!("OTPCredential" in window)) {
      return;
    }

    // --- Start listening for an OTP ---
    const listenForOTP = async () => {
      abortControllerRef.current = new AbortController();
      const signal = abortControllerRef.current.signal;

      try {
        const otpCredential: any = await navigator.credentials.get({
          otp: { transport: ["sms"] },
          signal,
        } as any);

        if (otpCredential?.code) {
          onOTPRead(otpCredential.code);
        }
      } catch (err: any) {
        // Log detailed error information
        if (err.name !== "AbortError") {
          console.warn("[useWebOTP] WebOTP API failed", {
            errorName: err.name,
            errorMessage: err.message,
            stack: err.stack,
          });
        }
      }
    };

    // Log: Initiate OTP listening
    listenForOTP();

    // --- Set up a timeout to abort the request ---
    const timeoutId = setTimeout(() => {
      abortControllerRef.current?.abort();
    }, timeoutMs);

    // --- Cleanup function ---
    return () => {
      clearTimeout(timeoutId);
      abortControllerRef.current?.abort();
    };
  }, [enabled, onOTPRead, timeoutMs]); // Dependencies for the effect
}
