
We're excited to continue our journey into the world of JavaScript by stepping out of the browser and exploring how to create small programs that run directly in the command line using Node.js. This project will challenge you to apply your JavaScript skills in a new environment and develop some fun and interactive command-line games.

#### Focus: Node.js, JavaScript Fundamentals, and Command-Line Programs

####  Duration: 1 Days (Full Time) / 5 Days (Part Time)

####  Presentation: Mandatory (TBD by Instructor)

####  Format: Solo Project

####  Repository: [Starter Code Repository](https://github.com/WebDev-WBSCodingSchool/starter-command-line-word-games) (Refer [Starter Repo Guide](https://learn.wbscodingschool.com/courses/primer-ai-software-development/lessons/project/topic/%f0%9f%93%96-starter-repo-guide/))

####  ** Project Requirements**

|**ID**|**Functional Requirement**|**Description**|
|---|---|---|
|**FR001**|**Solo Project**|The project must be completed individually without teammates.|
|**FR002**|**Public GitHub Repository**|Use a single public GitHub repository, kept public for instructor code inspection. No instructors added as collaborators.|
|**FR003**|**Incremental Development with PRs**|All updates to the `main` branch must be done exclusively through Pull Requests (PRs).|
|**FR004**|**Code Presentation and Explanation**|During the final presentation, the student must explain their code line by line to the class.|
|**FR005**|**Rock Paper Scissors Game Implementation**|Create a command-line Rock Paper Scissors game that: takes the player's input from `process.argv`, randomly generates computer moves, determines the winner, and outputs the result.|
|**FR006**|**Pig Latin Translator Implementation**|Create a command-line Pig Latin translator that: takes input from `process.argv`, converts each word according to Pig Latin rules, and outputs the translated text.|
|**FR007**|**Caesar Cipher Implementation**|Create a command-line Caesar Cipher encryption program that: takes a phrase and a shift number from `process.argv`, applies the shift (both positive and negative), and outputs the encrypted text.|
|**FR008**|**Rock Paper Scissors Input Validation**|In Rock Paper Scissors, reject and missing or invalid moves with a message instead of crashing.|
|**FR009**|**Pig Latin Input Validation**|In Pig Latin translator, reject a missing phrase with a message.|
|**FR010**|**Caesar Cipher Input Validation**|In Caesar Cipher, reject a missing or non-numeric shift with a message instead of crashing.|
|**FR011**|**Caesar Cipher Character Handling**|In Caesar Cipher, make sure it passes spaces, punctuation and numbers through.|
|**FR012**|**Pig Latin Character Handling**|In Pig Latin, make sure it passes punctuation and numbers through.|

### **Programs to Create**

1. **Rock Paper Scissors**
    
    - **Description**: Implement a basic Rock Paper Scissors game.
        
    - **Requirements**:
        
        - The program should take the player's move as an input from **`process.argv`**.
        - The program should randomly generate a move for the computer.
        - Determine the winner based on the rules of Rock Paper Scissors.
        - Output the result (win, lose, or draw) to the console.
    - **Example**:
        
        ```bash
        node rockPaperScissors.js rock
        # Output: You chose rock. Computer chose scissors. You win!
        ```
        
2. **English to Pig Latin Translator**
    
    - **Description**: Create a program that translates English text to Pig Latin.
        
    - **Requirements**:
        
        - The program should take an English phrase as an input from **`process.argv`**.
        - Convert each word to Pig Latin:
            - If a word starts with a consonant and a vowel, put the first letter of the word at the end of the word and add "ay."
                - Example: Happy = appyh + ay = appyhay
            - If a word starts with two consonants move the two consonants to the end of the word and add "ay."
                - Example: Child = Ildch + ay = Ildchay
            - If a word starts with a vowel add the word "way" at the end of the word.
                - Example: Awesome = Awesome +way = Awesomeway
        - Output the translated phrase to the console.
    - **Example**:
        
        ```bash
        node pigLatin.js "Pig Latin is hard to speak"
        # Output: Igpay Atinlay isway ardhay otay eakspay
        ```
        
3. **Caesar Cipher**
    
    - **Description**: Implement a basic Caesar Cipher encryption.
        
    - **Requirements**:
        
        - The program should take a phrase and a shift number as inputs from **`process.argv`**.
        - Encrypt the phrase by shifting each letter, based on its position in the English alphabet, by the specified number.
        - Case insensitive
        - A negative shift means shift to the left
        - A positive shift means shift to the right
        - Output the encrypted phrase to the console.
    - **Example**:
        
        ```shell
        node caesarCipher.js "hello world" 3
        # Output: khoor zruog
        ```
        

###  ** Tips for Effective Planning**

- **Daily stand-ups**: Use them to keep your instructor in the loop about blockers and to share insights with your classmates.
- **Keep things tidy and in order:** You won't find a Trello board here, but you can create one on your own!
- **ASK FOR HELP**: If you're stuck for more than 30 minutes, don't hesitate to reach out for assistance!

### **Project Resources**

- [Rock Paper Scissors Game Rules](https://en.wikipedia.org/wiki/Rock_paper_scissors)
- [Pig Latin](https://en.wikipedia.org/wiki/Pig_Latin)
- [Caesar Cipher](https://en.wikipedia.org/wiki/Caesar_cipher)