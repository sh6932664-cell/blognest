type ArticleCardProps = {
    id : number, 
    category : string;
    title : string;
    description : string;
    toEdit: (id:number) => void;
};

export default function ArticleCards({id, category, title, description, toEdit}: ArticleCardProps) {

  return (

      <section className="mt-20 border border-slate-700 rounded-sm **:rounded-sm">
        {/* image div */}
        <div className="border border-blue-900 py-20 m-2">{/* image */}</div>
      
      {/* upper div */}
         <div className=" border border-blue-900 m-2">
          
          {/* category div */}
          <div className="m-2 flex justify-between border border-slate-500">
            <h1 className="p-2 m-2 rounded-sm bg-blue-900">{category}</h1>
            <button className="p-2 px-4 m-2 bg-slate-600"
              onClick={() => toEdit(id)}>Edit</button>
            <p className="p-2 m-2">↗️</p>
          </div>
          
          {/* title div */}
        <div className="p-2">
           <h2 className="font-bold">{title}</h2>
          
          {/* description */}
           <p className="text-sm">{description}</p>
        </div>
          
          {/* closed upper div and section*/}
      </div>
    </section>
  );
}
