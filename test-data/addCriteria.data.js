const { expect } = require('@playwright/test');



module.exports = {
    ModeField: {
        value:
            // 'TSC',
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
            //'ALL',
            'CB : กรุงเทพมหานครและปริมณฑล',
            // 'CE : ภาคกลางแถบตะวันออก',
            // 'CN : ภาคกลางตอนบน',
            'CW : ภาคกลางแถบตะวันตก',
            // 'NL : ภาคเหนือตอนล่าง',
            'NU : ภาคเหนือตอนบน',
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
                // 'AIR',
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
            //'ALL',
             '11 : Cycle 4-3/11',
            // '12 : Cycle 8-7/12',
            // '13 : Cycle 12-11/13',
             '14 : Cycle 16-15/14',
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

      
      
    
}