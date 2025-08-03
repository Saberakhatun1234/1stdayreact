import Button from "./button"


function Hero() {
  return (
    <div>
     <h1 className='text-4xl text-lime-600 text-center'>Well come to React First Project </h1>
     <p className='text-sky-900 text-2xl'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nobis beatae sapiente delectus inventore rem fugiat incidunt illo ipsa id ullam consectetur suscipit, voluptatibus repudiandae repellat voluptatum atque corrupti accusamus et.</p>

<Button btntxt={"Props"}/>
      
      {/* react js is a javascript library, library is a collection of prewritten code */}
      {/* component is a small piece of code or object which is use to reuse code */}
      {/* props means properties which is use to change component content dinamically ,,, ====> functional component :it use when a funtion behave like a component , in component file name and funtion name must be same and first latter must be in upper case.*/}
    </div>
  )
}

export default Hero
