export const projectScreenshots = {
  ecosort: [
    { file: 'ecosort-home.jpg', caption: 'EcoSort homepage', alt: 'EcoSort homepage inviting visitors to scan waste and track their impact' },
    { file: 'ecosort-scanner.jpg', caption: 'Waste scanner', alt: 'EcoSort scanner showing photo upload, camera, and item search tabs' },
    { file: 'ecosort-dashboard.jpg', caption: 'Personal impact dashboard', alt: 'EcoSort dashboard with sorting totals and a category breakdown' },
  ],
  'lung-cancer-prediction': [
    { file: 'lung-cancer-demo.jpg', caption: 'Patient demographics', alt: 'Demographics step of the Mady PathLabs assessment form', source: 'Captured locally' },
    { file: 'lung-cancer-lifestyle.jpg', caption: 'Lifestyle and exposures', alt: 'Lifestyle step showing the original form’s input sliders', source: 'Captured locally' },
    { file: 'lung-cancer-symptoms.jpg', caption: 'Symptom assessment', alt: 'Symptom step showing the original form’s input sliders', source: 'Captured locally' },
  ],
};

export function getScreenshotUrl(file) {
  return import.meta.env.BASE_URL + 'project-screenshots/' + file;
}
