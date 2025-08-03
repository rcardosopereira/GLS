[![Cypress.io](https://img.shields.io/badge/tested%20with-Cypress-04C38E.svg)](https://www.cypress.io/)

# Testing Challenge with Cypress framework automation
This repository contains a technical automation challenge involving JavaScript language and Cypress framework.<br>
Parcel Configuration:
https://www.gls-pakete.de/en/private-customers/parcel-shipping/parcel-configuration <br>
Cart: reached by clicking Add to shopping cart<br>
Checkout:
https://www.gls-pakete.de/en/private-customers/parcel-shipping/checkout

## Tools:
### Suggested IDEs by [Cypress documentation](https://docs.cypress.io/guides/tooling/IDE-integration.html#Extensions-amp-Plugins):

- [Visual Studio Code](https://code.visualstudio.com/) (Best option to work with Cypress and it's free). 
- [Intellij](https://www.jetbrains.com/idea/?var=1) (Alternative solution, also free)

### [Node.js](https://nodejs.org/en/)
-Node.js® is a free, open-source, cross-platform JavaScript runtime environment that lets developers create servers, web apps, command line tools and scripts.

## Dependencies
### Official cypress framework:
- Cypress is a real game changer in e2e testing. It runs inside 2 containers on our stack. The setup was almost easy and its adoption by the team was immediate. *__Make sure you have Node.js installed and that you have already run "npm init" or have a "node_modules" folder or "package.json" file in the root of your project__* to ensure cypress is installed in the correct directory.
- [Cypress website](https://www.cypress.io/).
- The API documentation is available [here](https://docs.cypress.io/api/api/table-of-contents.html).

### Java Script:
> ```bash
>  npm install cypress --save-dev
> ```


### Download the project/Clone the current repository:
__Use the command below:__
> ```bash
>  git clone git@github.com:rcardosopereira/GLS.git
> ```

Check if your current version is the same or if you have a more updated version.
__The version of this project is:__  <br>
-__*NPM Version 11.5.1*__ <br>
-__*NODE Version v22.17.1*__ <br>

Download the zip file and then unzip the file to a folder.
Inside the "\Cypress\GLS" folder, run the following commands below.

### Running the tests
### Cypress run
Cypress give us the ability to run all tests without a test runner interface. Note that after executing the command, it will show a report on the screen with the tests that are passing and the tests that failed, if any.

To do this, just run the following command:
> ```bash
> npm run test
> ```
or
> ```bash
> npm test
> ```
or
> ```bash
> yarn test
> ```

### Cypress test runner interface:
To open the Cypress and run the tests separately, run:
> ```bash
> npm run cy:open 
> ```
or
> ```bash
> npx cypress open
> ```


This will start the Cypress Test Runner with its interactive GUI where you can select which spec click on E2E Testing.

If you want to run the tests in another one, just add browser and the name of the browser in the command. More info in [here](https://docs.cypress.io/guides/guides/launching-browsers#Browsers).

### Project structure

__cypress/e2e/:__ Folder to store Cypress test file. <br>
__cypress/fixtures/:__ Folder with sensitive user data. <br>
__.github/workflows/:__ Folder to store yml files (Continuous Integration). <br>
__support/:__ Folder for support files such as custom commands. <br>
__node_modules:__ This is a directory that stores all the project's dependencies, including the libraries and tools that are necessary for Cypress and other packages installed in the project to work. When you install a Node.js package using npm (Node Package Manager) or yarn, the dependencies are downloaded and installed in the node_modules folder. <br>
 <br>

### IAs:
ChatGPT and DeepSeek

####################################################################################
### Support🚀
Please, if you have some questions, feel free to contact me. My e-mail is rcardosopereira@gmail.com.
I am available to help you.
Thank you very much ;-)
####################################################################################