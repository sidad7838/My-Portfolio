
    // count = document.querySelector(".s_css");

     let one = document.querySelector(".range_");
    let two = document.querySelector(".range_2");
    let three =document.querySelector(".range_3");
    let four =document.querySelector(".range_4");
    let five =document.querySelector(".range_5");
    let six =document.querySelector(".range_6");

   let r = 0;
    let i = 0;
    let = j = 0;
    let m = 0;
    let p = 0;
    let n = 0;
    let str = 3;

        one.style.backgroundColor = "blue";
         two.style.backgroundColor = "blue";
            three.style.backgroundColor = "blue";
            four.style.backgroundColor = "blue";
            five.style.backgroundColor = "blue";
            six.style.backgroundColor = "blue";
            let css = document.querySelector(".s_2");
            let js = document.querySelector(".s_3");
            let my = document.querySelector(".s_4");
            let php = document.querySelector(".s_5");
            let node = document.querySelector(".s_6");
          

$(document).ready(function(){
    if(navigator.onLine != 1){
        document.write("Please Connect Your Internet");

    }
    else{

    let second  = document.querySelector(".timer");

   
   
  let go = setInterval(function(){

       let = $(".timer").html(str--);
       let val = $(".timer").html();
       if(val == 0){
        $(".timer").html("Go");
        clearInterval(go);
        if(second.innerHTML == "Go"){
        $(".start").hide();

        $(".header, .section, .projct, .feature, .nav_, .footer").removeClass("d-none");

        

        }
        else{
    

        }
        
       
       }
       else{
        $(".header, .section, .projct, .feature, .nav_, .footer").addClass("d-none");
        

       }
    },1000);
    
    let s_one = setInterval(function(){
    
        let ra_nge = $(".num").html(r++ +"%");
            one.style.width = r +"%";


           let html = $(".num").html();


          if(html == 90 + "%"){
                clearInterval(s_one);
                
                
            }
           
            else{
                
            }
            
        }, 100);

        let pro_2 = setInterval(function(){
             $(".s_2").html(i++ + "%");
             two.style.width = i +"%";

let val = css.innerHTML;

           if(val == 85 +"%"){

            clearInterval(pro_2);
           }

        }, 70);

        // code js progress

         let pro_ = setInterval(function(){
             $(".s_3").html(j++ + "%");
             three.style.width = j +"%";

let val = js.innerHTML;

           if(val == 83 +"%"){

            clearInterval(pro_);
           }

        }, 105);

        // start coding sql progress

          let db_ = setInterval(function(){
             $(".s_4").html(m++ + "%");
             four.style.width = m +"%";

let val = my.innerHTML;

           if(val == 88 +"%"){

            clearInterval(db_);
           }

        }, 110);

        // start coding php progress

              let back = setInterval(function(){
             $(".s_5").html(p++ + "%");
             five.style.width = p +"%";

let val = my.innerHTML;

           if(val == 70 +"%"){

            clearInterval(back);
           }

        }, 115);

        // start coding nodejs progress

          let back_ = setInterval(function(){
             $(".s_6").html(n++ + "%");
             six.style.width = n +"%";

let val = node.innerHTML;

           if(val == 40 +"%"){

            clearInterval(back_);
           }

        }, 120);
        $(".key").tooltip({
            placement:"right"
        }
        );
        $(".used").tooltip();

    }


    });

    // $(document).ready(funtion(){

    // });