const InputField = ({ id, label, icon: Icon, rightElement, ...props }) => (
  <div className="flex gap-4">
    <Icon size={20} className="mt-9 text-slate-700" />
    <div className="flex-1">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          required
          className="w-full rounded-lg border border-gray-200 py-2.5 pr-10 pl-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          {...props}
        />
        {rightElement}
      </div>
    </div>
  </div>
);

export default InputField;
