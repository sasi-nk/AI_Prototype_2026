from flask import Flask, flash, redirect, request, render_template, make_response, url_for
import json
import sys
#import pandas as pd

app = Flask(__name__)

# ------------------------------------------------------------------
# ข้อมูลโปรไฟล์ CV  (แก้ไขข้อมูลตรงนี้ที่เดียว หน้าเว็บจะอัปเดตเอง)
# ข้อความที่อยู่ใน [ ] คือ placeholder ให้แก้เป็นข้อมูลจริงของคุณ
# ------------------------------------------------------------------
PROFILE = {
    "name": "Sasikarn",
    "headline": "Statistics | Khon Kaen University | AI & Data Analytics",
    "location": "Khon Kaen, Thailand",
    "connections": "500+",
    "email": "[your.email]@kkumail.com",
    "about": (
        "I am a statistics student/researcher at the Department of Statistics, "
        "Khon Kaen University, Thailand. I am interested in data analysis, "
        "statistical modelling and building AI prototypes that turn data into "
        "useful decisions. [เพิ่มคำแนะนำตัวเพิ่มเติมของคุณที่นี่ เช่น ความสนใจวิจัย "
        "เป้าหมายอาชีพ และสิ่งที่กำลังมองหา]"
    ),
    "experience": [
        {
            "title": "[Your Position]",
            "org": "Department of Statistics, Khon Kaen University",
            "period": "[Start] - Present",
            "place": "Khon Kaen, Thailand",
            "desc": "[อธิบายหน้าที่และผลงานสำคัญ เช่น งานวิจัย งานสอน หรือโปรเจกต์]",
        },
        {
            "title": "[Previous Position / Internship]",
            "org": "[Company / Organization]",
            "period": "[Start] - [End]",
            "place": "[Location]",
            "desc": "[อธิบายหน้าที่และผลงานสำคัญ]",
        },
    ],
    "education": [
        {
            "school": "Khon Kaen University",
            "degree": "[Bachelor / Master / PhD] in Statistics",
            "period": "[Start] - [End]",
            "desc": "Department of Statistics, Faculty of Science",
        },
    ],
    "roles": ["Statistics", "Data Analysis", "AI Prototype", "Python & Flask"],
    "skills": [   # level = ระดับ 0-100 (ประมาณการ แก้เป็นของจริงได้)
        {"name": "Statistics", "level": 90},
        {"name": "Data Analysis", "level": 85},
        {"name": "Python", "level": 80},
        {"name": "Flask", "level": 70},
        {"name": "HTML / CSS / JavaScript", "level": 70},
        {"name": "R", "level": 75},
        {"name": "Machine Learning", "level": 65},
        {"name": "Data Visualization", "level": 75},
    ],
    "projects": [
        {
            "name": "AI Prototype",
            "desc": "Flask web application prototype developed in the AI Prototype course, "
                    "Department of Statistics, KKU.",
        },
        {
            "name": "[Project Name]",
            "desc": "[อธิบายโปรเจกต์ของคุณสั้นๆ]",
        },
    ],
    "languages": [
        {"name": "Thai", "level": "Native"},
        {"name": "English", "level": "Professional working proficiency"},
    ],
}


@app.route("/")  #บอกว่าเรียกใช้ web ไหน
def helloworld():
    return "Hello, World! Sasikarn"

@app.route("/aiprototype")
def helloKKU():
    return """<h1>AI Prototype</h1> <h2>Department of Statistics, Khon Kaen University</h2>"""

@app.route("/SasikarnCV")
def sasikarn_cv():
    return render_template("sasikarn_cv.html", p=PROFILE)

@app.route('/receive_get', methods=['GET'])
def web_service_API_GET():
    msg = request.args.get('msg')
    name = request.args.get('name')
    print(f'the input message from GET is {msg} from {name}.')
    return f'{msg} from {name} received !'

@app.route('/request_post',methods=['POST']) 
def web_service_API():

    payload = request.data.decode("utf-8")
    inmessage = json.loads(payload) # ทำ json

    print(inmessage)
    
    
    json_data = json.dumps({'y': 'received!'}) # ส่งกลับไปว่าได้รับเเล้ววว
    return json_data

if __name__ == "__main__":   # run code
    app.run(host='0.0.0.0',debug=True,port=5001)#host='localhost' = run on internet ,port=5001
