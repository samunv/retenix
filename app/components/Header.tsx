import {RiVideoFill} from "react-icons/ri";

export default function Header() {
    return (
        <header className="fixed top-0 p-7 bg-black flex flex-row flex-nowrap justify-between items-center w-full">
            <div className="flex items-center">
                <RiVideoFill className="text-purple-700 rotate-15" size="50"/>
                <h1 className="font-inter font-extrabold text-5xl bg-gradient-to-r from-purple-700 to-purple-300 bg-clip-text text-transparent">Retenix</h1>
            </div>

            <nav>
                <ul className="list-unstyled flex flex-row gap-5">
                    <li className="flex items-center">Precios</li>
                    <li className="flex items-center">FAQ</li>
                </ul>
            </nav>

        </header>)
}