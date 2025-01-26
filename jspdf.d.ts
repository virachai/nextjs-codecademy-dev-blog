declare namespace jspdf {
  export class jsPDF {
    constructor(options: {
      orientation: string;
      unit: string;
      format: number[];
    });
    addImage(
      image: string,
      format: string,
      x: number,
      y: number,
      width: number,
      height: number
    ): void;
    save(fileName: string): void;
  }
}
