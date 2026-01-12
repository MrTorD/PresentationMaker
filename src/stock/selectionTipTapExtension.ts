import { Extension } from "@tiptap/core";
import { Plugin, PluginKey } from "@tiptap/pm/state";
import { Decoration, DecorationSet } from "@tiptap/pm/view";

export const SelectionHighlight = Extension.create({
  name: "selectionHighlight",

  addProseMirrorPlugins() {
    const editor = this.editor;
    return [
      new Plugin({
        key: new PluginKey("selectionHighlight"),
        props: {
          decorations(state) {
            const { selection, doc } = state;

            const domElement = editor.view.dom;
            const isActuallyFocused =
              document.activeElement === domElement ||
              domElement.contains(document.activeElement);

            if (isActuallyFocused || selection.empty) {
              return DecorationSet.empty;
            }

            return DecorationSet.create(doc, [
              Decoration.inline(selection.from, selection.to, {
                class: "is-blurred-selection",
              }),
            ]);
          },
        },
      }),
    ];
  },
});
