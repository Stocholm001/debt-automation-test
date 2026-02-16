function isTodaySafe(dateValue) {
    if (!dateValue) return false;
  
    const dbDate = new Date(dateValue);
    const today = new Date();
  
    const dbStr = dbDate.toISOString().slice(0, 10);
    const todayStr = today.toISOString().slice(0, 10);
  
    return dbStr === todayStr;
  }


  module.exports = { isTodaySafe };