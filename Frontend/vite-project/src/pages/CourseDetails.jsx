import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import VideoPlayer from '../components/VideoPlayer';

const CourseDetails = () => {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [currentVideo, setCurrentVideo] = useState("");
  const [isEnrolled, setIsEnrolled] = useState(false);

  // Fetch course details
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get course
        const courseRes = await axios.get(
          `http://localhost:5000/courses/${id}`
        );
        setCourse(courseRes.data);

        // Get lessons
        const lessonRes = await axios.get(
          `http://localhost:5000/lessons/course/${id}`
        );
        setLessons(lessonRes.data);

        if (lessonRes.data.length > 0) {
          setCurrentVideo(lessonRes.data[0].video_url);
        }

      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [id]);

  // Enroll in course
  const handleEnroll = async () => {
    try {
      await axios.post(
        'http://localhost:5000/enrollments',
        { course_id: id },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      setIsEnrolled(true);
      alert("Enrolled successfully!");

    } catch (err) {
      console.error(err);
    }
  };

  // Update progress (called from VideoPlayer)
  const updateProgress = async () => {
    try {
      await axios.put(
        'http://localhost:5000/enrollments/progress',
        {
          course_id: id,
          progress: 50 // you can improve logic later
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
    } catch (err) {
      console.error(err);
    }
  };

  if (!course) return <p>Loading...</p>;

  return (
    <div style={styles.container}>
      <h1>{course.title}</h1>
      <p>{course.description}</p>

      {/* Enroll Button */}
      {!isEnrolled && (
        <button style={styles.enrollBtn} onClick={handleEnroll}>
          Enroll Now
        </button>
      )}

      {/* Video Player */}
      <VideoPlayer 
        videoUrl={currentVideo}
        onProgressUpdate={updateProgress}
      />

      {/* Lessons List */}
      <h3>📚 Lessons</h3>
      <div style={styles.lessonList}>
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            style={styles.lessonItem}
            onClick={() => setCurrentVideo(lesson.video_url)}
          >
            ▶ {lesson.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseDetails;


// ================= STYLES =================
const styles = {
  container: {
    padding: '20px',
  },
  enrollBtn: {
    padding: '10px 15px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginBottom: '20px',
  },
  lessonList: {
    marginTop: '20px',
  },
  lessonItem: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    marginBottom: '10px',
    cursor: 'pointer',
  }
};