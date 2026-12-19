/// <reference path="jszerojogo.d.ts" />
/*  =========================================================================
    ------------------------- JS: DO ZERO AO JOGO! --------------------------
    =========================================================================  */

Game.createGame();   // creates the game: the screen where everything shows up




/*  ------------------------  DECLARE VARIABLES  ------------------------  */

let player;   // our main object, created in start()




/*  ------------------------  START FUNCTION  ------------------------  */

let start = function () {   // the place to create the objects
  player = Draw.square({ position: "center", color: "blue" });

};
/*  -------------------------------------------------------------------  */




/*  ------------------------  YOUR FUNCTIONS  ------------------------  */


/*  -------------------------------------------------------------------  */




/*  ------------------------  RUN FUNCTION  ------------------------  */
let run = function () {     // where you call your functions, to make them run 60 times per second


};
/*  -------------------------------------------------------------------  */




/*  -------------------------  CALL FUNCTIONS  --------------------------  */

Keyboard.onHold({
  left: function () {

  },
  right: function () {

  }
});




/*  ------------------------- DONT CHANGE THIS ------------------------  */
Game.startGame(start);   // starts the game: runs start() and turns the game on
Game.onUpdate(run);      // runs run() 60 times per second
