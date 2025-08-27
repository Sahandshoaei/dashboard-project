//main page

let burgerBtn = document.querySelector(".burger-menu");
let sideBtn = document.querySelector(".sidebar")

let bg_cover= document.querySelector(".bg-cover")

let btn_notif = document.getElementById("btn-notif");
let list_notif = document.getElementById("list-notif");

let btn_acc = document.querySelector(".arrow");
let list_acc = document.querySelector(".user-account-list");

let lightmode_btn = document.querySelector("#lightmode-btn");
let darkmode_btn = document.querySelector("#darkmode-btn");

//message chat page

let sidebarChat_btn = document.querySelector(".sidebar-chat-btn");
let sidebarChat_show = document.querySelector(".sidebar-chat");

let input_search_chat = document.querySelector('#input-search-chat');
//وقتی رو ناحیه سمت راست ساید کلیک میشه دیسپلی بلاک ازش گرفته میشه و ساید بسته بشه


/*علامت سوال به این معنیه که اگر نال نبود ایونت لیسنر رو اجرا کن.اینو بخاطر صفحه نمودارها مینویسیم چون دارک مود لایت مود کار نمیکنه اونجا */


let dropdown_sidebar_menu = document.querySelectorAll('.dropdown-sidebar-menu');

dropdown_sidebar_menu.forEach(menu=>{
  menu.addEventListener('click',e=>{
    console.log(e.target)
    let menuTarget = e.target
    if(menuTarget == menu){
      let childSubMenu= menuTarget.querySelector('.sub-menu-sidebar');
      let arrowSvg = menuTarget.querySelector('.arrow-sub-menu')
      // console.log(arrowSvg)
      // console.log(childSubMenu)
      childSubMenu.classList.toggle('show-sub-menu');
      arrowSvg.classList.toggle("arrow-top")
    }
  
  })
})


const setThemeMOde = (themeMode) =>{
  // console.log("click")
  document.documentElement.setAttribute("data-theme",themeMode);
  lightmode_btn.classList.toggle('active_darkmode',themeMode === 'light')
  darkmode_btn.classList.toggle('active_darkmode',themeMode === "dark")
  localStorage.setItem('themeMode',themeMode)
  
  let labelsColor = themeMode == 'dark'? '#9E9E9E' : '#353E4D'



  if(chartDiagram_bitcoin){
    //اگر چارت داخل اون المنت رندر شده میتونی اپدیتش کنی
    chart.updateOptions({
      yaxis:{
        labels:{
          style:{
            colors:'#9E9E9E'
          }
        }
      }
      ,
      xaxis:{
        labels:{
          style:{
            colors:'#9E9E9E'
          }
        }
      }
    })

  }

}

lightmode_btn?.addEventListener('click', event => setThemeMOde('light'))
darkmode_btn?.addEventListener('click', event => setThemeMOde('dark'))





bg_cover?.addEventListener("click",()=>{
  // console.log("click");
   sideBtn.classList.remove("side-active")
   bg_cover.classList.remove('side-active')
   sidebarChat_show.classList.remove("sidebarChat-active")

})
//وقتی رو برگرمنو کلیک میشه ساید باز بشه
burgerBtn?.addEventListener("click", ()=>{
   
     console.log("click");
     sideBtn.classList.add("side-active")
     bg_cover.classList.add('side-active')
    

})





btn_notif?.addEventListener("click",(e)=>{
   console.log("click on notif");
  list_notif.classList.toggle("show-message");
})

btn_acc?.addEventListener("click",(e)=>{
  // console.log(e.target);
  list_acc.classList.toggle("show-user-accounts");

})



/*diagram */

