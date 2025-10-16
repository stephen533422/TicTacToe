import type { FC } from "react"
import type { TPlayer } from "./Board";

const Round: FC<{round: TPlayer}> = ({round}) => {

    return (
        <div>
            <div>Round: {round}</div>
        </div>
    )
};

export default Round;