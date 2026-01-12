import type { signUpInput } from "@ryangomes0109/medium-common"
import { useState, type ChangeEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "./Button"
import axios from "axios"
import { BACKEND_URL_DEV } from "../config"

export const Auth = ({ type }: {
    type: "Signup" | "SignIn"
}) => {

    const [postInputs, setPostInputs] = useState<signUpInput>({
        name: "",
        username: "",
        password: ""
    })
    const navigate = useNavigate()
    async function sendSignUpRequest() {
        try {
            await axios.post(`${BACKEND_URL_DEV}/api/v1/users/signup`, {
                username: postInputs.username,
                name: postInputs.name,
                password: postInputs.password
            })
        } catch (error) {
            alert(`${error}`)
        }

    }


    async function sendSignInRequest() {
        try {
            const response = await axios.post(`${BACKEND_URL_DEV}/api/v1/users/signin`, {
                username: postInputs.username,
                password: postInputs.password
            })

            localStorage.setItem("token", response.data.token)
            localStorage.setItem("user", JSON.stringify(response.data.user))
            navigate("/blogs")
        } catch (error) {
            alert(`${error}`)
        }

    }

    return <div className="h-screen flex justify-center flex-col">
        <div className="flex justify-center max-w-6xl">
            <div>
                <div className="text-4xl font-extrabold px-6">
                    {type === "Signup" ? "create an account" : "Glad to see you back"}

                </div>
                <div className="text-slate-600 text-center pt-2">
                    {type === "Signup" ? "Already have an account?" : "Do not have an account?"}

                    <Link className="pl-1 underline" to={type === "Signup" ? "/signin" : "/signup"}>

                        {type === "Signup" ? "Sign In" : "Sign Up"}

                    </Link>
                </div>
                <div className="pt-4">
                    <LabelInput label="Username" type="text" placeholder="Enter your username" onChange={(e) => {
                        setPostInputs(c => ({
                            ...c,
                            name: e.target.value
                        }))
                    }} />
                </div>
                <div className="pt-4">
                    <LabelInput label="Email" type="email" placeholder="Enter your email" onChange={(e) => {
                        setPostInputs(c => ({
                            ...c,
                            username: e.target.value
                        }))
                    }} />
                </div>
                <div className="pt-4">
                    <LabelInput label="Password" type="password" placeholder="Enter your password" onChange={(e) => {
                        setPostInputs(c => ({
                            ...c,
                            password: e.target.value
                        }))
                    }} />
                </div>
                <div className="pt-5 flex justify-center">
                    <Button content={type === "Signup" ? "Sign Up" : "Sign In"} onClick={type === "Signup" ? sendSignUpRequest : sendSignInRequest} />
                </div>
            </div>
        </div>
    </div>
}

interface LabelInputs {
    label: string,
    placeholder: string,
    onChange: (e: ChangeEvent<HTMLInputElement>) => void,
    type: string
}

function LabelInput({ label, placeholder, onChange, type }: LabelInputs) {

    return <>
        <div>
            <label className="block mb-2.5 text-sm  text-heading font-bold">{label}</label>
            <input type={type} id="visitors" onChange={onChange} className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-2.5 py-2 shadow-xs placeholder:text-body hover:border-blue-400 rounded-md" placeholder={placeholder} required />
        </div>

    </>

}