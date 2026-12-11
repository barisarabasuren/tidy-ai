# React Ant Design Frontend

This project is a simple React application using Ant Design components, featuring mock data and no login functionality.

## Project Structure

```
react-antd-frontend
├── public
│   ├── index.html          # Main HTML file
│   └── favicon.ico         # Favicon for the application
├── src
│   ├── components          # Contains reusable components
│   │   └── ExampleComponent.tsx  # Example component using Ant Design
│   ├── pages               # Contains page components
│   │   └── HomePage.tsx    # Main page of the application
│   ├── mock                # Contains mock data
│   │   └── mockData.ts     # Mock data used in the application
│   ├── styles              # Contains global styles
│   │   └── global.css      # Global CSS styles
│   ├── App.tsx             # Main application component
│   ├── index.tsx           # Entry point for the React application
│   └── react-app-env.d.ts   # TypeScript definitions for the React app environment
├── package.json            # npm configuration file
├── tsconfig.json           # TypeScript configuration file
├── .gitignore              # Files and directories to ignore by Git
├── README.md               # Documentation for the project
└── deployment              # Deployment configuration
    └── deploy-template.yaml # Template for deployment configuration
```

## Getting Started

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd react-antd-frontend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to view the application.

## Usage

- The main page is located at `/` and displays content using the `ExampleComponent`.
- Mock data is provided in `src/mock/mockData.ts` and can be utilized within components.

## Deployment

Refer to the `deployment/deploy-template.yaml` for deployment configurations suitable for cloud services or Kubernetes.

## License

This project is licensed under the MIT License.