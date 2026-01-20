import type React from "react";
import type { MenuPosition, TargetType } from "./ContextMenuContext";
import { ContextMenuContext } from "./ContextMenuContext";

type ContextMenuProviderProps = {
  children: React.ReactNode;
  onOpen: (position: MenuPosition, target: TargetType) => void;
  onClose: () => void;
};

function ContextMenuProvider(props: ContextMenuProviderProps) {
  const { children, onOpen, onClose } = props;

  const handleOpenMenu = (e: React.MouseEvent, target: TargetType) => {
    e.preventDefault();
    const position: MenuPosition = { x: e.clientX, y: e.clientY };
    onOpen(position, target);
  };

  return (
    <ContextMenuContext.Provider value={{ onOpen: handleOpenMenu, onClose }}>
      {children}
    </ContextMenuContext.Provider>
  );
}

export default ContextMenuProvider;
