import type { ButtonHTMLAttributes, DetailedHTMLProps, MouseEventHandler } from "react"

interface ButtonInputs {
    content: string,
    onClick: MouseEventHandler<HTMLButtonElement>
}

export const Button = ({ content, onClick }: ButtonInputs) => {
    return <div className="w-full">
        <button
            onClick={onClick}
            className="inline-block cursor-pointer items-center justify-center rounded-xl border-[1.58px] border-zinc-600 bg-zinc-950 w-full py-2 font-medium text-slate-200 shadow-md transition-all duration-300 hover:transform-[translateY(-.335rem)] hover:shadow-xl max-w-full"
        >
            {content}
        </button>
    </div>

}