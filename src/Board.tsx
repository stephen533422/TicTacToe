import { useState } from "react";

const Board = () => {
    const [board, setBoard] = useState<Array<''|"O"|"X">>(new Array(9).fill(''));

    const markBox = (index: number) => {
        setBoard(prev=>{
            const newBoard = [...prev];
            newBoard[index] = 'O';
            return newBoard;
        })
    }

    return(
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
    )
};

const BoardRow = ({board, start, end, markBox}: {board: Array<''|"O"|"X">, start: number, end: number, markBox: (index: number) => void}) => {
    return (
        <>{board.filter((_, index) => index >= start && index < end)
            .map((value, index) => <BoardBox key={index} value={value} index={index} markBox={markBox}/>)}</>
    )
}

const BoardBox = ({value, index, markBox}:{value: "O"|"X"|"", index: number, markBox: (index: number) => void}) =>{
    return <div className="w-32 h-32 border-2 border-white"><button onClick={() => markBox(index)}>{value}</button></div>
}

export default Board;