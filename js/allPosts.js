const LoadAllPosts = async () => {
    const url = 'https://openapi.programming-hero.com/api/retro-forum/posts';
    const res = await fetch(url);
    const data = await res.json();
    const posts = data.posts;
    console.log(posts)
    posts.map(post => showPostDetails(post))
}
LoadAllPosts()

function isActive(post){
    const active = document.getElementById('active');
    
    console.log(post.isActive)
    if(post.isActive === true){
        active.classList.remove('bg-red-500')
        active.classList.add('bg-green-500')
    }
    else{
        console.log(post)
    }
}



function sendMessage(e){
    const title = e.currentTarget.parentNode.parentNode.children[0].children[1].innerText;
    const viewCount = e.currentTarget.parentNode.children[0].children[1].innerHTML;
    const div = document.createElement('div');
    div.innerHTML = `
        <div class="flex flex-col lg:flex-row justify-between items-center gap-2 lg:gap-5 p-1 md:p-2 lg:p-5 bg-[#FFFFFF] mb-3 rounded-lg">
            <h3 class="text-[#12132D] font-semibold text-sm text-start flex-1">${title}</h3>
            <div class="flex w-full lg:w-fit gap-3 text-sm justify-between items-center ">
                ${viewCount}
            </div>
        </div>
    `;
    const showTitle = document.getElementById('show-title');
    showTitle.appendChild(div);

    // set the read message count:
    const count = document.getElementById('count');
    const floatCount = parseFloat(count.innerText);
    const newCount = floatCount + 1;
    count.innerText = newCount;
}

