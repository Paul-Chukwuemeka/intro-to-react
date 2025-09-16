function Header() {
  return (
    <div className="w-full max-w-300 m-auto sticky top-4 shadow-sm h-18  rounded-full px-8 items-center justify-between flex">
      <h1 className="font-extrabold text-3xl">Logo</h1>
      <ul className="flex justify-between font-semibold text-lg w-full max-w-60">
        <li>About</li>
        <li>Faqs</li>
        <li>Contact</li>
      </ul>
    </div>
  );
}

export default Header;
