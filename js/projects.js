// --------- PROJECTS DATA ---------
// Edit this array to add/update your projects
const projects = [
  {
    id: 'adaptive-timber',
    title: 'Adaptive Timber Housing',
    year: '2025',
    location: 'Lisbon, Portugal',
    typology: 'academic',
    tags: ['Housing', 'Timber', 'Sustainability'],
    thumb: 'assets/images/pic-1.png',
    images: ['assets/images/pic-1.png', 'assets/images/pic-2.jpeg'],
    software: ['Rhino/Grasshopper', 'V‑Ray', 'Illustrator'],
    scale: '1:200, 1:100',
    pdf: 'assets/projects/adaptive-timber.pdf',
    summary: 'A mid-rise timber housing scheme exploring modular cores, daylighting, and low-embodied carbon assemblies.',
    roles: ['Studio project', 'Environmental analysis', 'Model making']
  },
  {
    id: 'riverfront',
    title: 'Riverfront Cultural Center',
    year: '2024',
    location: 'Pune, India',
    typology: 'academic',
    tags: ['Public', 'Culture'],
    thumb: 'assets/images/pic-2.jpeg',
    images: ['assets/images/pic-2.jpeg'],
    summary: 'Civic anchor stitching pedestrian networks to the river edge with a porous ground plane and shaded courtyards.',
    roles: ['Site strategy', 'Parametric shading study']
  },
  {
    id: 'canopy',
    title: 'Urban Canopy Pavilion',
    year: '2024',
    location: 'Mumbai, India',
    typology: 'competition',
    tags: ['Installation', 'Pavilion'],
    thumb: 'assets/images/my-pic-no.png',
    images: ['assets/images/my-pic-no.png'],
    software: ['Rhino/Grasshopper', 'InDesign'],
    summary: 'Lightweight reciprocal frame pavilion assembled from CNC-milled plywood ribs; designed for quick on-site erection.',
    roles: ['Grasshopper scripting', 'Fabrication drawings']
  },
  {
    id: 'office',
    title: 'Mixed-Use Office',
    year: '2023',
    location: 'Dubai, UAE',
    typology: 'professional',
    tags: ['Office', 'Facade'],
    thumb: 'assets/images/pic-1.png',
    images: ['assets/images/pic-1.png', 'assets/images/pic-2.jpeg'],
    summary: 'Internship contribution: facade options developed in Rhino; coordinated Revit model for DD package.',
    roles: ['Facade study', 'BIM documentation']
  },
  {
    id: 'research-passive',
    title: 'Passive Strategies Research',
    year: '2023–2025',
    location: 'Research',
    typology: 'research',
    tags: ['Climate', 'Simulation'],
    thumb: 'assets/images/pic-2.jpeg',
    images: ['assets/images/pic-2.jpeg'],
    summary: 'Comparative study of operable shading and stack effect ventilation strategies in warm climates.',
    roles: ['CFD setup', 'Data viz']
  },
  {
    id: 'reuse',
    title: 'Adaptive Reuse Studio',
    year: '2022',
    location: 'Kolkata, India',
    typology: 'academic',
    tags: ['Adaptive reuse', 'Heritage'],
    thumb: 'assets/images/pic-1.png',
    images: ['assets/images/pic-1.png'],
    summary: 'Transforming a disused warehouse into a community market with cross-laminated timber mezzanines.',
    roles: ['Historic analysis', 'Structural concept']
  }
];