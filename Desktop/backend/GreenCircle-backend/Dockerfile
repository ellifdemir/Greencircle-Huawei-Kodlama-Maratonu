# Start from Ubuntu 22.04 base image
FROM ubuntu:22.04

# Prevent interactive prompts during package installation
ENV DEBIAN_FRONTEND=noninteractive
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Set workdir
WORKDIR /app

# Install Python, pip and build dependencies
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       python3 \
       python3-venv \
       python3-pip \
       build-essential \
       ca-certificates \
       curl \
    && rm -rf /var/lib/apt/lists/*

# Ensure pip is up-to-date
RUN python3 -m pip install --upgrade pip setuptools wheel

# Copy only requirements first for better caching
COPY requirements.txt ./

# Install Python dependencies
RUN python3 -m pip install --no-cache-dir -r requirements.txt

# Copy project files excluding app/functions (see .dockerignore)
COPY . /app

# Expose default FastAPI port
EXPOSE 8000

# Default command to run the app using uvicorn
# It assumes application is served by main:app
CMD ["python3", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
