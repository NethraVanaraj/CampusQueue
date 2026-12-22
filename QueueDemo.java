import java.util.LinkedList;
import java.util.Queue;

public class QueueDemo {

    public static void main(String[] args) {

        Queue<String> waitingQueue = new LinkedList<>();

        // Add students
        waitingQueue.offer("CQ101");
        waitingQueue.offer("CQ102");
        waitingQueue.offer("CQ103");

        System.out.println("Waiting Queue: " + waitingQueue);

        // Display first student
        System.out.println("Next Student: " + waitingQueue.peek());

        // Serve students
        while (!waitingQueue.isEmpty()) {

            String student = waitingQueue.poll();

            System.out.println("Serving: " + student);
        }

        System.out.println("Queue is empty: " + waitingQueue.isEmpty());
    }
}