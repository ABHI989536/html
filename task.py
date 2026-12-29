student = {
    "name": "John Doe",
    "age": 20,
    "place": "New York"
}
del student["place"]
print(student)

student["pincode"] = "10001"
student["phone"] = "123-456-7890"

print(student)
for i in student.keys():
    print(i)
for i in student.values():
    print(i)
    
for i, j in student.items():
    print(i, "->", j)