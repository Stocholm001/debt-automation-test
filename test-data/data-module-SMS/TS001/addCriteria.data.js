
const { 
        CRITERIA_TYPE,
        DEVICE_OPTIONS, 
        NEGO_OPTIONS,
        WOC_OPTIONS,
        EXEMPT_OPTIONS,  
        todayPlusDaysLocalYYYYMMDD,
        runTimeOptions
        } = require('../TS001/variableCriteria');

const today = new Date().toISOString().split('T')[0];




const datasets = {

  
 A: {

    UserID: {
        value: 'ALOAB571'
        //*ต้องเปลี่ยนตาม Username และ Password ที่ใช้ Login */
     
         },

    criteriaType: {
       value: CRITERIA_TYPE.LOADTEXT
       //value: CRITERIA_TYPE.CRITERIA
    
        },

    autoAssign: {
        //value: true
        value: true

    },

    ModeField: {
        value:
            //'TSC',
            'TS'
        
    },

    Description: {
        value:{
            Text: 'AutomateTest1',
        }
    },

    regionCodeField: {
        value:[
            //'Select All',
            'ALL',
            // 'CB : กรุงเทพมหานครและปริมณฑล',
            // 'CE : ภาคกลางแถบตะวันออก',
            // 'CN : ภาคกลางตอนบน',
            // 'CW : ภาคกลางแถบตะวันตก',
            // 'NL : ภาคเหนือตอนล่าง',
            // 'NU : ภาคเหนือตอนบน',
            // 'SL : ภาคใต้ตอนล่าง',
            // 'SU : ภาคใต้ตอนบน',
            // 'XL : ภาคตะวันออกเฉียงเหนือตอนล่าง',
            // 'XU : ภาคตะวันออกเฉียงเหนือตอนบน',
            // 'XX : No Region Code',

        ]
    },


    CompanyCode: {
        value:[
            // 'Select All',
            // 'AIR : ADVANCED INTERNET REVOLUTION CO.,LTD.',
            // 'AIS : Advanced Info Service Public Company Limited',
            'AWN : Advanced Wireless Network Co.,Ltd.',
            // 'CSL : CS LoxInfo Public Company Limited',
            // 'DPC : Digital Phone Co., Ltd.',
            // 'SBN : Super Broadband Network Company Limited',
            // 'TBB : Triple T Broadband PCL',

        ]
    },
    companyTypeAllOption: {
        value: true 
    },
    companyTypeAll: {
        value:[
            //'AIR',
            // 'AIS',
            'AWN',
            // 'CSL',
            // 'DPC',
            // 'SBN',
            // 'TBB',
        ]
    },
    
    companyTypemulltiSelect: {
        ComCode: [
                 //'AIR',
                'AWN'
            ],
         ComType: [
                // 'AIR/AIR : Air Net',
                'AWN/AWN : Mobile 3G',
                // 'AWN/AWN-FVOIP : Fixed Line'
            ],

        
    },

    billCycleField: {
        value:[
            //'Select All',
            'ALL',
            //  '11 : Cycle 4-3/11',
            // '12 : Cycle 8-7/12',
            // '13 : Cycle 12-11/13',
            //  '14 : Cycle 16-15/14',
            // '17 : Cycle 28-27/17',
        ]
    },

    paymentTypeField: {
        value:[
            //'Select All',
            'ALL',
            // 'Bank Debit',
            // 'Cash',
            // 'Credit Card Debit',
            // 'eBPP',

        ]
        
    },


    ByPassExemptCode76: {
        value: false
        
    },


    BroadbandCheckbox: {
        value: true
    },


    CollectionSegmentOptions:{
        value:[
            'ALL',
            // 'A45',
            // 'A45-B',
            // 'A60-AA',
            // 'A60-D',
            // 'Corp-Ps',
            // 'A60-SP',
            
        ]
    },

    DeviceContractRadio:{
        value:
            //DEVICE_OPTIONS.DeviceContractOnly,
            DEVICE_OPTIONS.NonDeviceContract,
            // DEVICE_OPTIONS.ALL,

    },

    DebtAmount:{
        From:{
            value: '1'
        },

        To:{
            value: '999999'
        }
    },

    DebtAge:{
        From:{
            value: '1'
        },

        To:{
            value: '9999'
        }
    },

    unAssignDat:{
        value: '5'
    },


    CheckLockMode:{
        value: false,
        // value: false,
    },


    
    CreditTerm:{
        value: false,
        // value: false,
    },


    suspendDateField: {
        value: 
                todayPlusDaysLocalYYYYMMDD(0),
                //'2026-01-21'            
                
    },
    
    BAStatusField: {
        value: [
            //'Select All',
            'ALL',
            // 'Active',
            // 'Inactive',
            // 'Marked For Inactive'
            
        ]
    },


    NegoRadioButton:{
        value:
            //NEGO_OPTIONS.Nego,
            //NEGO_OPTIONS.NotNego,
            NEGO_OPTIONS.ALL,

    },

    WocRadioButton:{
        value:
            //WOC_OPTIONS.Woc,
            //WOC_OPTIONS.NotWoc,
            WOC_OPTIONS.ALL,

    },

    ExemptRadioButton:{
        value:
            //EXEMPT_OPTIONS.ExemptOnly,
            EXEMPT_OPTIONS.NotExempt,
            // EXEMPT_OPTIONS.ALL,

    },


    BARegisterDate:{
        From:{
            value:'1993-02-20'
        },
        To:{
            value:'2026-02-05'
        }
    },

        
    CARegisterDate:{
        From:{
            value:'1993-02-20'
        },
        To:{
            value:'2026-02-05'
        }
    },    


    CategoryAndSubCategory:{
        B: ['B/SME', 'B/KEY'], // 'B/SME', 'B/KEY'
        E: ['E/ROY', 'E/TOT'], // 'E/ROY', 'E/TOT'
        G: ['G/EMB', 'G/NON', 'G/GOV', 'G/STA'],   // 'G/EMB', 'G/NON', 'G/GOV', 'G/STA'
        I: ['I/AIS'], // 'I/AIS', 'I/PRE'
        R: ['R/FOR', 'R/THA'], // 'R/FOR', 'R/THA'
    },


    AssignJobField:{
        value: 'PRE-DD',
        // value: 'POST-DD'
    },

    SendIVRRobotFlag: {
        value: false

    },


    MsgID:{
        MainIvrRobotTrue:[
            'MSAD000395',
        ],
        MainIvrRobotFalse:[
            'MSAD000074',
        ],
        Second:[
            'MSAD000249',
            'MSAD000378',
            'MSAD000389',
        ]
    },

    filePath:{
        value: 'C:\\Users\\aloab571\\Documents\\Test1.txt',

    },

    MobileStatusModeTS: {
        value:
            //'TS',
            'Select All'
        
    },

    DueDay: {
        value:
            //'TSC',
            '1'
        
    },

    ProductGroup: {
        value:[
            //'Select All',
            //'ALL',
            'NATURE : ProductGroup',
            'PREFIX : ProductGroup'
        ]
        
    },

    MobileStatusModeTSC: {
        value: 'ALL'
        
    },

    Priority: {
        value: '2'
        
    },

    runTimeSelect: {
        //value: runTimeOptions.Daily 
        //value: runTimeOptions.Weekly
        //value: runTimeOptions.BillCycle
        //value: runTimeOptions.OneTimeOnly
        value: runTimeOptions.Monthly
    },
    
    Weekly: {
        // value: 'Sunday',
        value: 'Monday',
        // value: 'Tuesday',
        // value: 'Wednesday',
        // value: 'Thursday',
        // value: 'Saturday',

    },

    BillCycleNo: {
        value: '11', //11-18

    },
    BillCycleBeforeOrAfter: {
        value: 'B', 
        //AfterOverDue: 'A'
    },
    BillCycleValueDay: {
        value: '10', 
        
    },

    OneTimeOnlyDate: {
        value: '2024-01-03'
        //dateValue: today


    },

    Monthly:{
        value: '26'
    },

    lastDayOfMonthFlag:{
        value: false
    },



    runStartDat: {
        From: 
                todayPlusDaysLocalYYYYMMDD(0),
                //'2026-01-21'            
        To: 
                todayPlusDaysLocalYYYYMMDD(0),
                //'2026-01-30',
                
    },        

 }
      

 


}



const key = process.env.TESTDATA || 'A'; 

if (!datasets[key]) {
  throw new Error(`TESTDATA "${key}" not found`);
}

module.exports = {
  value: datasets[key]
};