#!/usr/bin/env python3
"""
AI App Builder - Build Custom AI-Powered Applications
Based on the Smart Social Media Scheduler template
"""

import os
import sys
import json
import yaml
import shutil
from pathlib import Path
from typing import Dict, List, Optional
import argparse

class AIAppBuilder:
    """Main AI App Builder class"""
    
    def __init__(self, app_name: str = "My AI App", description: str = ""):
        self.app_name = app_name
        self.description = description
        self.features = []
        self.platforms = []
        self.ai_models = {}
        self.theme = {}
        self.api_config = {}
        self.database_schema = {}
        
    def add_feature(self, feature_name: str, config: Dict = None):
        """Add a feature to the app"""
        self.features.append({
            "name": feature_name,
            "config": config or {}
        })
        print(f"✅ Added feature: {feature_name}")
        
    def add_platform(self, platform_name: str, config: Dict = None):
        """Add a platform integration"""
        self.platforms.append({
            "name": platform_name,
            "config": config or {}
        })
        print(f"✅ Added platform: {platform_name}")
        
    def set_theme(self, theme_config: Dict):
        """Set UI theme configuration"""
        self.theme = theme_config
        print(f"✅ Theme configured")
        
    def set_api_config(self, api_config: Dict):
        """Set API configuration"""
        self.api_config = api_config
        print(f"✅ API configuration set")
        
    def set_database_schema(self, schema: Dict):
        """Set database schema"""
        self.database_schema = schema
        print(f"✅ Database schema configured")
        
    def build(self, output_dir: str = "generated_app"):
        """Build the application"""
        print(f"\n🏗️  Building {self.app_name}...")
        
        # Create output directory
        output_path = Path(output_dir)
        if output_path.exists():
            shutil.rmtree(output_path)
        output_path.mkdir(parents=True)
        
        # Generate backend
        self._generate_backend(output_path / "backend")
        
        # Generate frontend
        self._generate_frontend(output_path / "frontend")
        
        # Generate configuration files
        self._generate_config_files(output_path)
        
        # Generate documentation
        self._generate_documentation(output_path)
        
        print(f"\n✅ App built successfully in: {output_path}")
        print(f"\n📝 Next steps:")
        print(f"   1. cd {output_dir}")
        print(f"   2. Install dependencies (see README.md)")
        print(f"   3. Run: python start_app.py")
        
    def _generate_backend(self, backend_path: Path):
        """Generate backend code"""
        print("  📦 Generating backend...")
        backend_path.mkdir(parents=True)
        
        # Create app directory
        app_path = backend_path / "app"
        app_path.mkdir()
        
        # Generate main.py
        main_py = self._generate_main_py()
        (app_path / "main.py").write_text(main_py)
        
        # Generate AI modules
        ai_path = app_path / "ai"
        ai_path.mkdir()
        (ai_path / "__init__.py").write_text("")
        
        for feature in self.features:
            module_code = self._generate_ai_module(feature)
            module_name = feature["name"].replace("-", "_") + ".py"
            (ai_path / module_name).write_text(module_code)
        
        # Generate requirements.txt
        requirements = self._generate_requirements()
        (backend_path / "requirements.txt").write_text(requirements)
        
        print("  ✅ Backend generated")
        
    def _generate_frontend(self, frontend_path: Path):
        """Generate frontend code"""
        print("  📦 Generating frontend...")
        frontend_path.mkdir(parents=True)
        
        # Create src directory
        src_path = frontend_path / "src"
        src_path.mkdir()
        
        # Generate App.js
        app_js = self._generate_app_js()
        (src_path / "App.js").write_text(app_js)
        
        # Generate index.js
        index_js = self._generate_index_js()
        (src_path / "index.js").write_text(index_js)
        
        # Generate components
        components_path = src_path / "components"
        components_path.mkdir()
        
        for feature in self.features:
            component_code = self._generate_component(feature)
            component_name = feature["name"].replace("-", "_").title().replace("_", "") + ".js"
            (components_path / component_name).write_text(component_code)
        
        # Generate package.json
        package_json = self._generate_package_json()
        (frontend_path / "package.json").write_text(package_json)
        
        # Create public directory
        public_path = frontend_path / "public"
        public_path.mkdir()
        (public_path / "index.html").write_text(self._generate_index_html())
        
        print("  ✅ Frontend generated")
        
    def _generate_config_files(self, output_path: Path):
        """Generate configuration files"""
        print("  📦 Generating configuration files...")
        
        # Generate app_config.yaml
        config = {
            "app_name": self.app_name,
            "description": self.description,
            "features": [f["name"] for f in self.features],
            "platforms": [p["name"] for p in self.platforms],
            "theme": self.theme,
            "api": self.api_config
        }
        
        (output_path / "app_config.yaml").write_text(yaml.dump(config, default_flow_style=False))
        
        # Generate .env template
        env_template = """# Environment Configuration
APP_NAME={app_name}
API_PORT=8000
FRONTEND_PORT=3000
DATABASE_URL=sqlite:///./app.db
SECRET_KEY=your-secret-key-here
""".format(app_name=self.app_name)
        
        (output_path / ".env.template").write_text(env_template)
        
        print("  ✅ Configuration files generated")
        
    def _generate_documentation(self, output_path: Path):
        """Generate documentation"""
        print("  📦 Generating documentation...")
        
        readme = f"""# {self.app_name}

{self.description}

## Features
{chr(10).join(f"- {f['name']}" for f in self.features)}

## Platforms
{chr(10).join(f"- {p['name']}" for p in self.platforms)}

## Quick Start

### Backend
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## API Endpoints
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Frontend: http://localhost:3000

## Configuration
Edit `app_config.yaml` to customize your app settings.

## Built with AI App Builder
This app was generated using the AI App Builder platform.
"""
        
        (output_path / "README.md").write_text(readme)
        
        # Generate startup script
        startup_script = """#!/usr/bin/env python3
import subprocess
import sys
import os

def start_app():
    print("🚀 Starting {app_name}...")
    
    # Start backend
    print("📦 Starting backend...")
    backend_process = subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "app.main:app", "--reload"],
        cwd="backend"
    )
    
    # Start frontend
    print("📦 Starting frontend...")
    frontend_process = subprocess.Popen(
        ["npm", "start"],
        cwd="frontend",
        shell=True
    )
    
    print("✅ App started successfully!")
    print("   Backend: http://localhost:8000")
    print("   Frontend: http://localhost:3000")
    print("   API Docs: http://localhost:8000/docs")
    
    try:
        backend_process.wait()
        frontend_process.wait()
    except KeyboardInterrupt:
        print("\\n🛑 Stopping app...")
        backend_process.terminate()
        frontend_process.terminate()

if __name__ == "__main__":
    start_app()
""".format(app_name=self.app_name)
        
        (output_path / "start_app.py").write_text(startup_script)
        os.chmod(output_path / "start_app.py", 0o755)
        
        print("  ✅ Documentation generated")
        
    def _generate_main_py(self) -> str:
        """Generate main.py for backend"""
        return f'''"""
{self.app_name} - Backend API
Generated by AI App Builder
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
import uvicorn

app = FastAPI(title="{self.app_name}", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import AI modules
{chr(10).join(f"from .ai.{f['name'].replace('-', '_')} import {f['name'].replace('-', '_').title().replace('_', '')}" for f in self.features)}

# Initialize AI components
{chr(10).join(f"{f['name'].replace('-', '_')} = {f['name'].replace('-', '_').title().replace('_', '')}()" for f in self.features)}

@app.get("/")
def read_root():
    return {{
        "app": "{self.app_name}",
        "version": "1.0.0",
        "status": "running"
    }}

@app.get("/api/health")
def health_check():
    return {{"status": "healthy"}}

# Add your custom endpoints here

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
'''
        
    def _generate_ai_module(self, feature: Dict) -> str:
        """Generate AI module code"""
        class_name = feature["name"].replace("-", "_").title().replace("_", "")
        return f'''"""
{feature["name"]} AI Module
"""

class {class_name}:
    def __init__(self):
        self.name = "{feature["name"]}"
        self.config = {feature.get("config", {{}})}
    
    def process(self, input_data):
        """Process input data with AI"""
        # Implement your AI logic here
        result = {{
            "status": "success",
            "data": input_data,
            "processed": True
        }}
        return result
'''
        
    def _generate_app_js(self) -> str:
        """Generate App.js for frontend"""
        return f'''import React, {{ useState }} from 'react';
import './App.css';

function App() {{
  const [data, setData] = useState(null);

  return (
    <div className="App">
      <header className="App-header">
        <h1>{self.app_name}</h1>
        <p>{self.description}</p>
      </header>
      <main>
        {{/* Add your components here */}}
      </main>
    </div>
  );
}}

export default App;
'''
        
    def _generate_index_js(self) -> str:
        """Generate index.js for frontend"""
        return '''import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
'''
        
    def _generate_component(self, feature: Dict) -> str:
        """Generate React component"""
        component_name = feature["name"].replace("-", "_").title().replace("_", "")
        return f'''import React from 'react';

const {component_name} = () => {{
  return (
    <div className="{feature["name"]}">
      <h2>{component_name}</h2>
      <p>Feature: {feature["name"]}</p>
    </div>
  );
}};

export default {component_name};
'''
        
    def _generate_requirements(self) -> str:
        """Generate requirements.txt"""
        return """fastapi==0.104.1
uvicorn==0.24.0
pydantic==2.5.0
python-multipart==0.0.6
textblob==0.17.1
pyyaml==6.0.1
"""
        
    def _generate_package_json(self) -> str:
        """Generate package.json"""
        return json.dumps({
            "name": self.app_name.lower().replace(" ", "-"),
            "version": "1.0.0",
            "description": self.description,
            "private": True,
            "dependencies": {
                "react": "^18.2.0",
                "react-dom": "^18.2.0",
                "react-scripts": "5.0.1",
                "axios": "^1.6.0"
            },
            "scripts": {
                "start": "react-scripts start",
                "build": "react-scripts build",
                "test": "react-scripts test",
                "eject": "react-scripts eject"
            },
            "eslintConfig": {
                "extends": ["react-app"]
            },
            "browserslist": {
                "production": [">0.2%", "not dead", "not op_mini all"],
                "development": ["last 1 chrome version", "last 1 firefox version", "last 1 safari version"]
            }
        }, indent=2)
        
    def _generate_index_html(self) -> str:
        """Generate index.html"""
        return f'''<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />
    <meta name="description" content="{self.description}" />
    <title>{self.app_name}</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>
'''

