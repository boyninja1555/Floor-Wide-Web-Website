import { useEffect, useState } from "react"

export default function NavBack() {
    const [scrollY, setScrollY] = useState(0)
    const [isTop, setIsTop] = useState(true)

    useEffect(() => {
        function onScroll() {
            setScrollY(window.scrollY)
        }

        window.addEventListener("scroll", onScroll)
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    useEffect(() => {
        if (scrollY > 0)
            setIsTop(false)
        else
            setIsTop(true)
    }, [scrollY])

    return isTop ? (
        <div className="w-full h-full absolute transition-all duration-[.5s]" />
    ) : (
        <div className="bg-secondary/75 backdrop-blur-[5px] w-full h-full absolute transition-all duration-[.5s]" />
    )
}
