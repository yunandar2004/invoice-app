class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
  }
}

// class Student extands Person {
//     constructor (
//         gender, dateOfBirth super (name, age)
//     )
// }

class Student extends Person {
  constructor(name, age, gender, dateOfBirth) {
    super(name, age); // call the parent constructor
    this.gender = gender;
    this.dateOfBirth = dateOfBirth;
  }
}

const student = new Student("yu", 15, "M", "22-9-2004");

console.log(student);