var options = {
     chart: {
       type: 'area',
       fontfamily:'Raleway',
       width:'100%',
       height: '60%'
     },
     series: [{
       name: 'فروش',
       data: [30,40,35,50,49,60,70,91,125]
     }],
     xaxis: {
       categories: [1991,1992,1993,1994,1995,1996,1997, 1998,1999],
       
        labels:{
          style:{
            colors : '353E4D',
          }
        }
     },
     yaxis:{
      labels:{
        style:{
          colors : '353E4D',
        }
       }
     },

     axisBorder: {
      show: true,
      color: '#78909C',
      height: 1,
      width: '100%',
      offsetX: 0,
      offsetY: 0
   },
   axisTicks: {
    show: false,
  
},

     dataLabels: {
          enabled: false,
          
        },
       
        fill: {
          colors:['#3A6FF8'],
          type: 'gradient',
          gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.1,
          opacityTo: 1,
          stops: [0, 50, 100],
            
          }
        }
   }

   let chartDiagram_bitcoin = document.querySelector(".chart-diagram");

   var chart = new ApexCharts(chartDiagram_bitcoin, options);
    // console.log('llllll:::::')
   if(chartDiagram_bitcoin){
    //اگر داخل اون صفحه بودیم چارت رو رندر کن
    chart.render();
   }
   
 

   /*وقتی روی فیلتر های زمانی نمودار کلیک شد دیتا ها رو اپدیت کن */

   let threeHour = document.querySelector('.threehour-btn');

   threeHour?.addEventListener('click',function(e){
      console.log('click')
      chart.updateSeries([{
      name: 'test',
      data: [740,460,30,40,35,50,49,60,70,91,125]
    }])
   })



  //  lightmode_btn.addEventListener("click",event=>{
  //   console.log(event.target);
  //   document.documentElement.setAttribute('data-theme','light');
  //   //تم لایت رو اضافه کن
  //   // localStorage.setItem("themeMode","light");
  //   //وقتی رو حالت لایت کلیک شد تو لوکال استورج ذخیره کن
  
  //   // lightmode_btn.classList.add("active_darkmode");
  //   // darkmode_btn.classList.remove("active_darkmode");
  //   /*وقتی رولایت کلیک شد کلاس اکتیو رو به لایت اضافه کن و از دارک بگیر */
  // })
  
  // darkmode_btn.addEventListener("click",event=>{
  //   console.log(event.target);
  //   document.documentElement.setAttribute('data-theme','dark');
  //   /* تم دارک رو در لحظه به سند اچ تی ام ال اضافه کن*/
  //   localStorage.setItem("themeMode","dark");
  //   //وقتی رو حالت دارک کلیک شد تو لوکال استورج ذخیره کن
    
  //   darkmode_btn.classList.add("active_darkmode");
  //   lightmode_btn.classList.remove("active_darkmode");
  //    /*وقتی رو دارک کلیک شد کلاس اکتیو رو به دارک اضافه کن و از لایت بگیر */
  // })
  
  // /* وقتی صفحه رو رفرش میکنیم حالت دارک میپره. برای حل این مشکل این کارو انجام میدیم:*/
  
  let saveThemeMode = localStorage.getItem("themeMode");

  setThemeMOde(saveThemeMode || "light");

  /* وقتی تو یک تب ناشناس باز کنیم مقدار پیش فرض دیتا تم ما نال خواهد شد برای همین باید پیش فرضشو تعیین کنیم*/




  /*کلیدشو بگیر و ولیوشو به من بده */
  
  // if(saveThemeMode == "dark"){
  //   document.documentElement.setAttribute("data-theme","dark");
  //   darkmode_btn.classList.add('active_darkmode');
  //   lightmode_btn.classList.remove('active_darkmode')
  // }
  // else{
  //   document.documentElement.setAttribute("data-theme","light");
  //   lightmode_btn.classList.add('active_darkmode')
  //   darkmode_btn.classList.remove('active_darkmode')
  // }





  /*chart.js */

    /*first row  */

  const ctx = document.getElementById('graph-1');
  const ctx2 = document.getElementById('graph-2');
  const ctx3 = document.getElementById('graph-3');
  const ctx4 = document.getElementById('secondrow-graph-1');

  // console.log('ctx..',ctx)
 
  if(ctx||ctx2||ctx3){
    
    //اگر داخل صفحه گراف ها بودیم این چارت هارو رندر کن
      /*ctx */
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['M', 'T', 'W', 'T', 'F', 'S','S'],
      datasets: [{
        label: 'chart',
        data: [50,20,10,20,50,40,10],
        borderWidth: 0,
        borderRadius: 4,
        backgroundColor:"#fff",
        maxBarThickness:6
      }]
    },
    options: {
      responsive:true,
      maintainAspectRatio:false,/*نموار کل عرض کانتینر رو میگیره و به صورت ریسپانسیو با تغییر سایز صحفه اندازش عوض میشه */
      plugins:{/*برای نمایش ندادن تایتل نمودار */
        legend:{
          display:false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid:{
            color:"#fff",
            drawBorder:false,
            drawTicks:false,
            drawOnChartArea:true/*برای اینکه خط ها از کادر نزنن بیرون */
          },
          border:{
            dash:[5,6]
          },
          ticks:{
            padding:10,
            color:"#fff",
            font:{
              size:14,
              weight:400
            }
          }
        },
        x:{
          ticks:{
            color:"#fff",
            font:{
              size:14,
              weight:400
            }
          },
          grid:{
            color:"#fff",
            drawBorder:false,
            drawTicks:false,
            drawOnChartArea:true
          },
          border:{
            dash:[5,6]
          }
        }
      }
    }
  });

  /*ctx2 */
  new Chart(ctx2, {
    type: 'line',
    data: {
      labels: ['M', 'T', 'W', 'T', 'F', 'S','S'],
      datasets: [{
        label: 'chart',
        data: [50,20,10,20,50,40,10],
        borderWidth: 3,
        pointRadius:4,
        pointwidth:12,
        borderRadius: 4,
        borderColor:"#fff",
        // fill:true,
        pointBackgroundColor:'#fff',
        pointBorderColor:'transparent',
        backgroundColor:"#fff",
        maxBarThickness:1
      }]
    },
    options: {
      responsive:true,
      maintainAspectRatio:false,/*نموار کل عرض کانتینر رو میگیره و به صورت ریسپانسیو با تغییر سایز صحفه اندازش عوض میشه */
      plugins:{/*برای نمایش ندادن تایتل نمودار */
        legend:{
          display:false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid:{
            color:"#fff",
            drawBorder:false,
            drawTicks:false,
            drawOnChartArea:true/*برای اینکه خط ها از کادر نزنن بیرون */
          },
          border:{
            dash:[5,6]
          },
          ticks:{
            padding:10,
            color:"#fff",
            font:{
              size:14,
              weight:400
            }
          }
        },
        x:{
          ticks:{
            color:"#fff",
            font:{
              size:14,
              weight:400
            }
          },
          grid:{
            color:"#fff",
            drawBorder:false,
            drawTicks:false,
            drawOnChartArea:true,
            display:false
          },
          border:{
            dash:[5,6]
          }
        }
      }
    }
  });

