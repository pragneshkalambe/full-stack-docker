# from node 22 alpine copy package.json and paste it in new /app directory and run npm install,copy it contents toi cuurent directory with exposing port 4000 and 
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4000

CMD [ "npm" , "start" ]
