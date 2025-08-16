var selectdeRow = null;
function onFormSubmit(e){
    event.preventDefault();
        var formData=readFormData();
        if(selectdeRow==null){
            insertNewRecord(formData);
        }
        else{

        }
}
function readFormData() {
    var formData = {};
    formData["productcode"] = document.getElementById("product code").value;
    formData["productname"] = document.getElementById("product name").value;
    formData["productprice"] = document.getElementById("product price").value;
    formData["qty"] = document.getElementById("qty").value;
    return formData;
}
function insertNewRecord(data) {
    var table = document.getElementById("storelist".getElementByTagName("tbody")[0]);
    var newRow = table.insertRow(table.length);
    var cell1 = newRow.insertCell(0);
        cell1.innerHtml = data.productCode;
    var cell2 = newRow.insertCell(1);
        cell2.innerHtml = data.productname;
    var cell3 = newRow.insertCell(2);
        cell3.innerHtml = data.productprice;
    var cell4 = newRow.insertCell(3);
        cell4.innerHtml = data.qty;
    var cell5 = newRow.insertCell(4);
        cell5.innerHtml = '<button>Edit</button> <button>Delete</button>';

}
function onEdit(){
    selectdeRow = 
}