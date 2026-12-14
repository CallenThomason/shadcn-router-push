import QuoteBox from "@/components/QuoteBox";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
 
  return (
  <main className="p-8">
     
    <h1 className="text-3xl font-bold">Lawn and Order</h1>
    
      <QuoteBox /> 
  </main>
  );
}
