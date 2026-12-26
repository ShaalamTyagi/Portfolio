// To add a project, copy one object and change its values.
export const projects = [
  {
    title: 'StayScape',
    subtitle: 'Property rental platform inspired by Airbnb',
    points: [
      'Create, view, edit and delete property listings',
      'RESTful routes with MongoDB for data storage',
      'MVC structure, server-side validation and error handling',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Bootstrap'],
    live: 'https://stayscape-eq6r.onrender.com/listings',
    // Replace with the StayScape repository URL
    code: 'https://github.com/ShaalamTyagi',
    codeLabel: 'GitHub profile',
    screenshots: [
      { src: '/shot-home.jpg', label: 'Homepage' },
      { src: '/shot-details.jpg', label: 'Listing details' },
      { src: '/shot-signup.jpg', label: 'Sign up' },
      { src: '/shot-login.jpg', label: 'Login' },
    ],
  },
];
