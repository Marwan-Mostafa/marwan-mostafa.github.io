const WRAPPER_CLASS = `
flex
flex-col
gap-3
`;

const LABEL_CLASS = `
text-[16px]
font-medium
text-ink
select-none
`;

const CONTROL_BASE_CLASS = `
w-full
px-7
bg-surface
border
border-line-strong
rounded-[10px]
text-[16px]
text-ink
placeholder:text-faint
outline-none
transition-all
duration-300

hover:border-brand

focus:border-brand
focus:ring-4
focus:ring-brand/10
`;

const INPUT_CLASS = `
${CONTROL_BASE_CLASS}
h-[75px]
`;

const TEXTAREA_CLASS = `
${CONTROL_BASE_CLASS}
min-h-[120px]
py-6
resize-none
`;

const ERROR_CLASS = `
hidden
text-[13px]
font-medium
text-danger
`;

function buildCommonAttributes({
    id,
    name,
    placeholder,
    autocomplete,
    required,
    inputMode,
    describedBy,
}) {

    return `
        id="${id}"
        name="${name}"
        ${placeholder ? `placeholder="${placeholder}"` : ""}
        ${autocomplete ? `autocomplete="${autocomplete}"` : ""}
        ${inputMode ? `inputmode="${inputMode}"` : ""}
        ${required ? "required aria-required=\"true\"" : ""}
        aria-describedby="${describedBy}"
        aria-invalid="false"
    `;

}

function renderInput(props) {

    return `
        <input
            type="${props.type}"
            value="${props.value}"
            ${buildCommonAttributes(props)}
            class="${INPUT_CLASS}">
    `;

}

function renderTextarea(props) {

    return `
        <textarea
            ${buildCommonAttributes(props)}
            spellcheck="true"
            class="${TEXTAREA_CLASS}">${props.value}</textarea>
    `;

}

function renderControl(props) {

    if (props.type === "textarea") {

        return renderTextarea(props);

    }

    return renderInput(props);

}

export function ContactField({

    id = "",

    name = "",

    label = "",

    type = "text",

    value = "",

    placeholder = "",

    autocomplete = "",

    required = false,

} = {}) {

    const errorId = `${id}-error`;

    let inputMode = "";

    switch (type) {

        case "email":
            inputMode = "email";
            break;

        case "tel":
            inputMode = "tel";
            break;

        case "number":
            inputMode = "numeric";
            break;

        default:
            inputMode = "";
    }

    return `
<div class="${WRAPPER_CLASS}">

    <label
        for="${id}"
        class="${LABEL_CLASS}">

        ${label}

        ${required
            ? `
<span
    class="text-danger"
    aria-hidden="true">
    *
</span>
`
            : ""
        }

    </label>

    ${renderControl({

            id,

            name,

            type,

            value,

            placeholder,

            autocomplete,

            required,

            inputMode,

            describedBy: errorId,

        })}

    <p
        id="${errorId}"
        class="field-error ${ERROR_CLASS}"
        aria-live="polite">
    </p>

</div>
`.trim();

}