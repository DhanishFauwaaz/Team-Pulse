CREATE DATABASE hrms_team_pulse;
USE hrms_team_pulse;
    CREATE TABLE USER_DATA (
        user_id VARCHAR(50) PRIMARY KEY,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL,
        department VARCHAR(100),
        date_of_joining DATE,
        is_active BOOLEAN DEFAULT TRUE
    );
    CREATE TABLE ATTENDANCE (
        attendance_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id VARCHAR(50) NOT NULL,
        time_in DATETIME NOT NULL,
        time_out DATETIME,
        status VARCHAR(50),
        FOREIGN KEY (user_id) REFERENCES USER_DATA(user_id)
    );
        CREATE TABLE LEAVE_REQUESTS (
        leave_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id VARCHAR(50) NOT NULL,
        leave_type VARCHAR(50) NOT NULL,
        start_date DATE NOT NULL,
        end_date DATE NOT NULL,
        reason TEXT,
        status VARCHAR(50) NOT NULL,
        requested_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        admin_id VARCHAR(50),
        FOREIGN KEY (user_id) REFERENCES USER_DATA(user_id),
        FOREIGN KEY (admin_id) REFERENCES USER_DATA(user_id)
    );
    

    

