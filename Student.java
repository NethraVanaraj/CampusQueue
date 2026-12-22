class Student {

    String name;
    String registerNumber;
    int tokenNumber;

    Student(String name, String registerNumber, int tokenNumber) {
        this.name = name;
        this.registerNumber = registerNumber;
        this.tokenNumber = tokenNumber;
    }

    void displayDetails() {
        System.out.println("Student Name: " + name);
        System.out.println("Register Number: " + registerNumber);
        System.out.println("Token Number: CQ" + tokenNumber);
        System.out.println("----------------------");
    }
}