import { useEffect, useRef, useState } from 'react'
import styles from './LikeDislike.module.css'

export default function LikeDislike() {
    const [likes, setLikes] = useState(0)
    const [dislikes, setDislikes] = useState(0)
    const messageRef = useRef<HTMLParagraphElement>(null)

    useEffect(() => {
        if (likes === 0 && dislikes === 0) return

        messageRef.current?.animate(
            [
                { transform: 'scale(0.96)', opacity: 0.6 },
                { transform: 'scale(1)', opacity: 1 },
            ],
            { duration: 300, easing: 'ease-out' },
        )
    }, [likes, dislikes])

    const message =
        likes + dislikes === 0
            ? ''
            : likes > dislikes
                ? 'Das Publikum jubelt – Popcorn für alle!'
                : dislikes > likes
                    ? 'Der Regisseur überarbeitet schon das Drehbuch.'
                    : 'Gleichstand! Das Popcorn entscheidet.'

    return (
        <div className={styles.buttons}>
            <button onClick={() => setLikes(previous => previous + 1)}>
                Like {likes}
            </button>
            <button onClick={() => setDislikes(previous => previous + 1)}>
                Dislike {dislikes}
            </button>
            {message && <p ref={messageRef} className={styles.message}>
                {message} ({likes} 👍 / {dislikes} 👎)
            </p>}
        </div>
    )
}
