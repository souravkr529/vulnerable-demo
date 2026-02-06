# Vulnerable Demo Repo

This repository is INTENTIONALLY vulnerable. Do not deploy this to production.

## Purpose
To demonstrate GitHub Advanced Security and SonarQube capabilities.

## Issues Included:
1. **Security**: 
   - Hardcoded AWS Keys (`server.js`)
   - SQL Injection (`server.js`)
   - Command Injection (`server.js`)
   - Vulnerable Dependencies (`package.json`)
2. **Quality**:
   - Duplicate Code (`duplicate_logic.js`)
   - Spaghetti Code & Bad Naming (`messy_utils.js`)
