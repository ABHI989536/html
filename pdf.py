student = {"name": "Anu", "age": 20, "course": "python"}

for i, j in student.items():
    print(i, "->", j)

students = {"Arun": 80, "Anu": 90, "Rahul": 75}
for i in students.keys():
    print(i)

marks = {"Python":80, "Java": 75, "HTML": 90}
total = 0
for i in marks.values():
    total = total + i
print("Total marks:", total)

numbers = {"a": 10, "b": 15, "c": 20, "d": 7, "e": 8}
for i, j in numbers.items():
    if j%2 == 0:
        print(i, j, "is even")
    else:
        print(i, j, "is odd")


student = {"Arun": 20, "Anu": 21, "Rahul": 22, "Ravi": 23, "Ramesh": 24}
print("Even age students:")
for i, j in student.items():
    if j%2 == 0:
        print(i, "->", j)

print("Odd age students:")
for i, j in student.items():
    if j%2 != 0:
        print(i, "->", j)