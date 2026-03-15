# import warnings
# warnings.filterwarnings('ignore')

# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware
# import cv2
# import mediapipe as mp
# import winsound
# import datetime
# import threading                           
# import time              
# import os
# import requests                           

# # -----------------------------
# # FASTAPI SETUP
# # -----------------------------
# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # -----------------------------
# # GLOBAL VARIABLES
# # -----------------------------
# warnings_count = 0
# MAX_WARNINGS = 5
# exam_running = False
# last_warning_reason = "None"
# current_task_id = None   # 🔥 Node ke liye

# multiple_face_start_time = None
# MULTIPLE_FACE_THRESHOLD = 2  # seconds

# # -----------------------------
# # SNAPSHOT FOLDER
# # -----------------------------
# if not os.path.exists("snapshots"):
#     os.makedirs("snapshots")

# # -----------------------------
# # MEDIAPIPE SETUP
# # -----------------------------
# mp_face_mesh = mp.solutions.face_mesh
# face_mesh = mp_face_mesh.FaceMesh(
#     max_num_faces=2,
#     refine_landmarks=True,               
#     min_detection_confidence=0.7,        
#     min_tracking_confidence=0.7
# )

# # -----------------------------
# # SEND SNAPSHOT TO NODE
# # -----------------------------
# def send_snapshot_to_node(image_path, reason):
#     try:
#         with open(image_path, "rb") as img:
#             requests.post(
#                 "http://localhost:3000/api/proctor/log",
#                 files={"image": img},
#                 data={
#                     "taskId": current_task_id,
#                     "reason": reason,
#                     "warnings": warnings_count
#                 },
#                 timeout=5
#             )
#             print("📤 Snapshot sent to Node backend")
#     except Exception as e:
#         print("❌ Node backend error:", e)

# # -----------------------------
# # SAVE SCREENSHOT
# # -----------------------------
# def save_termination_snapshot(frame, reason):
#     timestamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
#     filename = f"snapshots/exam_terminated_{timestamp}.jpg"
#     cv2.imwrite(filename, frame)
#     send_snapshot_to_node(filename, reason)
#     print("📸 Screenshot saved")

# # -----------------------------
# # CAMERA + AI PROCTORING
# # -----------------------------
# def start_camera():
#     global warnings_count, exam_running, last_warning_reason
#     global multiple_face_start_time

#     video = cv2.VideoCapture(0)
#     previous_status = "NORMAL"

#     while video.isOpened() and exam_running:
#         success, frame = video.read()
#         if not success:
#             break

#         rgb_image = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
#         results = face_mesh.process(rgb_image)

#         face_count = 0
#         head_direction = "STRAIGHT"
#         status = "NORMAL"
#         text_color = (0, 255, 0)

#         # -----------------------------
#         # FACE + HEAD DIRECTION
#         # -----------------------------
#         if results.multi_face_landmarks:
#             face_count = len(results.multi_face_landmarks)

#             for face_landmarks in results.multi_face_landmarks:
#                 h, w, _ = frame.shape

#                 nose = face_landmarks.landmark[1]
#                 left_cheek = face_landmarks.landmark[234]
#                 right_cheek = face_landmarks.landmark[454]

#                 nose_x = int(nose.x * w)
#                 left_x = int(left_cheek.x * w)
#                 right_x = int(right_cheek.x * w)

#                 face_center = (left_x + right_x) // 2

#                 if nose_x < face_center - 15:
#                     head_direction = "LOOKING RIGHT"
#                 elif nose_x > face_center + 15:
#                     head_direction = "LOOKING LEFT"
#                 else:
#                     head_direction = "STRAIGHT"

#                 xs = [int(lm.x * w) for lm in face_landmarks.landmark]
#                 ys = [int(lm.y * h) for lm in face_landmarks.landmark]

#                 x1, y1 = min(xs), min(ys)
#                 x2, y2 = max(xs), max(ys)

#                 cv2.rectangle(frame, (x1, y1), (x2, y2), (0,255,0), 2)

#         # -----------------------------   
#         # STATUS LOGIC                 
#         # -----------------------------
#         if face_count == 0:
#             status = "FACE MISSING"
#             text_color = (0, 0, 255)
#             multiple_face_start_time = None

#         elif face_count > 1:
#             status = "MULTIPLE FACES"
#             text_color = (0, 0, 255)

#             if multiple_face_start_time is None:
#                 multiple_face_start_time = time.time()
#             elif time.time() - multiple_face_start_time >= MULTIPLE_FACE_THRESHOLD:
#                 warnings_count += 1
#                 last_warning_reason = "MULTIPLE FACES > 2s"
#                 winsound.Beep(2000, 400)
#                 multiple_face_start_time = None

#         elif head_direction != "STRAIGHT":
#             status = head_direction
#             text_color = (0, 165, 255)
#             multiple_face_start_time = None

#         else:
#             status = "NORMAL"
#             text_color = (0, 255, 0)
#             multiple_face_start_time = None

