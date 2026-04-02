document.addEventListener('DOMContentLoaded', () => {
    const postsContainer = document.getElementById('posts-container');
    const loader = document.getElementById('loader');

    async function fetchPosts() {
        try {
            const response = await fetch('https://dummyjson.com/posts');
            if (!response.ok) throw new Error('Failed to fetch data');

            const data = await response.json();
            const posts = data.posts.slice(0, 7); // first 7 posts

            // Hide loader
            loader.style.display = 'none';

            // Add posts
            posts.forEach(post => {
                const card = document.createElement('div');
                card.classList.add('card');

                card.innerHTML = `
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                `;

                postsContainer.appendChild(card);
            });

        } catch (error) {
            console.error(error);
            loader.style.display = 'none';
            postsContainer.innerHTML = `
                <p style="color:red; text-align:center; width:100%;">
                    Error loading API data.
                </p>
            `;
        }
    }

    fetchPosts();
});