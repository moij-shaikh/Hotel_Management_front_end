import style from "./Infocard.module.css"
import { CheckCircle2Icon } from 'lucide-react'
export default () => {
    return <article className={style.card}>
        <div className={style.icon}>
            <CheckCircle2Icon />
        </div>
        <h4>Direct Best-Rate Guarantee</h4>
        <p>
            Book directly with zero hidden platform fees and receive complimentary late check-out when available.
        </p>
    </article>
}