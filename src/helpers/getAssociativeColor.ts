export function getAssociativeColor(value: string)
{
    console.log(value)
    switch (value)
    {
        case "Alive":return "green";
        case "Dead":return "red-500";
        case "unknown":return "gray";
        case "Female":return "pink";
        case "Male":return "blue-500";
        default: return "black";
    }
}