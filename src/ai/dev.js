const { config } = require('dotenv');
config();

require('./flows/project-recommendation-tool.js');
require('./flows/send-contact-email.js');
