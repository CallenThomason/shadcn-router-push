"use client"

import { Input } from "./ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react"
import { Button } from "./ui/button";

//any time state is being changed we need to put use client

const QuoteBox = () => {
    //This is what is Typed in the the box
    const [address, setAddress] = useState("");

    //useRouter is a hook, so it goes at the top with useState
    const router = useRouter(); 

    //This function will run when the button is clicked
    const handleQuote = (): void => {
        if(address === ""){
            return; 
        }

        router.push("/pages/services"); 
    }

  return (
    <div className="mt-6 flex max-w-md gap-2">

      <Input
      value={address}
      onChange={(event) => setAddress(event.target.value)}
      placeholder="Enter Street Address"
      />
      <Button onClick={handleQuote}>Get a Quote</Button>
    </div>
  )
}

export default QuoteBox
