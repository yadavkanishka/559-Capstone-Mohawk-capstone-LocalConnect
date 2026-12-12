# LocalConnect

### A Local Collaboration Platform

LocalConnect is a web-based collaboration platform developed as part of the Computer Systems Technology – Software Development Capstone at Mohawk College. It enables users to discover collaboration opportunities, create project listings, share their skills, and connect with people based on their interests and location.

**Live Application:** https://localconnect-ufby.onrender.com/

**GitHub Repository:** https://github.com/yadavkanishka/559-Capstone-Mohawk-capstone-LocalConnect

---

## Project Overview

LocalConnect provides a centralized platform where users can create profiles, publish collaboration opportunities, browse projects, and manage collaboration requests.

The application includes authentication, profile management, collaboration post management, search functionality, and administrative capabilities.

## Features

### User Authentication
- User registration and login.
- Password validation and secure password hashing.
- Session-based authentication.
- Protected pages and logout functionality.
- Role-based access control.

### User Profile Management
- Create and update user profiles.
- Manage personal information, skills, interests, location, and biography.
- View public member profiles.

### Collaboration Posts
- Create, view, edit, and delete collaboration posts.
- Display collaboration opportunities.
- Restrict post modifications to their owners.

### Collaboration Requests
- Send collaboration requests to other users.
- Manage received and sent requests.
- Accept or decline collaboration requests.

### Search and Discovery
- Search collaboration opportunities.
- Filter and sort available posts.
- Discover projects based on relevant information such as skills and location.

### Administration
- Administrator access and role-based permissions.
- User and content management capabilities.

## Technology Stack

| Category | Technology |

| Frontend | HTML, CSS, JavaScript |
| Backend | PHP |
| Database | MySQL |
| Database Hosting | Aiven |
| Application Hosting | Render |
| Local Development | MAMP |
| Version Control | Git and GitHub |
| Unit Testing | Jest |
| Functional Testing | Cypress |
| HTTP Request Testing | Postman |
| Security Assessment | OWASP ZAP |
| Performance and Accessibility Auditing | Google Lighthouse |

## Application Architecture

LocalConnect uses a PHP-based server-side architecture with a MySQL relational database.

- **Frontend:** HTML, CSS, and JavaScript provide the user interface.
- **Backend:** PHP manages application logic, authentication, session handling, form processing, and database operations.
- **Database:** MySQL stores user accounts, profiles, collaboration posts, requests, and other application data.
- **Deployment:** The PHP application is hosted on Render, while the MySQL database is hosted through Aiven.

## Local Installation and Setup

### Prerequisites

- MAMP or another local PHP and MySQL development environment.
- PHP with PDO MySQL support.
- MySQL.
- Git.

### 1. Clone the Repository

git clone https://github.com/yadavkanishka/559-Capstone-Mohawk-capstone-LocalConnect.git


### 2. Move the Project

Place the project folder inside the MAMP htdocs directory.

### 3. Create the Database

1. Start Apache and MySQL through MAMP.
2. Open phpMyAdmin.
3. Create a database named localconnect.
4. Import the database schema from database/schema.sql

### 4. Configure Database Connection

Update the database configuration in:

config/db.php


Configure the appropriate database host, database name, username, and password for your local MySQL environment.


### 5. Run the Application

Start Apache and MySQL in MAMP and open:

http://localhost/559-Capstone-Mohawk-capstone-LocalConnect/


## Testing

The application was evaluated using several testing tools:

| Testing Tool | Purpose |

| Jest | Unit testing for password and profile validation, and logging |
| Cypress | Functional testing of login, profiles, posts, requests, search, UI, and security scenarios |
| Postman | HTTP GET and POST request testing |
| OWASP ZAP | Passive security assessment |
| Google Lighthouse | Performance, accessibility, best practices, and SEO evaluation |

### Automated Testing Results

- **Jest:** 15 tests passed across 3 test suites.
- **Cypress:** 35 tests passed across 7 test specification files.

OWASP ZAP and Lighthouse were also used to identify areas for security and accessibility improvements.

