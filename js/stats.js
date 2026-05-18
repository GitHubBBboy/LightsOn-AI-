const STORAGE_KEY = 'lightson_stats';

function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function getStats() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Stats: Failed to read stats', e);
  }
  return {
    usageCount: 0,
    visitCount: 0,
    userCount: 0,
    userId: null,
  };
}

function saveStats(stats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Stats: Failed to save stats', e);
  }
}

function init() {
  const stats = getStats();

  if (!stats.userId) {
    stats.userId = generateUUID();
    stats.userCount = 1;
  }

  stats.visitCount += 1;

  saveStats(stats);

  return stats;
}

function incrementUsage() {
  const stats = getStats();
  stats.usageCount += 1;
  saveStats(stats);
  return stats;
}

function getUsageCount() {
  const stats = getStats();
  return stats.usageCount || 0;
}

function getVisitCount() {
  const stats = getStats();
  return stats.visitCount || 0;
}

function getUserCount() {
  const stats = getStats();
  return stats.userCount || 0;
}

const Stats = {
  init,
  incrementUsage,
  getUsageCount,
  getVisitCount,
  getUserCount,
  getStats,
};

export default Stats;
