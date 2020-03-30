# ablogistic

Steps to installing the application on your local machine.

1. Create a new folder. You can give it a name of your choice
2. Right click on the folder to open the contextual menu
3. Left click on Open with Visual Studio Code
4. Open Visual Studio Code terminal by using ctrl + ` or by clicking on Terminal in the toolbar
5. Once the terminal is opened type in or copy paste the command below
    git clone https://github.com/SMGuellord/ablogistic.git
6. Then type cd ablogistic/server to change the directory
7. Run npm install to install different dependencies
8. Finally Run nodemon to start the server

When the server is running you should see something like this
[nodemon] 2.0.2
[nodemon] to restart at any time, enter `rs`
[nodemon] watching dir(s): *.*
[nodemon] watching extensions: js,mjs,json
[nodemon] starting `node index.js`
{ message: 'App running on port 5000' }
{ message: 'Application connectée à la base des données' }

Congratulations!!! you are set to start testing the application.
N.B!!! You can use Postman or any other tool of your choice to send requests to the server

node v12.16.1
npm 6.14.4
