import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="sticky bottom-0 mt-10 -mx-4 sm:mx-0 sm:mb-4 sm:rounded-2xl bg-card/95 backdrop-blur border-t sm:border border-border/70 shadow-card">
            <ul className="grid grid-cols-2">
                <li>
                    <NavLink
                        className="flex flex-col items-center justify-center gap-1 py-3 text-xs font-semibold transition text-primary active"
                        to="/" data-status="active" aria-current="page"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-dices size-5 fill-primary/20" aria-hidden="true">
                            <rect width="12" height="12" x="2" y="10" rx="2" ry="2">
                            </rect>
                            <path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6">

                            </path>
                            <path d="M6 18h.01"></path>
                            <path d="M10 14h.01">
                            </path>
                            <path d="M15 6h.01">
                            </path>
                            <path d="M18 9h.01">
                            </path>

                        </svg>
                        ایده بساز
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/saved"
                        className="flex flex-col items-center justify-center gap-1 py-3 text-xs font-semibold transition text-muted-foreground hover:text-foreground"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-heart size-5" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5">
                            </path>
                        </svg>ذخیره‌شده
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar