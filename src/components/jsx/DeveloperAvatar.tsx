import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useEffect } from "react"

export interface DeveloperAvatarProps {
    fullName: [string, string]
    githubUsername: string
}

export default function DeveloperAvatar({ fullName, githubUsername, }: DeveloperAvatarProps) {
    useEffect(() => {
        console.log(`https://github.com/${githubUsername}.png`)
    }, [])

    return (
        <Avatar className="w-14 h-14">
            <AvatarImage src={`https://github.com/${githubUsername}.png`} alt={fullName.join(" ")} />
            <AvatarFallback>{fullName[0][0]}{fullName[1][0]}</AvatarFallback>
        </Avatar>
    )
}
