// Google Translate wraps text nodes in <font> tags, which breaks React's
// insertBefore/removeChild calls. Make those calls tolerant (known React issue #11538).
if (typeof window !== "undefined" && typeof Node === "function" && Node.prototype) {
  const proto = Node.prototype as any;
  if (!proto.__kifayatiPatched) {
    proto.__kifayatiPatched = true;
    const originalRemoveChild = proto.removeChild;
    proto.removeChild = function (child: Node) {
      if (child.parentNode !== this) {
        if (child.parentNode) child.parentNode.removeChild(child);
        return child;
      }
      return originalRemoveChild.call(this, child);
    };
    const originalInsertBefore = proto.insertBefore;
    proto.insertBefore = function (newNode: Node, ref: Node | null) {
      if (ref && ref.parentNode !== this) {
        return originalInsertBefore.call(this, newNode, null);
      }
      return originalInsertBefore.call(this, newNode, ref);
    };
  }
}
export {};
