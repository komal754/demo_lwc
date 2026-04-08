    public with sharing class psFive {

        @AuraEnabled(cacheable=true)
        public static List<Opportunity> getOpp() {
            List<Opportunity> opps = [select Id,Name,StageName,CloseDate,status__c from Opportunity];
            return opps;
        }
    
    @AuraEnabled(cacheable=true)
   public static list<Opportunity> searchedOpp(string searchedValue){
    String searchKey = (searchedValue == null || searchedValue == '') ? '%' : searchedValue + '%';
            List<Opportunity> opps = [select Id,Name,StageName,CloseDate,status__c from Opportunity where Name like :searchedValue + '%' or status__c like :searchedValue + '%'];
return opps;
            
}
@AuraEnabled
  public static void updateOpportunities(List<id> updateoppList,string selectedStatus){ 
    List<Opportunity> opps = [select Id,Name,StageName,CloseDate,status__c from Opportunity where Id in :updateoppList];
    list<opportunity> tobeupdated = new list<opportunity>();
    for(Opportunity opp : opps){
        opportunity o=new opportunity();
        o.id=opp.id;
        o.StageName = selectedStatus;
        tobeupdated.add(o);
    }
    try {
            update tobeupdated;

    } catch (Exception e) {
        
        System.debug('Error: ' + e.getMessage());
    }
  }

}   

    