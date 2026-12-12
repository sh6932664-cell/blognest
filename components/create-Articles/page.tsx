"use client";
import {useState, useEffect} from "react";
//import { useRouter } from "next/navigation";
//import { authClient } from "@/lib/auth-client";
//import { useSession } from "@better-auth-ui/react";

/*type CreateProps = {
  title: string;
  content: string;
  setTitle: (value: string) => void;
  setCont: (value: string) => void;
  Id : number;
  editId: number | null;
};*/

 export default function CreateArticles() {

     const [editId, setEditId] = useState<number | null>(null);
     const [title, setTitle] = useState<string>("");
     const [content, setCont] = useState<string>("");

   /*const router = useRouter();

   const { data: session, isPending } = useSession(authClient);

   useEffect(() => {
     if (!isPending && !session) {
       router.replace("/auth/sign-in");
     }
    }, [isPending, session, router]);

   if (isPending || !session) {
     return <p>Checking authentication...</p>;
   }*/

   
  async function saveArticles() {
     const request = await fetch('/api/articles', {
       method : "POST",
       headers : { "Content-Type" : "Application/json", },
       body : JSON.stringify({
          title,
          content, 
          category : "Technology",
       }),
     });

    const data = await request.json();
    console.log(data);
    if (data.success) {
       //setEditId(id);
       setTitle("");
       setCont("");
    }
  }
  
  return (
     <main className="min-h-screen bg-slate-900 text-white p-6">
    <form onSubmit={(e) => {e.preventDefault();
                            console.log("React form submitted");
      if(!title.trim() || !content.trim()) return;
      
      saveArticles();  
  }} 
      className="flex flex-col rounded-lg border border-orange-500 p-5 mt-20">
     <label>Title</label>
      <input className="border border-orange-400 rounded-sm " 
        type="text" 
        name="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}/>
       <br />
     <label>Content</label>
      <textarea className="border border-orange-400 rounded-sm " 
        name="content"
        value={content}
        onChange={(e) => setCont(e.target.value)}/>
       <br />
   <button className="border" type="submit">
      {editId !== null ? "Edit Article" : "Publish Article"}
   </button>    
    </form>
    </main>
  );
 }