print("Select an option:")
print("1. Fibonacci Series")
print("2. Check Armstrong Number")
print("3. Check Palindrome")
choice = input("Enter choice (1/2/3): ")

if choice == '1':
    n = int(input("Enter the number of terms for Fibonacci series: "))
    fib_series = []
    a, b = 0, 1
    for _ in range(n):
        fib_series.append(a)
        a, b = b, a + b
    print("Fibonacci series:")
    print(fib_series)

elif choice == '2':
    number = int(input("Enter a number to check if it's an Armstrong number: "))
    num_str = str(number)
    power = len(num_str)
    total = 0
    for digit in num_str:
        total += int(digit) ** power
    if total == number:
        print(f"{number} is an Armstrong number.")
    else:
        print(f"{number} is not an Armstrong number.")

elif choice == '3':
    value = input("Enter a string or number to check if it's a palindrome: ")
    value_str = str(value)
    if value_str == value_str[::-1]:
        print(f"'{value}' is a palindrome.")
    else:
        print(f"'{value}' is not a palindrome.")

else:
    print("Invalid choice.")
