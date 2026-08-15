import * as React from "react";
import { Check, ChevronDown } from "lucide-react";

export function Select({
  value,
  onChange,
  options = [],
  placeholder,
  disabled,
  className = "",
}) {
  return (
    <select
      className={
        "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm shadow-inner focus:outline-none focus:ring-2 focus:ring-emerald-500 " +
        className
      }
      value={value ?? ""}
      onChange={(e) => onChange && onChange(e.target.value || null)}
      disabled={disabled}
    >
      <option value="">{placeholder ?? "Seleccione..."}</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.value ?? opt.label}
          {opt.label && opt.value !== opt.label ? ` - ${opt.label}` : ""}
        </option>
      ))}
    </select>
  );
}

export function MultiSelect({
  value = [],
  onChange,
  options = [],
  placeholder,
  disabled,
  exclusiveValues = [],
  className = "",
}) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef(null);
  const selectedValues = Array.isArray(value) ? value : value ? [value] : [];

  React.useEffect(() => {
    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const selectedOptions = options.filter((option) =>
    selectedValues.includes(option.value)
  );
  const buttonLabel =
    selectedOptions.length === 0
      ? placeholder ?? "Seleccione..."
      : selectedOptions.length === 1
        ? selectedOptions[0].label
        : `${selectedOptions.length} regiones seleccionadas`;

  const toggleValue = (optionValue) => {
    const isSelected = selectedValues.includes(optionValue);
    let nextValues;

    if (isSelected) {
      nextValues = selectedValues.filter((item) => item !== optionValue);
    } else if (exclusiveValues.includes(optionValue)) {
      nextValues = [optionValue];
    } else {
      nextValues = [
        ...selectedValues.filter((item) => !exclusiveValues.includes(item)),
        optionValue,
      ];
    }

    onChange?.(nextValues);
  };

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-left text-sm shadow-inner transition hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
        onClick={() => setOpen((current) => !current)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="truncate">{buttonLabel}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && !disabled && (
        <div
          className="absolute z-[1000] mt-1 max-h-72 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl"
          role="listbox"
          aria-multiselectable="true"
        >
          {options.map((option) => {
            const isSelected = selectedValues.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-emerald-50 focus:bg-emerald-50 focus:outline-none"
                onClick={() => toggleValue(option.value)}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    isSelected
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-slate-300 bg-white"
                  }`}
                >
                  {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
                </span>
                <span>{option.label ?? option.value}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
