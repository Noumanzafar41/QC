import { Directive, ElementRef, Renderer2, OnInit } from "@angular/core";

@Directive({
  selector: "[appColumnResize]",
})
export class ColumnResizeDirective implements OnInit {
  private startX!: number;
  private startWidth!: number;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    const th = this.el.nativeElement;

    // Make header relative for handle positioning
    this.renderer.setStyle(th, "position", "relative");

    // Create resize handle
    const resizer = this.renderer.createElement("span");
    this.renderer.addClass(resizer, "resize-handle");
    this.renderer.appendChild(th, resizer);

    // Mouse down
    this.renderer.listen(resizer, "mousedown", (event: MouseEvent) => {
      event.preventDefault();

      this.startX = event.pageX;
      this.startWidth = th.offsetWidth;

      const table = th.closest("table");
      const index = Array.from(th.parentElement.children).indexOf(th);
      let startTableWidth = 0;

      if (table) {
        startTableWidth = table.offsetWidth;
        // Lock all column widths before resizing so they don't shrink
        const allThs = th.parentElement.children;
        Array.from(allThs).forEach((header: any) => {
          this.renderer.setStyle(header, "width", `${header.offsetWidth}px`);
          this.renderer.setStyle(header, "min-width", `${header.offsetWidth}px`);
          this.renderer.setStyle(header, "max-width", `${header.offsetWidth}px`);
        });
      }

      const mouseMove = this.renderer.listen(
        "document",
        "mousemove",
        (e: MouseEvent) => {
          const delta = e.pageX - this.startX;
          const newWidth = this.startWidth + delta;

          if (newWidth > 50) {
            // Expand table to trigger horizontal scrollbar
            if (table) {
              this.renderer.setStyle(table, "width", `${startTableWidth + delta}px`);
              this.renderer.setStyle(table, "min-width", `${startTableWidth + delta}px`);

              // Force all cells in the column to match the exact width
              const rows = table.querySelectorAll("tr");
              rows.forEach((row: any) => {
                const cell = row.children[index];
                if (cell) {
                  this.renderer.setStyle(cell, "width", `${newWidth}px`);
                  this.renderer.setStyle(cell, "min-width", `${newWidth}px`);
                  this.renderer.setStyle(cell, "max-width", `${newWidth}px`);
                }
              });
            }
          }
        },
      );

      const mouseUp = this.renderer.listen("document", "mouseup", () => {
        mouseMove();
        mouseUp();
      });
    });
  }
}
