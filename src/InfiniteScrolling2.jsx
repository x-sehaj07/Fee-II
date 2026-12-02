import { useState,useEffect, useRef } from "react";
const limit=30;
const InfiniteScrolling2=()=>{
    const[products,setproducts]=useState([]);
    const[loading,setloading]=useState(false);
    const[error,seterror]=useState(null);
    const loadingref=useRef();
    const [skip,setskip]=useState(0);
    const[total,settotal]=useState(null);
    const moredata=total==null || skip<total
    async function loadingData(){
        try{
            setloading(true);
            seterror(null);
            const res=await fetch(`https://dummyjson.com/product?limit=${limit}&skip=${skip}`)
            if(!res.ok)  throw new Error("API request Failed");
            const data=await res.json();
            console.log(data);
            setproducts(prev=>[...prev,...data.products]);
            setskip(prev=>prev+30);
            settotal(data.total);    
        }
        catch(error){
            seterror(error.message);
        }
        finally{
            setloading(false);
        }
    }
    useEffect(()=>{
        if(loading || error || !moredata) return 
        const observer=new IntersectionObserver(
            ([entry])=>{
                if(entry.isIntersecting) loadingData()
            },{rootMargin: "0px 0px 50px 0px"}
        )
        observer.observe(loadingref.current);
        return ()=>observer.disconnect();
    })
    useEffect(()=>{
        loadingData();
    },[])
    return(
        <>
        <h1>Infinite Scrolling</h1>
        <ol>
            {products.map((product)=>{
                return(<li key={product.id}>{product.title}</li>)
            })}
        </ol>
        {error && (<p>Failed: {error} <button onClick={loadingData}>Retry</button></p>)}
        <div ref={loadingref}>
            {loading && "loading..."}
            {!moredata && (<p>No more products</p>)}
        </div>
        </>
    )
}
export default InfiniteScrolling2;