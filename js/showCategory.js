const showCategory = async() => {
    const input = document.getElementById('search-text');
    const inputValue = input.value;

    // set the value on the database:
    const url = ` https://openapi.programming-hero.com/api/retro-forum/posts?category=${inputValue}`
    const res = await fetch(url);
    const data = await res.json();
    const posts = data.posts;
    const posted = document.getElementById('posts');
    posted.innerHTML = '';
    posts.map(post => showPostDetails(post));
    input.value = '';
}

