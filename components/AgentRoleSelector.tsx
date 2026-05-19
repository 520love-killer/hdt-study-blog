"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface RoleInfo {
  id: string;
  name: string;
  icon: string;
  description: string;
}

interface AgentRoleSelectorProps {
  roles: RoleInfo[];
  selectedRole: string;
  onSelect: (roleId: string) => void;
}

export default function AgentRoleSelector({
  roles,
  selectedRole,
  onSelect,
}: AgentRoleSelectorProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-300 mb-3">选择身份</h3>
      {roles.map((role, index) => (
        <motion.button
          key={role.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          onClick={() => onSelect(role.id)}
          className={cn(
            "w-full text-left p-3 rounded-xl border transition-all duration-200",
            selectedRole === role.id
              ? "bg-primary-500/15 border-primary-500/30 shadow-lg shadow-primary-500/5"
              : "bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/10"
          )}
        >
          <div className="flex items-center gap-2.5">
            <span className="text-lg">{role.icon}</span>
            <div className="min-w-0">
              <div
                className={cn(
                  "text-sm font-medium transition-colors",
                  selectedRole === role.id
                    ? "text-primary-300"
                    : "text-gray-300"
                )}
              >
                {role.name}
              </div>
              <div className="text-xs text-gray-500 line-clamp-1">
                {role.description}
              </div>
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
