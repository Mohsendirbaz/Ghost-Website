const fs = require('fs');
const path = require('path');

const source = path.resolve(__dirname, '../unified_grid_relational_contact_surface_transport_simulation.html');
const destination = path.resolve(__dirname, '../public/unified_grid_relational_contact_surface_transport_simulation.html');

fs.copyFileSync(source, destination);
