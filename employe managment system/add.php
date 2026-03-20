<?php
include "db.php";
function addemployee($conn,$name,$empid,$email,$phone,$department){
    $query = "INSERT INTO `employee_details`(`Emp Id`, `Emp. Name`, `Department`, `Contact No.`, `Email Id`) VALUES ('$empid','$name','$department','$phone','$email')";
    return mysqli_query($conn,$query);

}
$name = $_POST["name"];
$empid =$_POST["empid"];
$email =$_POST["email"];
$phone =$_POST["phone"];
$department = $_POST["department"];

addemployee($conn,$name,$empid,$email,$phone,$department);
?>