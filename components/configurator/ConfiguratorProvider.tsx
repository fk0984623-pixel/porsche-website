"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { ConfiguratorState } from "@/lib/configurator";
import { DEFAULT_CONFIG } from "@/lib/configurator";

interface ConfiguratorContextType {
  config: ConfiguratorState;
  updateConfig: <K extends keyof ConfiguratorState>(key: K, value: ConfiguratorState[K]) => void;
  resetConfig: () => void;
}

const ConfiguratorContext = createContext<ConfiguratorContextType | undefined>(undefined);

export function ConfiguratorProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<ConfiguratorState>(DEFAULT_CONFIG);

  const updateConfig = useCallback(<K extends keyof ConfiguratorState>(key: K, value: ConfiguratorState[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(DEFAULT_CONFIG);
  }, []);

  return (
    <ConfiguratorContext.Provider value={{ config, updateConfig, resetConfig }}>
      {children}
    </ConfiguratorContext.Provider>
  );
}

export function useConfigurator() {
  const context = useContext(ConfiguratorContext);
  if (!context) {
    throw new Error("useConfigurator must be used within ConfiguratorProvider");
  }
  return context;
}
