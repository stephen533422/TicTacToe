import { useEffect, useState, type FC } from "react";
import { useState } from "react";

const Board: FC<{round: "O" | "X", setRound: React.Dispatch<React.SetStateAction<"O" | "X">>}> = ({round, setRound}) => {
    const [board, setBoard] = useState<Array<''|"O"|"X">>(new Array(9).fill(''));
    const [gameIsOver, setGameIsOver] = useState<boolean>(false);


    useEffect(() => {
        if(gameOver(board)){

            setGameIsOver(true);
        }
    }, [board]);


    const isWin = (board: Array<''|"O"|"X">, round: "O" | "X") => {
        if(board[0]=== round && board[1] === round && board[2] === round ||
            board[3]=== round && board[4] === round && board[5] === round ||
            board[6]=== round && board[7] === round && board[8] === round ||
            board[0]=== round && board[3] === round && board[6] === round ||
            board[1]=== round && board[4] === round && board[7] === round ||
            board[2]=== round && board[5] === round && board[8] === round ||
            board[0]=== round && board[4] === round && board[8] === round ||
            board[2]=== round && board[4] === round && board[6] === round){
            return true;
        }else{
            return false;
        }
    };

    const gameOver = (board: Array<''|"O"|"X">) => {
        if(isWin(board, "O") || isWin(board, "X")) 
            return true;
        if(board.some(value => value === '')){
            return false;
        }else{
            return true;
        }
    }
    
    const markBox = (index: number) => {
        if(gameIsOver || board[index] !== ''){
            return;
        }
        setBoard(prev=>{
            const newBoard = [...prev];
            newBoard[index] = round;
            return newBoard;
        })
        setRound(prev=> prev === "O" ? "X" : "O");
    }

    const initGame = () => {
        setBoard(new Array(9).fill(''));
        setGameIsOver(false);
        setRound("O");
    }

    return(
    <>
        <div>
            <div className="flex flex-row">
                <BoardRow board={board} start={0} end={3} markBox={markBox}/>
            </div>
            <div className="flex flex-row">
                <BoardRow board={board} start={3} end={6} markBox={markBox}/>
            </div>
            <div className="flex flex-row">
                <BoardRow board={board} start={6} end={9} markBox={markBox}/>
            </div>
        </div>
        {gameIsOver && 
            <div>
                <button 
                    onClick={() =>{
                        initGame();
                    }}
                >
                    Replay
                </button>
            </div>
        }
    </>
    )
};

const BoardRow = ({board, start, end, markBox}: {board: Array<''|"O"|"X">, start: number, end: number, markBox: (index: number) => void}) => {
    return (
        <>
        {board
            .map((value, index) => <BoardBox key={index} value={value} index={index} markBox={markBox}/>)
            .filter((_, index) => index >= start && index < end)
        }
        </>
    )
}

const BoardBox = ({value, index, markBox}:{value: "O"|"X"|"", index: number, markBox: (index: number) => void}) =>{
    return (
    <div className="w-32 h-32 border-2 border-white">
        <button 
            className="w-full h-full text-5xl font-bold" 
            onClick={() => {
                markBox(index);
            }}
        >
            {value}
        </button>
    </div>
    );
}

export default Board;