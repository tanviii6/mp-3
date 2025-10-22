export default function useColor(result: number | null) {
    if (result === null) {
        return "black";
    }
    const color = result !== null && result < 0 ? "red" : "black";
    return color;
}
