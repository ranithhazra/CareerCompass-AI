import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Captures a DOM element and exports it as a high-quality PDF.
 * Handles multi-page height logic by slicing the rendered canvas.
 * 
 * @param elementId The DOM element ID to capture
 * @param filename The name of the downloaded PDF file
 */
export const exportPDF = async (elementId: string, filename: string = 'resume.pdf'): Promise<void> => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`[exportPDF] Element with id "${elementId}" not found.`);
    return;
  }

  try {
    // Capture canvas with 2.5x resolution for print-level clarity
    const canvas = await html2canvas(element, {
      scale: 2.5,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/jpeg', 1.0);

    // Standard A4 dimensions in mm: 210mm x 297mm
    const pdfWidth = 210;
    const pdfHeight = 297;
    
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    
    // Project canvas height onto A4 width
    const imgWidth = pdfWidth;
    const imgHeight = (canvasHeight * pdfWidth) / canvasWidth;

    const pdf = new jsPDF('p', 'mm', 'a4');
    let heightLeft = imgHeight;
    let position = 0;

    // First page render
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Slice canvas onto subsequent pages if height exceeds single A4 page
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(filename);
  } catch (error) {
    console.error('[exportPDF] Failed to generate PDF:', error);
  }
};

/**
 * Triggers the browser's native print interface.
 * Leverages print-specific CSS styles (@media print) to format the document.
 */
export const printResume = (): void => {
  window.print();
};
