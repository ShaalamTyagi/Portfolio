export const skillGroups = {
  Languages: ['C', 'C++', 'Java', 'JavaScript'],
  Frontend: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'React', 'EJS'],
  Backend: ['Node.js', 'Express.js', 'REST APIs'],
  'Database & tools': ['MongoDB', 'Git', 'GitHub', 'VS Code', 'Postman'],
};

export const layers = [
  { name: 'MongoDB', role: 'Database', text: 'Stores app data as flexible documents.', code: "db.listings.find({\n  country: 'India'\n})" },
  { name: 'Express', role: 'Routes and APIs', text: 'Handles requests between the browser and the database.', code: "app.get('/listings', async (req, res) => {\n  const listings = await Listing.find();\n  res.render('listings/index', { listings });\n});" },
  { name: 'React', role: 'User interface', text: 'Shows the screen and asks Express for data.', code: "useEffect(() => {\n  fetch('/api/listings')\n    .then((res) => res.json())\n    .then(setListings);\n}, []);" },
  { name: 'Node.js', role: 'Server runtime', text: 'Runs JavaScript on the server.', code: "app.listen(8080, () => {\n  console.log('Server ready');\n});" },
  { name: 'EJS', role: 'Views', text: 'Turns server data into HTML pages.', code: "<% for (let item of listings) { %>\n  <h3><%= item.title %></h3>\n<% } %>" }
];
