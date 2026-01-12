import "@tiptap/react";

declare module "@tiptap/react" {
  interface Editor {
    flushSave?: () => void;
  }
}

declare module "@tiptap/core" {
  interface Editor {
    flushSave?: () => void;
  }
}
