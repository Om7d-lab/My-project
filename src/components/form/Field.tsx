import clsx from 'clsx';

const base =
  'w-full border-0 border-b border-charcoal/20 bg-transparent px-0 py-3 text-charcoal placeholder:text-espresso/40 transition-colors focus:border-tomato focus:outline-none focus:ring-0';

export function Label({
  children,
  htmlFor,
}: {
  children: React.ReactNode;
  htmlFor?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1 block text-[11px] uppercase tracking-wide2 text-espresso/60"
    >
      {children}
    </label>
  );
}

export function Input(
  props: React.InputHTMLAttributes<HTMLInputElement> & { label?: string }
) {
  const { label, id, className, ...rest } = props;
  return (
    <div>
      {label && <Label htmlFor={id}>{label}</Label>}
      <input id={id} className={clsx(base, className)} {...rest} />
    </div>
  );
}

export function Textarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }
) {
  const { label, id, className, ...rest } = props;
  return (
    <div>
      {label && <Label htmlFor={id}>{label}</Label>}
      <textarea id={id} className={clsx(base, 'resize-none', className)} {...rest} />
    </div>
  );
}

export function Select(
  props: React.SelectHTMLAttributes<HTMLSelectElement> & {
    label?: string;
    children: React.ReactNode;
  }
) {
  const { label, id, className, children, ...rest } = props;
  return (
    <div>
      {label && <Label htmlFor={id}>{label}</Label>}
      <select id={id} className={clsx(base, 'cursor-pointer', className)} {...rest}>
        {children}
      </select>
    </div>
  );
}
