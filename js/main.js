// Student Class

class Student {

    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        if (name.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name;

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // Grade 1 Setter

    set grade1(value) {

        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            throw new Error("درجة المادة الأولى يجب أن تكون من 0 إلى 100");
        }

        this.#grade1 = Number(value);
    }

    // Grade 2 Setter

    set grade2(value) {

        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            throw new Error("درجة المادة الثانية يجب أن تكون من 0 إلى 100");
        }

        this.#grade2 = Number(value);
    }

    // Grade 3 Setter

    set grade3(value) {

        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            throw new Error("درجة المادة الثالثة يجب أن تكون من 0 إلى 100");
        }

        this.#grade3 = Number(value);
    }

    // Attendance Setter

    set attendance(value) {

        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }

        this.#attendance = Number(value);
    }

    // Calculate Average

    get average() {

        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;

    }

}


// Students Array

let studentsList = [];


// Get HTML Elements

let studentName = document.getElementById("studentName");

let grade1 = document.getElementById("grade1");
let grade2 = document.getElementById("grade2");
let grade3 = document.getElementById("grade3");

let attendance = document.getElementById("attendance");

let addBtn = document.getElementById("addBtn");
let mercyBtn = document.getElementById("mercyBtn");

let errorBox = document.getElementById("errorBox");
let studentsBox = document.getElementById("studentsBox");
let reportBox = document.getElementById("reportBox");


// Add Student Button

addBtn.onclick = function () {

    try {

        let student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        errorBox.classList.add("d-none");

        studentsBox.innerHTML = "";

        studentsList.forEach(function (student, index) {

            let item = document.createElement("div");

            item.className = "student-item";

            let name = document.createElement("strong");
            name.textContent = (index + 1) + " - " + student.name;

            let average = document.createElement("p");
            average.textContent =
                "متوسط الدرجات: " + student.average.toFixed(2);

            item.appendChild(name);
            item.appendChild(average);

            studentsBox.appendChild(item);

        });

        // Clear Inputs

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    }

    catch (error) {

        errorBox.innerText = error.message;

        errorBox.classList.remove("d-none");

    }

};


// Mercy Committee Button

mercyBtn.onclick = function () {

    // Filter: Get students with average between 40 and 49

    let failedStudents = studentsList.filter(function (student) {

        return student.average >= 40 && student.average <= 49;

    });


    // Map: Add 5 mercy marks

    let newAverages = failedStudents.map(function (student) {

        return {
            name: student.name,
            average: Math.min(student.average + 5, 100)
        };

    });


    // Reduce: Calculate total averages

    let total = newAverages.reduce(function (sum, student) {

        return sum + student.average;

    }, 0);


    // Calculate General Average

    let generalAverage = 0;

    if (newAverages.length > 0) {

        generalAverage = total / newAverages.length;

    }


    // Display Report

    if (newAverages.length === 0) {

        reportBox.innerHTML = `
            <h6>التقرير النهائي</h6>
            <p>عدد الطلاب المتعثرين: 0</p>
            <p>لا يوجد طلاب تنطبق عليهم شروط لجنة الرأفة.</p>
            <p>المتوسط العام بعد الرأفة: 0</p>
        `;

    }

    else {

        let names = "";

        newAverages.forEach(function (student) {

            names += `
                <li>
                    ${student.name}
                    - المتوسط بعد الرأفة:
                    ${student.average.toFixed(2)}
                </li>
            `;

        });


        reportBox.innerHTML = `
            <h6>التقرير النهائي للجنة الرأفة</h6>

            <p>
                عدد الطلاب المتعثرين:
                ${newAverages.length}
            </p>

            <p>أسماء الطلاب ومتوسطاتهم الجديدة:</p>

            <ul>
                ${names}
            </ul>

            <p>
                المتوسط العام بعد الرأفة:
                ${generalAverage.toFixed(2)}
            </p>
        `;

    }

};
