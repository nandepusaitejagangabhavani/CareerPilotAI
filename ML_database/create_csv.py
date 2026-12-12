
import csv
from pathlib import Path

students = [
    [18, 41, "female", 135],
    [28, 40, "male", 145],
    [18, 62, "female", 135],
    [61, 44, "male", 172],
    [18, 40, "female", 148],
    [22, 70, "female", 146],
    [18, 55, "male", 146],
    [19, 40, "male", 156],
    [18, 38, "female", 146],
    [21, 77, "male", 176],
    [18, 40, "male", 126],
    [18, 53, "female", 132],
    [18, 37, "male", 137],
    [30, 58, "female", 146],
    [18, 42, "male", 142],
    [45, 39, "female", 146],
    [19, 65, "male", 157],
    [35, 61, "male", 157],
    [20, 73, "female", 152],
    [18, 68, "female", 142],
    [20, 80, "male", 147],
    [18, 71, "male", 157],
    [42, 76, "male", 167],
    [18, 68, "female", 157],
    [60, 65, "female", 182],
    [19, 65, "male", 155],
    [19, 63, "female", 157],
    [48, 48, "female", 177],
    [19, 44, "male", 157],
    [52, 75, "female", 168],
    [29, 85, "female", 168],
    [58, 76, "male", 165],
    [19, 46, "female", 168],
    [67, 56, "female", 178],
    [19, 46, "male", 168],
    [24, 31, "female", 168],
    [19, 46, "female", 169],
    [19, 86, "male", 148],
    [19, 46, "female", 168],
    [19, 66, "female", 158],
    [19, 72, "male", 165],
    [19, 76, "female", 148],
    [32, 46, "female", 168],
    [19, 36, "male", 178],
    [19, 75, "female", 168],
    [22, 46, "female", 135],
    [19, 36, "male", 168],
    [72, 46, "female", 136],
    [19, 43, "female", 139],
    [20, 86, "male", 136],
    [19, 46, "female", 137],
    [33, 48, "female", 136],
    [25, 50, "male", 156],
    [19, 70, "female", 136],
    [25, 50, "female", 146],
    [75, 63, "male", 136],
    [19, 50, "female", 166],
    [47, 43, "female", 136],
    [20, 50, "male", 146],
    [19, 50, "female", 136],
    [18, 60, "female", 147],
    [53, 80, "male", 136],
    [19, 40, "female", 141],
    [20, 50, "female", 136],
    [21, 50, "male", 134],
    [62, 46, "female", 136],
    [18, 50, "female", 133],
    [19, 30, "male", 136],
    [21, 50, "female", 152]
]

file_path = Path(__file__).with_name("students.csv")

with open(file_path, "w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)

    writer.writerow([
        "RollNumber",
        "Age",
        "Weight",
        "Gender",
        "Email-ID",
        "Height"
    ])

    for i, student in enumerate(students, start=564):
        roll_number = f"25102A010{i}"
        age, weight, gender, height = student
        email = f"{roll_number.lower()}@mbu.asia"

        writer.writerow([
            roll_number,
            age,
            weight,
            gender,
            email,
            height
        ])

print("69 Students CSV created successfully!")
