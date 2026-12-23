import style from "./Infocard.module.css"
import { CheckCircle2Icon } from 'lucide-react'
export default ({icon:Icon,title,description}) => {

    return <article className={style.card}>
        <div className={style.icon}>
            <Icon size={24} />
        </div>
        <h4>{title}</h4>
        <p>
            {description}
        </p>
    </article>
}