/*ctx3 */
  new Chart(ctx3, {
    type: 'line',
    data: {
      labels: ['M', 'T', 'W', 'T', 'F', 'S','S'],
      datasets: [{
        label: 'chart',
        data: [50,20,10,20,50,40,10],
        borderWidth: 3,
        pointRadius:4,
        pointwidth:12,
        borderRadius: 4,
        borderColor:"#fff",
        // fill:true,
        pointBackgroundColor:'#fff',
        pointBorderColor:'transparent',
        backgroundColor:"#fff",
        maxBarThickness:1
      }]
    },
    options: {
      responsive:true,
      maintainAspectRatio:false,/*نموار کل عرض کانتینر رو میگیره و به صورت ریسپانسیو با تغییر سایز صحفه اندازش عوض میشه */
      plugins:{/*برای نمایش ندادن تایتل نمودار */
        legend:{
          display:false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid:{
            color:"#fff",
            drawBorder:false,
            drawTicks:false,
            drawOnChartArea:true/*برای اینکه خط ها از کادر نزنن بیرون */
          },
          border:{
            dash:[5,6]
          },
          ticks:{
            padding:10,
            color:"#fff",
            font:{
              size:14,
              weight:400
            }
          }
        },
        x:{
          ticks:{
            color:"#fff",
            font:{
              size:14,
              weight:400
            }
          },
          grid:{
            color:"#fff",
            drawBorder:false,
            drawTicks:false,
            drawOnChartArea:true,
            display:false
          },
          border:{
            dash:[5,6]
          }
        }
      }
    }
  });
  }


  /*second row charts */

 

  new Chart(ctx4, {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat','Sun'],
      datasets: [{
        label: 'chart',
        data: [50,20,10,20,50,40,10],
        borderWidth: 3,
        pointRadius:4,
        pointwidth:12,
        borderRadius: 4,
        borderColor:"#fff",
        // fill:true,
        pointBackgroundColor:'#fff',
        pointBorderColor:'transparent',
        backgroundColor:"#fff",
        maxBarThickness:1
      }]
    },
    options: {
  
      responsive:true,
      maintainAspectRatio:true,/*نموار کل عرض کانتینر رو میگیره و به صورت ریسپانسیو با تغییر سایز صحفه اندازش عوض میشه */
      plugins:{/*برای نمایش ندادن تایتل نمودار */
        legend:{
          display:false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid:{
            color:"#A9A9A9",
            drawBorder:false,
            drawTicks:false,
            drawOnChartArea:true/*برای اینکه خط ها از کادر نزنن بیرون */
          },
          
          ticks:{
            padding:10,
            color:"#A9A9A9",
            font:{
              size:14,
              weight:400
            }
          }
        },
        x:{
          ticks:{
            
            color:"#37393B",
            font:{
              size:14,
              weight:400
            }
          },
          grid:{
            color:"#fff",
            drawBorder:false,
            drawTicks:false,
            drawOnChartArea:true,
            display:false
          },
          border:{
            dash:[5,6]
          }
        }
      }
    
    }
  });


  //message page search user


  function FilterUser(){
    let usersInfoChat = document.querySelector('.user-info')
    let searchinput = input_search_chat.value.trim().toLowerCase()
    // console.log(searchinput)
    // console.log(usersInfoChat)
    
      Array.from(usersInfoChat).forEach(chatItem =>{
      let userName = chatItem.querySelector('.user-name h4').textContent.trim().toLowerCase()
      //  console.log(userName)

      if(userName.includes(searchinput)){
        chatItem.style.display = "block"
      }
      else{
        chatItem.style.display = "none"
      }
    })
  }


  window.addEventListener("load",e=>{
    //میخوایم وقتی صفحه لود شد آخرین پبام رو نشون بده
    let messageChatContent = document.querySelector('.message-chat-content');
    console.log(messageChatContent.scrollHeight)
    //یعنی اچقدر فضا داخلش داره اسکرول میشه;
    messageChatContent.scrollTo(0,messageChatContent.scrollHeight);
    //وقتی صفحه لود شد مسیج کانتنت رو پایین ترین حد اسکرولش رو بدخ من
})

  //یه سری ارور داریم که بخاطر صفحه نمودارهاست. داخل صفحه مسیج چون نمدارهار رو پیدا نمیکنه ارور میده



 //تو صفحه پیام ها وقتی رو سه نقطه کلیک شد لیست چت هارو باز کن

sidebarChat_btn.addEventListener("click",()=>{

  sidebarChat_show.classList.add("sidebarChat-active");
  bg_cover.classList.add("side-active")



})


//دراپ منو های سایدبار

