"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { useState } from "react";
import { ToastProvider } from "../ui/ToastProvider";

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const [client] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={client}>
      {children}
      <ToastProvider />
    </QueryClientProvider>
  );
};

export default Wrapper;
