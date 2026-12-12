"use client";

import { useState, useEffect, useContext} from "react";
import ArticleCard from "@/components/ArticleCards";
//import CreateArticles from "@/app/create/page";

export default function Explore() {
  const [arr, setArr] = useState([]);
   const [title, setTitle] = useState("");
   const [content, setCont] = useState("");
   const [isEditing, setIsEditing] = useState("");
   // const [content, setCont] = useState("");
   //const [Id, setId]  = useState(null);
  //const norvar;
  
  useEffect(() => {
  async function getArticles() {

   const res = await fetch("/api/articles");
   const data = await res.json();

      setArr(data.articles);
    }
      getArticles();
  }, []);

  async function editArticle(id:number) {

       console.log("Edit clicked:", id);
       const respo = await fetch(`/api/articles/${id}`);
       const edit = await respo.json();

    if (edit.success) {
          setTitle(edit.articles.title);
          setCont(edit.articles.content);
          
       }
  }
  
  
  return (
    <main className="bg-slate-900 min-h-screen">
      {/*} <CreateArticles
        
        title={title}
        content={content}
        setTitle={setTitle}
        setCont={setCont}
        isEditing={isEditing}/>*/}
      
      {/*} <h1>Article no.{Id} is clicked</h1> */}
      <h1 className="flex justify-center mt-20 text-white">The Published Articles</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:grid-cols-3 gap-6">
       {arr.map((article) => (
         <ArticleCard
           key={article.id}
           id={article.id}
           title={article.title}
           category={article.category}
           description={article.content}
           toEdit={editArticle}/>
          
        ))}
      </div>
    </main>
  );
}