#         # -----------------------------
#         # WARNING SYSTEM
#         # -----------------------------
#         if status != "NORMAL" and status != previous_status:
#             warnings_count += 1
#             last_warning_reason = status
#             winsound.Beep(2000, 400)
#             print(f"⚠️ {status} at {datetime.datetime.now()}")
#             previous_status = status

#         # -----------------------------
#         # TERMINATE EXAM
#         # -----------------------------
#         if warnings_count >= MAX_WARNINGS:
#             save_termination_snapshot(frame, last_warning_reason)
#             cv2.putText(
#                 frame,
#                 "EXAM TERMINATED",
#                 (80, 240),
#                 cv2.FONT_HERSHEY_SIMPLEX,
#                 1.5,
#                 (0, 0, 255),
#                 4
#             )
#             cv2.imshow("AI Proctoring System", frame)
#             cv2.waitKey(3000)
#             break

#         # -----------------------------
#         # DISPLAY INFO
#         # -----------------------------
#         cv2.putText(frame, f"Status: {status}", (20, 40),
#                     cv2.FONT_HERSHEY_SIMPLEX, 0.9, text_color, 2)

#         cv2.putText(frame, f"Warning: {last_warning_reason}", (20, 80),
#                     cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 0, 255), 2)

#         cv2.putText(frame, f"Warnings: {warnings_count}/{MAX_WARNINGS}", (20, 120),
#                     cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 255, 255), 2)

#         cv2.imshow("AI Proctoring System", frame)

#         if cv2.waitKey(1) & 0xFF == ord("q"):
#             break

#     exam_running = False
#     video.release()
#     cv2.destroyAllWindows()

# # -----------------------------
# # API ROUTES
# # -----------------------------
# @app.post("/start-exam")
# def start_exam(data: dict):
#     global exam_running, warnings_count, last_warning_reason, current_task_id

#     current_task_id = data.get("taskId")   # 🔥 Node se aaya
#     warnings_count = 0
#     last_warning_reason = "None"
#     exam_running = True

#     threading.Thread(target=start_camera).start()
#     return {"message": "Exam Started"}

# @app.post("/tab-switch")
# def tab_switch():
#     global warnings_count, last_warning_reason
#     warnings_count += 1
#     last_warning_reason = "TAB SWITCH DETECTED"
#     winsound.Beep(1500, 300)
#     return {"warnings": warnings_count}





# @app.post("/stop-exam")
# def stop_exam():
#     global exam_running
#     exam_running = False

#     try:
#         cv2.destroyAllWindows()
#         print("🛑 stop-exam API hit → windows destroyed")
#     except:
#         pass

#     return {"message": "Exam stopped"}












import warnings
warnings.filterwarnings('ignore')

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import cv2
import mediapipe as mp
import winsound
import datetime
import threading
import time
import os
import requests

# -----------------------------
# FASTAPI SETUP
# -----------------------------
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# GLOBAL VARIABLES
# -----------------------------
warnings_count = 0
MAX_WARNINGS = 5
exam_running = False
last_warning_reason = "None"
current_task_id = None

multiple_face_start_time = None
MULTIPLE_FACE_THRESHOLD = 2  # seconds

# -----------------------------
# SNAPSHOT FOLDER
# -----------------------------
os.makedirs("snapshots", exist_ok=True)

# -----------------------------
# MEDIAPIPE SETUP
# -----------------------------
mp_face_mesh = mp.solutions.face_mesh
face_mesh = mp_face_mesh.FaceMesh(
    max_num_faces=2,
    refine_landmarks=True,
    min_detection_confidence=0.7,
    min_tracking_confidence=0.7
)

# -----------------------------
# SEND SNAPSHOT TO NODE
# -----------------------------
def send_snapshot_to_node(image_path, reason):
    try:
        with open(image_path, "rb") as img:
            requests.post(
                "http://localhost:3000/api/proctor/log",
                files={"image": img},
                data={
                    "taskId": current_task_id,
                    "reason": reason,
                    "warnings": warnings_count
                },
                timeout=5
            )
            print("📤 Snapshot sent to Node backend")
    except Exception as e:
        print("❌ Node backend error:", e)

# -----------------------------
# SAVE TERMINATION SNAPSHOT
# -----------------------------
def save_termination_snapshot(frame, reason):
    timestamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"snapshots/exam_terminated_{timestamp}.jpg"
    cv2.imwrite(filename, frame)
    send_snapshot_to_node(filename, reason)
    print("📸 Screenshot saved")

