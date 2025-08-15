let searchInput=document.querySelector("input")
let mainTags=document.querySelector(".mainTags")
let mainPosts=document.querySelector(".mainPosts")

function getData(link){
    mainPosts.innerHTML=""

    let reqest=new XMLHttpRequest()
    reqest.open("Get" ,link,true )
    reqest.onload = ()=>{
        if(reqest.readyState==4 && reqest.status==200){
            let response =JSON.parse(reqest.responseText)
            let posts=response.posts
            // console.log(posts)
            posts.map((ele) =>{
                mainPosts.innerHTML+=`
                    <div class="postCard">
                        <h3>${ele.title}</h3>
                        <p>${ele.body}</p>
                        <div class="tag">
                            <span>#${ele.tags[0]}</span>    
                            <span>#${ele.tags[1]}</span>
                            <span>#${ele.tags[2]}</span>
                        </div>
                        
                        <div class="line"></div>
                        <div class="reactions">
                            <div class="views">
                                <i class="fa-solid fa-eye"></i>
                                ${ele.views}
                            </div>
                            <div class="likes">
                            <i class="fa-solid fa-heart"></i>
                                ${ele.reactions.likes}
                            </div>
                            <div class="dislikes">
                                <i class="fa-solid fa-thumbs-down"></i>
                                ${ele.reactions.dislikes}
                            </div>
                        </div>
                    </div>
                    
                `
            })
        }
    }
    reqest.send()
}
let allData='https://dummyjson.com/posts'
getData(allData)

searchInput.addEventListener("input" , ()=>{
    let newLink=`https://dummyjson.com/posts/search?q=${searchInput.value}`
    getData(newLink)

})



let maintags = document.querySelector(".maintags")
function getTages(){

    let r= new XMLHttpRequest()
    r.open("GET",'https://dummyjson.com/posts/tags',true)
    r.onload =()=>{
        if(r.status==200){
            let response = JSON.parse(r.responseText)
            console.log(response)

            response.map((c)=>{
                    maintags.innerHTML+=`
                    <span onclick="getData('${c.url}')">#${c.name}</span>
                    `
            })
        }
    }

    r.send()
}

getTages()
