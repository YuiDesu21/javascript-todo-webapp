let playerChoice = "s";
let choiceType;
let opponentChoice;
let pattern = true;
let option;
let playerLose;
let firstPattern = true;
let secondPattern;
let thirdPattern;


while (pattern) {

    playerLose = true;

    while(playerLose) {
        
        while (firstPattern) {

            if (playerChoice.toLowerCase() === "s") {

                opponentChoice = "Paper";
                console.log("Greatest AI: " + opponentChoice);
                console.log("kek just some minor luck! >~<");
                firstPattern = false;

                while (secondPattern) {

                    playerChoice = prompt("Pick: ");

                    if (playerChoice.toLowerCase() === "p") {
                        
                        opponentChoice = "Rock";
                        console.log("Greatest AI: " + opponentChoice);
                        console.log("Nice try, wont happen again!");

                        secondPattern = false;

                        while (thirdPattern) {

                            if (playerChoice.toLowerCase() === "r") {

                                opponentChoice = "Scissors";
                                console.log("Greatest AI: " + opponentChoice);
                                console.log("NANI!? This must be some sort of mistake!");
                                thirdPattern = false;
                                playerLose = false;

                            }  if (playerChoice.toLowerCase() === "p") {

                                opponentChoice = "Scissors";
                                console.log("Greatest AI: " + opponentChoice);
                                console.log("HAHAH TOLD YAAA!~");

                            } else if (playerChoice.toLowerCase() === "s") {

                                opponentChoice = "Rock";
                                console.log("Greatest AI: " + opponentChoice);
                                console.log("HAHAH TOLD YAAA!~");

                            } else {

                                console.log("You playing rock, paper, and scissors? '-'");

                            }
                            
                        }

                    } else if (playerChoice.toLowerCase() === "r") {

                        opponentChoice = "Scissors";
                        console.log("Greatest AI: " + opponentChoice);
                        console.log("You'll never defeat the Greatest AI! >~<");

                    } else if (playerChoice.toLowerCase() === "s") {

                        opponentChoice = "Rock";
                        console.log("Greatest AI: " + opponentChoice);
                        console.log("You'll never defeat the Greatest AI! >~<");

                    } else {

                        console.log("You playing rock, paper, and scissors? '-'");

                    }

                }

            } else if (playerChoice.toLowerCase() === "p"){

                opponentChoice = "Scissors";
                console.log("Greatest AI: " + opponentChoice);
                console.log("You lose! HAHAAA >~<");

            } else if (playerChoice.toLowerCase() === "r"){

                opponentChoice = "Paper";
                console.log("Greatest AI: " + opponentChoice);
                console.log("You lose! HAHAAA >~<");

            } else {

                console.log("You playing rock, paper, and scissors? '-'");
            }

        }

    }

    console.log("Congratulations!");
    option =  prompt("Do you want to try again (Y/N)?: ");

    if (option === "Y" || "y") {

        playerLose = true;
        firstPattern = true;
        thirdPattern = true;
        fourthPattern = true;

    } else if (option === "N" || "n"){

        console.log("Bye!");
        pattern = false;

    } else {

        console.log("Tch!");

    }

}