def main():
    """Main CLI interface"""
    parser = argparse.ArgumentParser(description="AI App Builder CLI")
    parser.add_argument("command", choices=["build", "deploy", "template"], help="Command to execute")
    parser.add_argument("--config", help="Path to configuration file")
    parser.add_argument("--template", help="Template name to use")
    parser.add_argument("--output", default="generated_app", help="Output directory")
    
    args = parser.parse_args()
    
    if args.command == "template":
        show_templates()
    elif args.command == "build":
        if args.config:
            build_from_config(args.config, args.output)
        else:
            build_interactive(args.output)
    elif args.command == "deploy":
        print("🚀 Deployment feature coming soon!")

def show_templates():
    """Show available templates"""
    print("\n📋 Available Templates:\n")
    templates = [
        ("social-media", "Social Media Manager", "Multi-platform content optimization"),
        ("content-generator", "Content Generator", "AI-powered text generation"),
        ("seo-optimizer", "SEO Optimizer", "Content and keyword optimization"),
        ("email-marketing", "Email Marketing Tool", "Email campaign management"),
        ("custom", "Custom AI App", "Build from scratch")
    ]
    
    for i, (id, name, desc) in enumerate(templates, 1):
        print(f"  {i}. {name}")
        print(f"     {desc}")
        print()

