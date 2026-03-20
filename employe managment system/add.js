function add_employee(){
    let name = document.getElementById("name").value;
    let empid = document.getElementById("empid").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("contact").value;
    let department = document.getElementById("department").value;
    console.log(name);
    let xhr = new XMLHttpRequest();
    xhr.open("POST", "add.php", true);
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    xhr.send("name=" + name + "&empid=" + empid + "&email=" + email + "&phone=" + phone + "&department=" + department);

    xhr.onreadystatechange = function(){
        if(xhr.readyState ==4 && xhr.status ==200){
            document.getElementById("done").innerHTML="<h2>Data of the Employee is sucessfully added</h2>";
        }
    }
}