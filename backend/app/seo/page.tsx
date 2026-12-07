export default function Page() {
  return (
    <div className="p-5">
      <form className="w-1/2">
        <label
          htmlFor="countries"
          className="font-bold"
        >
          Select an option
        </label>

        <select
          id="countries"
          defaultValue=""
          className="block mt-2 w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs"
        >
          <option value="" disabled>
            Choose a country
          </option>

          <option value="US">United States</option>
          <option value="CA">Canada</option>
          <option value="FR">France</option>
          <option value="DE">Germany</option>
        </select>
      </form>
    </div>
  );
}