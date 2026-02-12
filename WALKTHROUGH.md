# Font Grid Plugin Walkthrough

This plugin generates a printable grid for designing font characters. It calculates the optimal layout (rows/columns) based on the selected language's character count and the target paper size.

## Features
- **Language Support**: Preset character counts for English (26), Hindi (49), Japanese Hiragana (46), and Basic Latin (95).
- **Paper Sizes**: Supports A4 and A3 (Portrait).
- **Smart Layout**: Automatically calculates the largest possible square cell size that fits the grid on the selected paper.
- **Guides**:
  - **Outer Border**: Solid black line for cutting or cell separation.
  - **Inner Guide**: Dashed light grey line to indicate the drawing area (margins).

## How to Use
1.  **Run the Plugin**: Open the "Font Grid" plugin in Figma.
2.  **Select Language**: The dropdown will automatically populate with a list of languages fetched from the CLDR database. Select the language for which you are designing the font.
    *   The total character count and a preview of the characters will be displayed below the dropdown.
3.  **Select Paper Size**: Choose A4 or A3.
4.  **Create Grid**: Click "Create Grid".
5.  **Result**:
    *   A new Frame is created with the dimensions of the selected paper.
    *   The grid is calculated dynamically based on the fetched character count.
    *   Each cell contains:
        *   A `Border` (solid frame).
        *   A `Guide` (dashed).
        *   **Text Label**: Shows the Character and its Unicode value (e.g., U+0041).
    *   Metadata text is added at the bottom showing the Language, Character Count, **Unicode Range**, Sheet Size, and Cell Size.

## Data Source
This plugin fetches language names and character sets dynamically from the [Unicode CLDR project](https://cldr.unicode.org/) via [unpkg](https://unpkg.com/).
*   Language Names: `cldr-localenames-full`
*   Character Data: `cldr-misc-full`

No manual configuration of character counts is required. To add support for more locales, simply select them from the dropdown list.

## Grid Repeater Functionality
The plugin also includes a tool to repeat any selected Figma element in a grid pattern using **Auto Layout**.

1.  **Select an Item**: Select a Frame, Group, or Component in Figma. (If you select multiple items, they will be grouped automatically).
2.  **Configure Grid**:
    *   **Rows & Cols**: Define grid dimensions.
    *   **Gap**: Spacing between items (horizontal and vertical).
    *   **Border W**: Border width to apply to each item.
    *   **Border Color**: Color of the border.
3.  **Repeat**: Click "Repeat Grid (Auto Layout)".
4.  **Result**: 
    *   A new **Auto Layout Frame** is wrapped around the items.
    *   Layout Mode is set to `WRAP` to automatically arrange items into the specified columns.
    *   The container hugs content vertically and has a fixed width to enforce the column count.


