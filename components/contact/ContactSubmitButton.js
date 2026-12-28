const BUTTON_CLASS = `
w-full
sm:max-w-[237px]
h-[55px]

cursor-pointer
inline-flex
items-center
justify-center

rounded-[5px]

bg-brand-fill
border
border-brand

text-white
text-[16px]
font-medium
tracking-[0.2px]

transition-all
duration-300

hover:bg-brand-fill-hover
hover:border-brand-fill-hover

focus:outline-none
focus:ring-4
focus:ring-brand/40

disabled:opacity-40
disabled:cursor-not-allowed
disabled:hover:bg-brand-fill
disabled:hover:border-brand
`

export function ContactSubmitButton({

    text = "Submit",

    type = "submit",

    disabled = false,

    loading = false,

} = {}) {

    return `

<button
    type="${type}"
    ${disabled || loading ? "disabled" : ""}
    aria-disabled="${disabled || loading}"
    aria-busy="${loading}"
    class="${BUTTON_CLASS}">

    ${loading
            ? `
<span
    class="inline-flex items-center gap-3">

    <span
        class="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin">
    </span>

    Sending...

</span>
`
            : text}

</button>

`.trim();

}