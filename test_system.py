#!/usr/bin/env python3
"""
Comprehensive test script for the Smart Social Media Scheduler
"""
import requests
import json
import time

API_BASE = "http://localhost:8000/api"

def test_endpoint(method, endpoint, data=None, description=""):
    """Test an API endpoint"""
    url = f"{API_BASE}{endpoint}"
    print(f"\n🧪 Testing: {description}")
    print(f"   {method} {url}")
    
    try:
        if method == "GET":
            response = requests.get(url)
        elif method == "POST":
            response = requests.post(url, json=data)
        
        print(f"   Status: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            print(f"   ✅ Success")
            if isinstance(result, dict) and len(result) < 5:
                print(f"   Response: {json.dumps(result, indent=2)[:200]}...")
            return True
        else:
            print(f"   ❌ Failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"   ❌ Error: {e}")
        return False

def main():
    print("🚀 Smart Social Media Scheduler - System Test")
    print("=" * 50)
    
    tests_passed = 0
    total_tests = 0
    
    # Test basic endpoints
    test_cases = [
        ("GET", "", None, "API Root"),  # Fixed: removed /api prefix for root
        ("GET", "/platforms", None, "Get Platforms"),
        ("GET", "/categories", None, "Get Categories"),
        ("GET", "/hashtags/trending", None, "Get Trending Hashtags"),
        ("POST", "/hashtags/refresh", {}, "Refresh Trending Hashtags"),
    ]
    
    for method, endpoint, data, description in test_cases:
        total_tests += 1
        if test_endpoint(method, endpoint, data, description):
            tests_passed += 1
    
    # Test content optimization
    optimization_data = {
        "content": "Here are some amazing tips for growing your business and achieving success",
        "platforms": ["instagram", "youtube"],
        "category": "business",
        "content_type": "educational"
    }
    
    total_tests += 1
    if test_endpoint("POST", "/optimize", optimization_data, "Content Optimization"):
        tests_passed += 1
    
    # Test content enhancement
    enhancement_data = {
        "title": "Business Growth Tips",
        "content": "Here are some tips for growing your business",
        "platform": "instagram"
    }
    
    total_tests += 1
    if test_endpoint("POST", "/enhance/complete", enhancement_data, "Content Enhancement"):
        tests_passed += 1
    
    # Test content creation
    content_data = {
        "title": "My Amazing Business Journey",
        "content": "This is the story of how I built my business from scratch",
        "user_id": 1,
        "platforms": ["instagram", "linkedin"],
        "category": "business",
        "content_type": "story"
    }
    
    total_tests += 1
    if test_endpoint("POST", "/content", content_data, "Create Content"):
        tests_passed += 1
    
    # Test content retrieval
    total_tests += 1
    if test_endpoint("GET", "/content", None, "Get All Content"):
        tests_passed += 1
    
    # Summary
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tests_passed}/{total_tests} tests passed")
    
    if tests_passed == total_tests:
        print("🎉 All tests passed! System is working perfectly!")
    else:
        print(f"⚠️  {total_tests - tests_passed} tests failed. Check the issues above.")
    
    print("\n🌐 Access Points:")
    print("   Frontend: http://localhost:3000")
    print("   Backend API: http://localhost:8000")
    print("   API Docs: http://localhost:8000/docs")

if __name__ == "__main__":
    main()