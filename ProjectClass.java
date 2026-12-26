public class ProjectClass {
    public static void main(String[] args) {
        Student student = new Student("Shakti");
        Teacher teacher = new Teacher("Arvind");

        teacher.showName(student);
    }   
}


class Student{
    String name;

    Student(String name){
        this.name = name;
    }
}

class Teacher {
    String name;

    Teacher(String name){
        this.name = name;
    }

    void showName(Student student){
        System.out.println(name + " teaches " + student.name);
    }
}