# -----------------------------
# CAMERA + AI PROCTORING
# -----------------------------
def start_camera():
    global warnings_count, exam_running, last_warning_reason
    global multiple_face_start_time

    print("🎥 Camera started")
    video = cv2.VideoCapture(0)
    previous_status = "NORMAL"

    while True:

        # 🔥 STOP BUTTON SAFE EXIT
        if not exam_running:
            print("🛑 Stop signal received → closing camera")
            break

        success, frame = video.read()
        if not success:
            break

        rgb_image = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        results = face_mesh.process(rgb_image)

        face_count = 0
        head_direction = "STRAIGHT"
        status = "NORMAL"
        text_color = (0, 255, 0)

        # -----------------------------
        # FACE + HEAD DIRECTION
        # -----------------------------
        if results.multi_face_landmarks:
            face_count = len(results.multi_face_landmarks)

            for face_landmarks in results.multi_face_landmarks:
                h, w, _ = frame.shape

                nose = face_landmarks.landmark[1]
                left_cheek = face_landmarks.landmark[234]
                right_cheek = face_landmarks.landmark[454]

                nose_x = int(nose.x * w)
                left_x = int(left_cheek.x * w)
                right_x = int(right_cheek.x * w)

                face_center = (left_x + right_x) // 2

                if nose_x < face_center - 15:
                    head_direction = "LOOKING RIGHT"
                elif nose_x > face_center + 15:
                    head_direction = "LOOKING LEFT"
                else:
                    head_direction = "STRAIGHT"

                xs = [int(lm.x * w) for lm in face_landmarks.landmark]
                ys = [int(lm.y * h) for lm in face_landmarks.landmark]

                cv2.rectangle(
                    frame,
                    (min(xs), min(ys)),
                    (max(xs), max(ys)),
                    (0, 255, 0),
                    2
                )

        # -----------------------------
        # STATUS LOGIC
        # -----------------------------
        if face_count == 0:
            status = "FACE MISSING"
            text_color = (0, 0, 255)
            multiple_face_start_time = None

        elif face_count > 1:
            status = "MULTIPLE FACES"
            text_color = (0, 0, 255)

            if multiple_face_start_time is None:
                multiple_face_start_time = time.time()
            elif time.time() - multiple_face_start_time >= MULTIPLE_FACE_THRESHOLD:
                warnings_count += 1
                last_warning_reason = "MULTIPLE FACES > 2s"
                winsound.Beep(2000, 400)
                multiple_face_start_time = None

        elif head_direction != "STRAIGHT":
            status = head_direction
            text_color = (0, 165, 255)
            multiple_face_start_time = None

        else:
            status = "NORMAL"
            text_color = (0, 255, 0)
            multiple_face_start_time = None

        # -----------------------------
        # WARNING SYSTEM
        # -----------------------------
        if status != "NORMAL" and status != previous_status:
            warnings_count += 1
            last_warning_reason = status
            winsound.Beep(2000, 400)
            print(f"⚠️ {status}")
            previous_status = status

        # -----------------------------
        # TERMINATE EXAM
        # -----------------------------
        # -----------------------------
        # TERMINATE EXAM (AUTO SUBMIT)
        # -----------------------------
        if warnings_count >= MAX_WARNINGS:
            print("🚨 Cheating limit reached")

            # 📸 SAVE SNAPSHOT
            save_termination_snapshot(frame, last_warning_reason)

            # 📤 AUTO SUBMIT TASK (🔥 MAIN LOGIC)
            try:
                requests.post(
                    "http://localhost:3000/api/task/submit",
                    json={"taskId": current_task_id},
                    timeout=5
                )
                print("✅ Task auto-submitted due to cheating")
            except Exception as e:
                print("❌ Auto submit failed:", e)

            # 🛑 SHOW TERMINATION MESSAGE
            cv2.putText(
                frame,
                "EXAM TERMINATED",
                (80, 240),
                cv2.FONT_HERSHEY_SIMPLEX,
                1.5,
                (0, 0, 255),
                4
            )

            cv2.imshow("AI Proctoring System", frame)
            cv2.waitKey(3000)

            # 🧹 STOP CAMERA LOOP
            exam_running = False
            break

        # -----------------------------
        # DISPLAY
        # -----------------------------
        cv2.putText(
            frame,
            f"Status: {status}",
            (20, 40),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.9,
            text_color,
            2
        )

        cv2.putText(
            frame,
            f"Warnings: {warnings_count}/{MAX_WARNINGS}",
            (20, 80),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.9,
            (0, 255, 255),
            2
        )

        cv2.imshow("AI Proctoring System", frame)

        if cv2.waitKey(1) & 0xFF == ord("q"):
            break

    # 🔥 CLEAN EXIT (NO FREEZE)
    exam_running = False
    video.release()
    cv2.destroyAllWindows()
    print("✅ Camera closed safely")

# -----------------------------
# API ROUTES
# -----------------------------
@app.post("/start-exam")
def start_exam(data: dict):
    global exam_running, warnings_count, last_warning_reason, current_task_id

    current_task_id = data.get("taskId")
    warnings_count = 0
    last_warning_reason = "None"
    exam_running = True

    threading.Thread(target=start_camera, daemon=True).start()
    return {"message": "Exam Started"}

@app.post("/tab-switch")
def tab_switch():
    global warnings_count, last_warning_reason
    warnings_count += 1
    last_warning_reason = "TAB SWITCH DETECTED"
    winsound.Beep(1500, 300)
    return {"warnings": warnings_count}

@app.post("/stop-exam")
def stop_exam():
    global exam_running
    exam_running = False   # 🔥 SAFE STOP SIGNAL
    return {"message": "Exam stopped"}
