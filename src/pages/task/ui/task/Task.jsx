import {FaCheckSquare, FaCircle, FaExclamationTriangle} from "react-icons/fa";
import TaskActions from "./TaskActions";
import './task.scss';
import {BsThreeDotsVertical} from "react-icons/bs";

const Task = ({task}) => {
    const {id, title, description, is_completed} = task;
    const color = "#ff00ff"
    return (
        <div className="task block">
            <div className="task__header">


                <h1 className="task__title">
                    {is_completed &&
                    <FaCheckSquare
                        className="task-info__icon done"
                        aria-hidden="true"
                        title={"Выполнено"}/>
                    }
                    {title}
                </h1>

                <div className="task-info">


                   <FaExclamationTriangle
                        className="task-info__icon important"
                        aria-hidden="true"
                        title={"Важная"}/>

                    <FaCircle
                        className="task-info__icon"
                        style={{color: color}}
                        aria-hidden="true"
                        title={"Выбраный цвет для выделения в списке"}/>

                    <div className="task-menu">
                        <BsThreeDotsVertical
                            className="task-info__icon "
                            aria-hidden="true"/>
                    </div>


                </div>
            </div>


            {/*<div className="task__body">*/}

            {/*</div>*/}

            {description && <p className="task__description">{description}</p>}



            {/*<div className="task__bottom">*/}
            {!is_completed && <TaskActions taskId={id} isCompleted={is_completed}/>}

            {/*</div>*/}

        </div>
    )
}


export default Task;