def build_from_config(config_path: str, output_dir: str):
    """Build app from configuration file"""
    print(f"📦 Building app from config: {config_path}")
    
    with open(config_path, 'r') as f:
        config = yaml.safe_load(f)
    
    app = AIAppBuilder(
        app_name=config.get("app_name", "My AI App"),
        description=config.get("description", "")
    )
    
    for feature in config.get("features", []):
        app.add_feature(feature)
    
    for platform in config.get("platforms", []):
        app.add_platform(platform)
    
    if "theme" in config:
        app.set_theme(config["theme"])
    
    app.build(output_dir)

def build_interactive(output_dir: str):
    """Interactive app building"""
    print("\n🤖 AI App Builder - Interactive Mode\n")
    
    app_name = input("App Name: ") or "My AI App"
    description = input("Description: ") or "An AI-powered application"
    
    app = AIAppBuilder(app_name, description)
    
    print("\n📦 Add Features (comma-separated, or press Enter to skip):")
    print("   Examples: content-enhancement, sentiment-analysis, optimization")
    features_input = input("Features: ")
    
    if features_input:
        for feature in features_input.split(","):
            app.add_feature(feature.strip())
    
    print("\n🌐 Add Platforms (comma-separated, or press Enter to skip):")
    print("   Examples: instagram, twitter, facebook, linkedin")
    platforms_input = input("Platforms: ")
    
    if platforms_input:
        for platform in platforms_input.split(","):
            app.add_platform(platform.strip())
    
    app.build(output_dir)

if __name__ == "__main__":
    if len(sys.argv) == 1:
        # No arguments, show help
        print("\n🤖 AI App Builder\n")
        print("Usage:")
        print("  python ai_app_builder.py template              # Show available templates")
        print("  python ai_app_builder.py build                 # Interactive build")
        print("  python ai_app_builder.py build --config FILE   # Build from config")
        print("\nFor more information, see AI_APP_BUILDER.md")
    else:
        main()
