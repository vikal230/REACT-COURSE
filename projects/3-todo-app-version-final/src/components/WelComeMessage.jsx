import TodoItems from "./TodoItems"

const WelComeMessage = ({todoItems}) => {
return todoItems.length === 0 && <h1>🎉🎉Enjoy the Day🎉🎉</h1>
}
export default WelComeMessage;