const instructor = {
  name: 'Garrett',
  skills: ['html', 'css', 'javascript'],
  sayHello() {
    console.log(`Hello my name is ${this.name}. I am your instructor`);
  },
  teach() {
//    this.skills.forEach(function (s) {    // activate for undefined
    this.skills.forEach((s) => {            // activate for Garrett
      // console.log(this);
      console.log(`Hey, I'm ${this?.name} I will teach you ${s.toUpperCase()}`);
    });
  },
};
instructor.sayHello();
instructor.teach();

