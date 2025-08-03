type ButtonProps = {
  btntxt: string,
}

function Button({btntxt}:ButtonProps) {
  return (
    <div>
      <button type="button" className="bg-sky-600 text-white p-4 rounded m-8">
        {btntxt}
      </button>
    </div>
  )
}

export default Button
