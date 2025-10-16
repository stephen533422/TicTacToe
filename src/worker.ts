import { minimax } from "./function";

self.onmessage = (event) => {
    console.log("Worker: message = " + event.data);
    const {board, player} = event.data;
    self.postMessage(minimax(board, player));
    self.close();
}