// export default function Todo({task, isDone}) {
//     // conditional rendering 1
//     if(isDone){
//         return <li>Finished: {task}</li>
//     }
//     else{
//         return <li>Work on: {task}</li>
//     }
// }
// export default function Todo({task, isDone}) {
//     // conditional rendering 2 (ternary operator)
//     return(
//         <li>{isDone ? 'Finished' : 'Work on'} : {task}</li>
//     )
// }
export default function Todo({task, isDone}) {
    // conditional rendering 3
    let listItem
    if(isDone){
        listItem = <li>Finished: {task}</li>
    }
    else{
        listItem = <li>Work On: {task}</li>
    }
    return listItem
}
