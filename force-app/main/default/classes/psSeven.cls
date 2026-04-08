public with sharing class psSeven {

    @AuraEnabled(cacheable=true)
    public static list<contact> getContacts() {

        list<contact>contacts=[select Name,Email,Account.Name,LeadSource from contact];
        return contacts;
    }
}