package aula_10;

import java.util.Arrays;

public class TestArrays {

    public static void main(String[] args) {
        // array
        int [] array1 = {2, 3, 5, 7, 11, 13, 17, 19};
        int [] array2 = new int[8];
        // matriz
        int [][] matriz1 = new int[5][];

        System.out.println("Imprimindo array1");
        System.out.println(Arrays.toString(array1));

        array2 = array1;

        for (int i = 0; i < array2.length; i++){
            if (i == 0){
                array2[i] = i;
            } else if (i % 2 ==0) {
                array2[i] = i;
            }
        }

        System.out.println("\n");
        System.out.println("Imprimindo array1");
        System.out.println(Arrays.toString(array1));

        System.out.println("\n");
        System.out.println("Imprimindo matriz");
        for (int i = 0; i < matriz1.length; i++){
            matriz1[i] = new int[i];
            for (int j = 0; j < matriz1[i].length; j++){
                matriz1[i][j] = i * j;
            }
        }
        System.out.println(Arrays.deepToString(matriz1));
    }

    public static void exibirArray(int[] array) {
        System.out.print("<");
        for (int i = 0; i < array.length; i++) {
            // Imprime um elemento
            System.out.print(array[i]);
            // Imprime uma vírgula como delimitador se não for o
            // último elemento
            if ((i+1) < array.length) {
                System.out.print(", ");
            }
        }
        System.out.print(">");
    }
}
