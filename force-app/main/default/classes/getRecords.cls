public class getRecords {

@AuraEnabled

public static list<account> records(string searchName) {
    list<account> accList = [select id, name,numberOfEmployees from account where name like :searchName + '%'];
    return accList;
}


@AuraEnabled

public static list<account> getRec() {
    list<account> accList = [select id,industry,phone, name,numberOfEmployees from account ];
    return accList;
}


@AuraEnabled

public static string createRecords(string name,integer noe) {
    Account a=new account();
    a.Name=name;
    a.NumberOfEmployees=noe;
    insert a;
    return a.id;
}
}
