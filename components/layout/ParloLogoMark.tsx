export function ParloLogoMark() {
    return (
        <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs transition-transform duration-200 group-hover:scale-105"
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                className="size-5"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M5 6.75C5 5.23122 6.23122 4 7.75 4H16.25C17.7688 4 19 5.23122 19 6.75V13.25C19 14.7688 17.7688 16 16.25 16H10.5L6.5 19.25V16H7.75C6.23122 16 5 14.7688 5 13.25V6.75Z"
                    stroke="currentColor"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <circle cx="9.25" cy="10" r="1.15" fill="currentColor" />
                <circle cx="12" cy="10" r="1.15" fill="currentColor" />
                <circle cx="14.75" cy="10" r="1.15" fill="currentColor" />
            </svg>
        </span>
    );
}
