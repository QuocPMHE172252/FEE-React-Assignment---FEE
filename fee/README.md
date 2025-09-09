# Quiz Application - Frontend Task

A modern, responsive quiz application built with HTML, CSS, and JavaScript.

##  Project Structure

```
QuocPM4.FEE.Task1/
home.html                 # Home page
 about.html                 # About page
 contact.html               # Contact page
 quizzes.html               # Quizzes listing page
 Auth/                      # Authentication pages
    login.html            # Login page
    register.html         # Registration page
 Eror/                      # Error pages
    403.html              # 403 Forbidden page
    404.html              # 404 Not Found page
 Management/                # Admin management pages
    quiz-management.html  # Quiz management
    question-management.html # Question management
    user-management.html  # User management
    role-management.html  # Role management
 shared/                    # Shared components
     header.html           # Common header component
     footer-management.html # Management footer
     include.js            # JavaScript include utility
```

##  Features

### Public Pages
- **Home Page**: Welcome section with quiz illustration and featured quizzes
- **About Page**: Company information and team showcase
- **Contact Page**: Contact form and company information
- **Quizzes Page**: Browse and take quizzes with code input

### Authentication
- **Login Page**: User authentication form
- **Register Page**: User registration with multi-column layout

### Error Pages
- **404 Page**: Custom not found page with animated question mark
- **403 Page**: Forbidden access page

### Management System
- **Quiz Management**: Create, edit, and manage quizzes
- **Question Management**: Add questions with multiple choice answers
- **User Management**: User CRUD operations with search and pagination
- **Role Management**: Role-based access control

##  Design Features

- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Modern UI**: Clean, professional design with consistent color scheme
- **Component Architecture**: Reusable header and footer components
- **Interactive Elements**: Hover effects, form validation, and smooth transitions
- **Accessibility**: Semantic HTML and proper ARIA labels

##  Technologies Used

- **HTML5**: Semantic markup and modern features
- **CSS3**: Custom properties, Grid, Flexbox, and animations
- **JavaScript**: ES6+ features for component inclusion
- **Responsive Images**: Optimized images from Unsplash

##  Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

##  Getting Started

1. Clone the repository:
```bash
git clone <repository-url>
cd QuocPM4.FEE.Task1
```

2. Open any HTML file in your browser or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

3. Navigate to `http://localhost:8000` in your browser

##  Pages Overview

### Public Pages
- `home.html` - Home page with hero section and quiz cards
- `about.html` - About page with team information
- `contact.html` - Contact form and company details
- `quizzes.html` - Quiz listing and code input

### Authentication
- `Auth/login.html` - User login form
- `Auth/register.html` - User registration form

### Error Pages
- `Eror/404.html` - Custom 404 error page
- `Eror/403.html` - Custom 403 error page

### Management
- `Management/quiz-management.html` - Quiz CRUD operations
- `Management/question-management.html` - Question and answer management
- `Management/user-management.html` - User management with search
- `Management/role-management.html` - Role management system

##  Key Components

### Shared Components
- **Header** (`shared/header.html`): Navigation with logo and user avatar
- **Footer** (`shared/footer-management.html`): Management pages footer
- **Include Script** (`shared/include.js`): Dynamic component loading

### Styling
- CSS Custom Properties for consistent theming
- Responsive grid layouts
- Modern button and form styling
- Smooth animations and transitions

##  Notes

- All pages use relative paths for easy deployment
- Components are loaded dynamically using JavaScript
- Forms are styled but not connected to backend (frontend only)
- Images are sourced from Unsplash for demonstration

##  Author

**QuocPM4** - Frontend Development Task

##  License

This project is created for educational purposes.
