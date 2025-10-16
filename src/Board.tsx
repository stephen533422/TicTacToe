import { useEffect, useState, type FC } from "react";
import { isWin } from "./function";

export type TPlayer = "O" | "X";
export type TBoardBox = '' | TPlayer;
const Board: FC<{round: TPlayer, setRound: React.Dispatch<React.SetStateAction<TPlayer>>}> = ({round, setRound}) => {
    const [board, setBoard] = useState<Array<TBoardBox>>(new Array(9).fill(''));
    const [gameIsOver, setGameIsOver] = useState<boolean>(true);
    const [loading, setLoading] = useState<boolean>(false);
    const [isAIPlayer, setIsAIPlayer] = useState<boolean>(false);

    useEffect(() => {
        if(gameOver(board)){
            setGameIsOver(true);
        }
    }, [board]);

    useEffect(()=>{
        if((round !== "X" || !isAIPlayer) || gameOver(board)){
            return;
        }
        setLoading(true);
        const worker = new Worker(new URL("./worker.ts", import.meta.url), {type: "module"});
        worker.onmessage = (event) => {
            markBox(event.data.index);
            setLoading(false);
        }
        worker.postMessage({board, player: round});
        return () => worker.terminate();
    }, [round, isAIPlayer]);

    const gameOver = (board: Array<TBoardBox>) => {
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
        <div className="relative">
            <div className="flex flex-row">
                <BoardRow board={board} start={0} end={3} markBox={markBox}/>
            </div>
            <div className="flex flex-row">
                <BoardRow board={board} start={3} end={6} markBox={markBox}/>
            </div>
            <div className="flex flex-row">
                <BoardRow board={board} start={6} end={9} markBox={markBox}/>
            </div>
            {loading && 
                <div className="absolute top-0 left-0 w-[384px] h-[384px] flex justify-center items-center bg-[#050505bf] select-none">
                    <span className="loader">
                    </span>
                </div>
            }
        </div>
        <div><input type="checkbox" onChange={() => setIsAIPlayer(prev => !prev)} disabled={!gameIsOver}/>AI Opponent</div>
        <div>
            {gameIsOver && <button 
                onClick={() =>{
                    initGame();
                }}
            >
                NewGame
            </button>}
            {!gameIsOver && <button 
                onClick={() => {
                    setGameIsOver(true);
                }
            }>End Game</button>}
        </div>
    </>
    )
};

interface IBoardRowProps {
    board: Array<TBoardBox>;
    start: number;
    end: number;
    markBox: (index: number) => void;
}
const BoardRow:FC<IBoardRowProps> = ({board, start, end, markBox}) => {
    return (
        <>
        {board
            .map((value, index) => <BoardBox key={index} value={value} index={index} markBox={markBox}/>)
            .filter((_, index) => index >= start && index < end)
        }
        </>
    )
}

interface IBoardBoxProps {
    value: TBoardBox;
    index: number;
    markBox: (index: number) => void;
}

const BoardBox:FC<IBoardBoxProps> = ({value, index, markBox}) =>{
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