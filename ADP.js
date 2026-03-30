var Student = /** @class */ (function () {
    function Student(n, a, d) {
        this.name = n;
        this.age = a;
        this.dept = d;
    }
    Student.prototype.display = function () {
        console.log("Name: " + this.name);
        console.log("Age : " + this.age);
        console.log("Department : " + this.dept);
    };
    return Student;
}());
var S1 = new Student("Athisha", 18, "BE CSE");
S1.display();
