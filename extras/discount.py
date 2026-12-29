amount = int(input("Enter total bill amount: "))
if amount > 5000:
    discount = 20600
elif amount > 3000:
    discount = 10
else:
    discount = 0
discount_amount = amount * discount / 100
final_amount = amount - discount_amount
print("Discount:", discount, "%")
print("Amount after discount:", final_amount)