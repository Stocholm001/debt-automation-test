
// const CRITERIA_TYPE = {
//     LOADTEXT: true,
//     CRITERIA: false,
//   };
//test-data\variableCriteria.js
const CRITERIA_TYPE = {
  LOADTEXT: 'LOADTEXT',
  CRITERIA: 'CRITERIA'
};


  function todayPlusDaysLocalYYYYMMDD(days) {
    const d = new Date();
    d.setHours(12, 0, 0, 0); // fix timezone issue
    d.setDate(d.getDate() + days);
  
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
  
    return `${y}-${m}-${day}`;
  }


const DEVICE_OPTIONS ={
  DeviceContractOnly: 'Y',
  NonDeviceContract: 'N',
  ALL: 'A'

}  


const NEGO_OPTIONS ={
  Nego: 'O',
  NotNego: 'N',
  ALL: 'A'

}  


const WOC_OPTIONS ={
  Woc: 'Y',
  NotWoc: 'N',
  ALL: 'A'

}  

const EXEMPT_OPTIONS ={
  ExemptOnly: 'Y',
  NotExempt: 'N',
  ALL: 'A'

}



const runTimeOptions ={
  Daily: 'D',
  Weekly: 'W',
  BillCycle: 'B',
  OneTimeOnly: 'O',
  Monthly: 'M'
}




module.exports = { CRITERIA_TYPE, 
  DEVICE_OPTIONS, 
  NEGO_OPTIONS, 
  WOC_OPTIONS, 
  EXEMPT_OPTIONS,  
  todayPlusDaysLocalYYYYMMDD, 
  runTimeOptions };