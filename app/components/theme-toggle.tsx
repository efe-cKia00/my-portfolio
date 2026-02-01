'use client'

import { useEffect, useState} from "react"
import { useTheme } from "next-themes"




export function ThemeToggle() {
    const [ mounted, setMounted ] = useState(false)
    const { theme, setTheme } = useTheme()

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return null
    }

    return (
    <select
        value={theme}
        className="px-2 py-1 rounded-lg border-gray-300 bg-white text-gray-900"
        onChange={(e) => setTheme(e.target.value)}
    >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
    </select>
    )
}
