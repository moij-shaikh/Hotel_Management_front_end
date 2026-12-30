import style from "./InfoCard.module.css"

function InfoCard({icon:Icon,title,description}){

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

export default InfoCard