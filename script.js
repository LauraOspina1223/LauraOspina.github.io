function downloadPDF() {
  const element = document.querySelector('#pdf-content');

  const opt = {
    margin: [0, 0, 0, 0],  // [arriba, izquierda, abajo, derecha] en mm
    filename: 'CV_Laura_Alexandra_Ospina_Osorio.pdf',
    image: { type: 'jpg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      allowTaint: false,
      scrollY: 0
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait'
    }
  };

  html2pdf().set(opt).from(element).save();
}
