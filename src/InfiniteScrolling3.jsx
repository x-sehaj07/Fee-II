import { useEffect } from "react";

function InfiniteScrolling3(){
    const limit=50;
    const [skip,setskip]=useState(0);
    const [products,setProducts]=useState([]);
    const [total,settotal]=useState(0);
    const[error,seterror]=useState(null);
    const[loading,setloading]=useState(false);
    async function productsload(){
    try{
            setloading(true);
            seterror(null);
            const res=await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
            if(!res.ok) throw new Error("API not fetched");
            const data=await res.json();
            setProducts(data.products);
            settotal(data.total);     
            setskip(prev=>prev+50); 
        }
        catch( e){
            seterror(e);
        }
        finally{
            setloading(false);
        }
    }
    return (
        <> 
        {useEffect(()=>{
            productsload();
        })
    }
        
        </>
    )
}
export default InfiniteScrolling3;