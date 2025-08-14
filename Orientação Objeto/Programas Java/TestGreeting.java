class TestGreeting {
	public static void main(String[] args) {
		// System.out.println("Hello, cruel world !");
		Greeting x = new Greeting();
		String resultado = x.greet();
		System.out.println(resultado);
		
		System.out.println("segunda forma: " + x.greet());
	}
}