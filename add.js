const students = [
    { name: "Hifza", class: "5", totalFee: 1000, paid: 1000 },
    { name: "Shahwaiz", class: "6", totalFee: 1200, paid:0 },
    { name: "Sadia", class: "3", totalFee: 1000, paid: 300 },
     { name: "Maryam", class: "1", totalFee: 1200, paid: 1200 },
      { name: "Enshara", class: "8", totalFee: 1500, paid: 600 },
       { name: "Anamta", class: "5", totalFee: 1000, paid: 0},
        { name: "zainab", class: "10", totalFee: 1000, paid: 1000 },
         { name: "Sakina", class: "7", totalFee: 1000, paid: 300 },
    { name: "Javed", class: "11", totalFee: 1000, paid: 300 },
    { name: "Sajid", class: "8", totalFee: 1000, paid: 0 },
    { name: "Amna", class: "8", totalFee: 1000, paid: 0 },  

     { name: "Ayesha", class: "8", totalFee: 1000, paid: 0 },
];




function getStatus(student) {
    if (student.paid === 0) {
        return "Unpaid ";
    } else if (student.paid < student.totalFee) {
        return "Partial ";
    } else {
        return "Paid ";
    }
}

function searchStudent() {
    let name = document.getElementById('name').value.toLowerCase();
    let classInput = document.getElementById('class').value.toLowerCase();
    let resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '';

    let student = students.find(s => 
        s.name.toLowerCase() === name && 
        s.class.toLowerCase() === classInput
    );

    if (student) {
        let remaining = student.totalFee - student.paid;
        let status = getStatus(student);

        resultDiv.innerHTML = `
            <h3>Student Details</h3>
            <p><strong>Name:</strong> ${student.name}</p>
            <p><strong>Class:</strong> ${student.class}</p>
            <p><strong>Total Fee:</strong> Rs. ${student.totalFee}</p>
            <p><strong>Paid:</strong> Rs. ${student.paid}</p>
            <p><strong>Remaining:</strong> Rs. ${remaining}</p>
            <p><strong>Status:</strong> ${status}</p>
        `;
    } else {
        resultDiv.innerHTML = '<p>No student found</p>';
    }
}