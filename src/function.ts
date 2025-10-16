export function emptyIndexies(board: Array<''|"O"|"X">) {
    return board.map((value, index) => {
        if(value === '') return index;
    }).filter(value => value !== undefined);
}

export function isWin(board: Array<''|"O"|"X">, round: "O" | "X") {
    if(board[0]=== round && board[1] === round && board[2] === round ||
        board[3]=== round && board[4] === round && board[5] === round ||
        board[6]=== round && board[7] === round && board[8] === round ||
        board[0]=== round && board[3] === round && board[6] === round ||
        board[1]=== round && board[4] === round && board[7] === round ||
        board[2]=== round && board[5] === round && board[8] === round ||
        board[0]=== round && board[4] === round && board[8] === round ||
        board[2]=== round && board[4] === round && board[6] === round) 
        return true;
    else return false;
};

export function minimax(board: Array<''|"O"|"X">, player: "O" | "X") {

    console.log(JSON.stringify(board));
    let availSpots = emptyIndexies(board);
    console.log(availSpots);

    if(isWin(board, "O")) return {score: -10};
    if(isWin(board, "X")) return {score: 10};
    if(availSpots.length === 0) return {score: 0};

    let moves = [];

    for(let availSpot of availSpots) {
        let move: {
            index?: number,
            score?: number
        } = {};
        move.index = availSpot;
        board[availSpot] = player;

        if(player === "X") {
            let result = minimax(board, "O");
            move.score = result.score;
        } else {
            let result = minimax(board, "X");
            move.score = result.score;
        }

        board[availSpot] = '';
        moves.push(move);
    }

    let bestMove: number;
    if(player === "X") {
        let bestScore = -10000;
        for(let i = 0; i < moves.length; i++) {
            if(moves[i].score! > bestScore) {
                bestScore = moves[i].score!;
                bestMove = i;
            }
        }
    }else {
        let bestScore = 10000;
        for(let i = 0; i < moves.length; i++) {
            if(moves[i].score! < bestScore) {
                bestScore = moves[i].score!;
                bestMove = i;
            }
        }
    }

    return moves[bestMove!];
};