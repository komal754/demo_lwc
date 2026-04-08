public  with sharing class psThreegetRecord {
    @AuraEnabled(cacheable=true)
    public static list<account> getAccountRecords() {
    
    list<account> accList=[select id,name,industry,phone from account];
    return accList;
    }

    @AuraEnabled(cacheable=true)
    public static list<contact> getRelatedContact(List<Id> recordId) {   
    list<contact> conList=[select id,Name, Email, Phone from contact where accountId in :recordId];
    return conList;
    }
    
}