const createBannerTable = require('../migrations/Banners');
const createEmployeeTable = require('../migrations/Employee');
const createEventTable = require('../migrations/EventTable');
const createLeaveTable = require('../migrations/Leaves');
const createLikePostTable = require('../migrations/LikePost');
const createPostTable = require('../migrations/PostTable');
const createSavePostTable = require('../migrations/SavePost');

const initDB = async () => {
  await createBannerTable();
  await createEmployeeTable();
  await createEventTable();
  await createLeaveTable();
  await createLikePostTable();
  await createPostTable();
  await createSavePostTable();
};

module.exports = initDB;
