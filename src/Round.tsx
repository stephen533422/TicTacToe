import type { FC } from "react"

const Round: FC<{round: "O" | "X"}> = ({round}) => {

    return (
        <div>
            <div>Round: {round}</div>
        </div>
    )
};

export default Round;