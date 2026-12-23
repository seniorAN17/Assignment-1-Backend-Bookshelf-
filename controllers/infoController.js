const packageInfo = require('../package.json');

// GET /api/info: information about the project
function getInfo(req, res) {
  res.status(200).json({
    name: 'BookShelf',
    description: 'A book catalog with reviews and a want-to-read list',
    team: [{ name: 'Nuraly Askar', group: 'IT-2507' }],
    version: packageInfo.version
  });
}

module.exports = { getInfo };
