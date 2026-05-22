document.getElementById("customerForm").addEventListener("submit", function(e){

    e.preventDefault();

    alert("Customer Added Successfully!");

    this.reset();

});