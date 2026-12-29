words = ["apple" , "banana", "cat" , "orange"]
lengths = [len(word) for word in words]
print(lengths)

numbers = [5, 12, 8, 20, 3, 15, 25]
result = [num for num in numbers if num > 10]
print(result)

numbers = (3, 2, 2, 4, 8, 5, 2, 6, 45, 2)
result = numbers.count(2)
print(result)
