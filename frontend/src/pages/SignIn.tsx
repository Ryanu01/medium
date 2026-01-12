import { Auth } from "../components/Auth"
import { Quote } from "../components/Quote"

export const SignIn = () => {
    return <div>
        <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div>
                        <Auth type="SignIn"/>
                    </div>
                    <div className="hidden md:block">
                        <Quote />
                    </div>
                </div>       
    </div>
}