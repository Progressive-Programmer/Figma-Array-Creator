// Grid Repeater Plugin Logic

figma.showUI(__html__, { width: 320, height: 350 }); // Adjusted height for focused UI

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'repeat-grid') {
    const { rows, cols, gap, borderWidth, borderColor } = msg;

    // 1. Validate Selection
    const selection = figma.currentPage.selection;
    if (selection.length === 0) {
      figma.notify("Please select an item to repeat.");
      return;
    }

    // 2. Validate Limits
    if (rows * cols > 2500) {
      figma.notify("Grid is too large (max 2500 items). Please reduce rows or columns.");
      return;
    }

    // 3. Determine "Unit"
    let unit: SceneNode;

    // If multiple items are selected, we MUST group them first to treat them as a single unit
    // because Auto Layout children must be singular nodes.
    if (selection.length > 1) {
      const parent = selection[0].parent || figma.currentPage;
      const group = figma.group(selection, parent);
      unit = group;
    } else {
      unit = selection[0];
    }

    // Helper to convert hex to RGB
    // hex is like "#RRGGBB"
    const hexToRgb = (hex: string) => {
      const r = parseInt(hex.substring(1, 3), 16) / 255;
      const g = parseInt(hex.substring(3, 5), 16) / 255;
      const b = parseInt(hex.substring(5, 7), 16) / 255;
      return { r, g, b };
    };

    const strokeColor = borderColor ? hexToRgb(borderColor) : { r: 0, g: 0, b: 0 };

    // Helper to apply stroke
    const applyStroke = (node: SceneNode) => {
      // Only some nodes support strokes
      if ('strokes' in node) {
        // Preserve existing strokes? Or overwrite? 
        // "Add a feature where users can choose... Apply these as Strokes"
        // Let's assume overwrite or append. Let's overwrite for consistency.
        const solidStroke: SolidPaint = { type: 'SOLID', color: strokeColor };
        node.strokes = [solidStroke];
        node.strokeWeight = borderWidth || 0;
        // node.strokeAlign = "INSIDE"; // Optional default
      }
    };

    // 4. Create Auto Layout Container
    const container = figma.createFrame();
    container.name = `Grid (${rows}x${cols})`;
    container.layoutMode = "HORIZONTAL";
    container.layoutWrap = "WRAP"; // Key feature
    container.itemSpacing = gap;
    container.counterAxisSpacing = gap;

    // Position container where the original unit was
    container.x = unit.x;
    container.y = unit.y;

    // Insert container into the same hierarchy
    if (unit.parent) {
      unit.parent.appendChild(container);
    }

    // 5. Apply Stroke to Original Unit
    applyStroke(unit);

    // 6. Move Original Unit into Container
    container.appendChild(unit);

    // 7. Sizing the Container logic
    // To ensure wrapping happens exactly at 'cols' count, we need to set a fixed width.
    // Width = (UnitWidth * Cols) + (Gap * (Cols - 1))
    // Note: If unit has strokes, verify if it affects dimensions (OUTSIDE/CENTER align might).
    // Assuming INSIDE or default bounding box behavior.
    const unitWidth = unit.width;
    const requiredWidth = (unitWidth * cols) + (gap * (cols - 1));

    container.resize(requiredWidth, unit.height); // Initial height, will change to Hug
    container.primaryAxisSizingMode = "FIXED"; // Width is fixed to force wrap
    container.counterAxisSizingMode = "AUTO"; // Height hugs content

    // 8. Clone Loop
    // We already have 1 item (the original). We need (rows * cols) - 1 more.
    const totalNeeded = (rows * cols) - 1;

    for (let i = 0; i < totalNeeded; i++) {
      const clone = unit.clone();
      // Stroke is already applied to 'unit', and clone duplicates properties,
      // so we don't strictly need to applyStroke(clone) again unless clone() doesn't copy it.
      // clone() copies strokes.

      container.appendChild(clone);
    }

    // 9. Cleanup & Selection
    figma.currentPage.selection = [container];

    figma.notify(`Generated ${rows}x${cols} Auto Layout Grid.`);
  }

  // We don't close the plugin immediately so the user can generate another one if they want.
  // Or current pattern has a cancel button.
  if (msg.type === 'cancel') {
    figma.closePlugin();
  }
};

