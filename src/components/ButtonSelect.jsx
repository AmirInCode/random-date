const ButtonSelect = ({ title, icon , mood, setMood}) => {
    return (
        <button
            type="button"
            className={`px-4 py-2.5 rounded-full text-sm font-semibold border transition-all duration-200 ${mood === title ? 'bg-primary text-primary-foreground border-primary scale-105 shadow-lg' : 'bg-card text-foreground border-border hover:border-primary/40 hover:bg-accent/40' } `}
            onClick={()=>setMood(title)}
        >
            <span
                className="ml-1">
                {icon}
            </span>
            {title}
        </button>
    );
}

export default ButtonSelect;