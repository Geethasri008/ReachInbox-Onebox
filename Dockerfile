# 1. Use official Node.js LTS image
FROM node:18

# 2. Set working directory inside container
WORKDIR /usr/src/app

# 3. Copy package.json and package-lock.json (for caching)
COPY package*.json ./

# 4. Install dependencies
# Use production flag if NODE_ENV=production
ARG NODE_ENV=development
RUN if [ "$NODE_ENV" = "production" ]; \
    then npm install --only=production; \
    else npm install; \
    fi

# 5. Copy rest of the application source code
COPY . .

# 6. Expose the port your app uses
EXPOSE 3000

# 7. Load environment variables from .env file if present
# Optional: ensure dotenv package is installed
# CMD will automatically use NODE_ENV from environment
ENV NODE_ENV=${NODE_ENV}

# 8. Start the application
CMD ["npm", "start"]
