const showPostDetails = (post) => {
    console.log(post)
    const postsContainer = document.getElementById
    ('posts');
    const div = document.createElement('div');
    div.innerHTML = `
        <div class="flex flex-col md:flex-row mb-10 gap-3 md:gap-6 bg-[#F3F3F5] p-2 md:p-5 lg:p-10 rounded-xl items-center md:items-start">
            <div class="relative w-fit">
                <img class = "w-20 h-20 md:w-[72px] md:h-[72px] rounded-xl" src="${post.image}" alt="">
                <div id="active" class="w-4 h-4 rounded-full ${post.isActive ? 'bg-[#10B981]' : 'bg-[#FF3434]'} absolute -top-2 -right-2">
                </div>
            </div>
            <div class="w-full">
                <div class = "space-y-2 md:space-y-4">
                    <div class="flex space-x-5 text-sm font-medium">
                        <h5>#${post.category}</h5>
                        <h5>Author : ${post.author.name} </h5>
                    </div> 
                    <h3 class = "font-bold text-xl text-start">${post.title}</h3>
                    <p class = "text-sm font-normal text-start">${post.description}</p>
                </div>
                <div class="flex justify-between w-full text-[#12132D99] font-inter text-sm mt-2 md:mt-8 border-t-2 border-[#12132D40] border-dashed py-3 md:py-5 ">
                    <div class="flex justify-between gap-3 md:gap-5 lg:gap-12">
                        <div class = "flex space-x-3 items-center">
                            <img src="images/Group 13.svg" alt="">
                            <p>${post.comment_count}</p>
                        </div>
                        <div class="flex space-x-3 items-center">
                            <img src="images/Group 16.svg" alt="">
                            <p>${post.view_count}</p>
                        </div>
                        <div class="flex space-x-3 items-center">
                            <img src="images/Group 18.svg" alt="">
                            <p>${post.posted_time}</p>
                        </div>
                    </div>
                    <div onclick="sendMessage(event)"  id="send" class="cursor-pointer">
                        <img src="images/Group 40106.svg">
                    </div>
                </div>
            </div>

        </div>
    `
    
    postsContainer.appendChild(div)
    
    
    
}