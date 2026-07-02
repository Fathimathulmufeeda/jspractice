// async function greet(){
    //     console.log("hy,there")
    // }
    // console.log(greet()) 
    
    // async function sum(){
    //     return 5+5
    // }
    // sum().then(res => console.log(res));


    async function test() {
        console.log("Start");
      
       let r= await new Promise(resolve => { setTimeout(() => { resolve("Done waiting"); }, 2000);  });

      
       console.log(r)
        console.log("End");
        
      }
      
      test();
        
    