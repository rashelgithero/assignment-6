const loadLastPost = async () => {
    const url = 'https://openapi.programming-hero.com/api/retro-forum/latest-posts';
    const res = await fetch(url);
    const data = await res.json();
    const posts = data;
    posts.map(data => showLastPosts(data))
}
loadLastPost()

const showLastPosts = (posts) => {
    console.log(posts)
    const lastPost = document.getElementById('last-posts');
    const div = document.createElement('div');
    div.innerHTML = `
        <div class="card bg-base-100 shadow-sm rounded-4xl max-w-[600px] h-[500px]">
            <figure class="px-10 pt-10">
                <img 
                src="${posts.profile_image}"
                alt="Shoes"
                class="rounded-xl max-w-[350px] max-h-[200px]" />
            </figure>
            <div class="card-body ">
                <div class="flex gap-10 items-center">
                    <img src="images/Frame.svg"/>
                    <h3 class="text-[#12132D99] text-sm font-normal">${posts.author.posted_date? posts.author.posted_date:'no publish date'}</h3>
                </div>
                <h2 class="card-title text-lg font-extrabold text-[#12132D]">${posts.title}</h2>
                <p class="text-start leading-6 text-[#12132D99]">${posts.description}</p>
                <div class=" flex gap-5">
                    <img class="w-[45px] h-[45px] rounded-full" src="${posts.profile_image}" />
                    <div class='text-start flex flex-col justify-between '>
                        <h5 class='font-bold text-sm'>${posts.author.name}</h5>
                        <h5 class="text-[#12132D99] font-normal text-sm">${posts.author.designation? posts.author.designation:'unknown'} </h5>

                    </div>
                </div>
            </div>
        </div>
    `
    lastPost.appendChild(div)
}