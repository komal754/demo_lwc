public with sharing class psFour {

 @AuraEnabled
public static list<case> getCases() {
list<case> caseFromQuery=[select ID,Subject,Status,Priority, CreatedDate from case];
return caseFromQuery;
}
    @AuraEnabled(cacheable=true)


public static list<AggregateResult> getCasesCount() {
list<AggregateResult> caseFromQuery=[select status,count(Id) ct from case where status in ('New', 'Working', 'Escalated') group by status ];
return caseFromQuery;
}


}